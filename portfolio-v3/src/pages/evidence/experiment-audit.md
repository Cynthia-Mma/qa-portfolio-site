---
layout: ../../components/DocLayout.astro
title: Experiment analysis audit (Python notebook)
description: An executed pandas/NumPy notebook auditing a flawed A/B-test analysis, from reproduction and data-quality checks to a corrected analysis and a go/no-go.
kind: exec
downloads:
  - href: /evidence/files/experiment-audit-sample.ipynb
    label: .ipynb (executed, with outputs)
---

> **Provenance:** a portfolio sample on **synthetic data** generated in the notebook with a fixed seed. It demonstrates the audit workflow I use; it is **not** derived from client data or from any Mercor Project task, whose content is confidential. Outputs below are copied automatically from the executed notebook (`scripts/build_experiment_notebook.py`).



**Synthetic data, generated below with a fixed seed.** This notebook is a portfolio sample of how I audit an A/B-test analysis. It is *not* derived from any client data or Mercor task.

**Scenario.** A new checkout flow was tested on users. The original analysis reported a significant lift in revenue per session. The audit asks: *can we trust that conclusion?*

**Audit steps**
1. Reproduce the original result
2. Data-quality checks: missing values, duplicate events, sample ratio mismatch
3. Root-cause the issues found
4. Corrected analysis: de-duplicate, analyse at the randomisation unit with a cluster bootstrap, CUPED variance reduction
5. Go / no-go

```python
import numpy as np
import pandas as pd
from math import erfc, sqrt

SEED = 20261208
rng = np.random.default_rng(SEED)
pd.set_option("display.width", 120)
print("numpy", np.__version__, "| pandas", pd.__version__, "| seed", SEED)
```

```text
numpy 2.5.3 | pandas 3.0.5 | seed 20261208
```

## 0. Generate synthetic data (with planted flaws)

```python
n_users = 6000
users = pd.DataFrame({
    "user_id": np.arange(n_users),
    "variant": rng.choice(["control", "treatment"], size=n_users),
    "pre_revenue": rng.gamma(2.0, 15.0, n_users),          # pre-period spend (CUPED covariate)
})
# Users have several sessions: observations are clustered by user.
users["n_sessions"] = rng.poisson(3, n_users) + 1
sessions = users.loc[users.index.repeat(users["n_sessions"])].reset_index(drop=True)
sessions["session_id"] = np.arange(len(sessions))
user_effect = rng.normal(0, 8, n_users)                     # shared within a user
true_lift = 0.4                                             # small true effect
sessions["revenue"] = np.maximum(
    0,
    0.35 * sessions["pre_revenue"] + user_effect[sessions["user_id"]]
    + rng.normal(0, 6, len(sessions))
    + np.where(sessions["variant"] == "treatment", true_lift, 0),
)

# Planted flaw 1: a logging retry duplicated ~9% of treatment purchase events,
# and only high-value sessions were retried.
t_high = sessions[(sessions.variant == "treatment") & (sessions.revenue > sessions.revenue.quantile(0.6))]
dups = t_high.sample(frac=0.25, random_state=1)
events = pd.concat([sessions, dups], ignore_index=True)

# Planted flaw 2: a few rows lost their revenue value in the export.
miss_idx = events.sample(n=40, random_state=2).index
events.loc[miss_idx, "revenue"] = np.nan
print(f"{n_users} users, {len(sessions)} true sessions, {len(events)} logged events")
```

```text
6000 users, 24040 true sessions, 25256 logged events
```

## 1. Reproduce the original analysis
The original notebook treated every logged event as an independent observation and used a normal-approximation interval.

```python
def diff_ci_iid(df, col="revenue"):
    a = df[df.variant == "control"][col].dropna()
    b = df[df.variant == "treatment"][col].dropna()
    d = b.mean() - a.mean()
    se = sqrt(a.var(ddof=1) / len(a) + b.var(ddof=1) / len(b))
    return d, d - 1.96 * se, d + 1.96 * se

d, lo, hi = diff_ci_iid(events)
print(f"Original: lift = {d:.2f}  95% CI [{lo:.2f}, {hi:.2f}]  -> 'significant' = {lo > 0}")
```

```text
Original: lift = 1.35  95% CI [1.08, 1.61]  -> 'significant' = True
```

## 2. Data-quality checks

```python
checks = {}
checks["missing revenue values"] = int(events["revenue"].isna().sum())
checks["duplicate session_id rows"] = int(events.duplicated("session_id").sum())
dup_share = events[events.duplicated("session_id", keep=False)].groupby("variant").size() / events.groupby("variant").size()
checks["rows in a duplicate pair, by variant"] = dup_share.fillna(0).round(3).to_dict()
for k, v in checks.items():
    print(f"{k:40s} {v}")
```

```text
missing revenue values                   40
duplicate session_id rows                1216
rows in a duplicate pair, by variant     {'control': 0.0, 'treatment': 0.184}
```

```python
def srm_pvalue(counts):
    # Chi-square goodness of fit against a 50/50 split, df = 1.
    total = sum(counts)
    exp = total / 2
    chi2 = sum((c - exp) ** 2 / exp for c in counts)
    return chi2, erfc(sqrt(chi2 / 2))

ev_counts = events.groupby("variant").size()
us_counts = users.groupby("variant").size()
for label, c in [("events", ev_counts), ("users (randomisation unit)", us_counts)]:
    chi2, p = srm_pvalue(c.values)
    print(f"SRM on {label:27s} counts={c.to_dict()}  chi2={chi2:.2f}  p={p:.2g}")
```

```text
SRM on events                      counts={'control': 12035, 'treatment': 13221}  chi2=55.69  p=8.5e-14
SRM on users (randomisation unit)  counts={'control': 3037, 'treatment': 2963}  chi2=0.91  p=0.34
```

## 3. Root cause

- **Duplicates are concentrated in treatment** and in high-value sessions, which inflates treatment revenue: a logging defect, not a product effect.
- **SRM appears at the event level but not at the user level.** Assignment is fine; the imbalance is created downstream by the duplicates.
- **The unit of analysis is wrong.** Users were randomised, but sessions were analysed as independent, so the iid interval is too narrow.
- 40 rows have missing revenue: excluded and reported, not imputed, because missingness is small and not variant-specific.

```python
print(events[events.revenue.isna()].groupby("variant").size().to_dict())
```

```text
{'control': 20, 'treatment': 20}
```

## 4. Corrected analysis
De-duplicate on `session_id`, aggregate to the user (the randomisation unit), then use a **cluster bootstrap** over users. Then apply **CUPED** with pre-period revenue.

```python
clean = events.drop_duplicates("session_id").dropna(subset=["revenue"])
per_user = clean.groupby(["user_id", "variant"], as_index=False).agg(
    revenue=("revenue", "sum"), sessions=("session_id", "size"), pre_revenue=("pre_revenue", "first"))

def ratio_diff(df):
    g = df.groupby("variant")[["revenue", "sessions"]].sum()
    r = g["revenue"] / g["sessions"]
    return r["treatment"] - r["control"]

def cluster_bootstrap(df, stat, B=2000, seed=SEED):
    r = np.random.default_rng(seed)
    out = np.empty(B)
    groups = {v: g.reset_index(drop=True) for v, g in df.groupby("variant")}
    for i in range(B):
        sample = pd.concat([g.iloc[r.integers(0, len(g), len(g))] for g in groups.values()])
        out[i] = stat(sample)
    return stat(df), *np.percentile(out, [2.5, 97.5])

d, lo, hi = cluster_bootstrap(per_user, ratio_diff)
print(f"De-duplicated, cluster bootstrap by user: lift = {d:.2f}  95% CI [{lo:.2f}, {hi:.2f}]")
```

```text
De-duplicated, cluster bootstrap by user: lift = 0.35  95% CI [-0.22, 0.88]
```

```python
theta = np.cov(per_user["revenue"], per_user["pre_revenue"])[0, 1] / per_user["pre_revenue"].var()
per_user["revenue_cuped"] = per_user["revenue"] - theta * (per_user["pre_revenue"] - per_user["pre_revenue"].mean())

def mean_diff(col):
    return lambda df: df[df.variant == "treatment"][col].mean() - df[df.variant == "control"][col].mean()

raw = cluster_bootstrap(per_user, mean_diff("revenue"))
cup = cluster_bootstrap(per_user, mean_diff("revenue_cuped"))
print(f"Revenue per user, raw:   {raw[0]:.2f}  CI [{raw[1]:.2f}, {raw[2]:.2f}]  width {raw[2]-raw[1]:.2f}")
print(f"Revenue per user, CUPED: {cup[0]:.2f}  CI [{cup[1]:.2f}, {cup[2]:.2f}]  width {cup[2]-cup[1]:.2f}")
print(f"CUPED theta = {theta:.3f}; CI width reduced by {(1 - (cup[2]-cup[1])/(raw[2]-raw[1]))*100:.0f}%")
```

```text
Revenue per user, raw:   2.45  CI [-0.03, 4.95]  width 4.98
Revenue per user, CUPED: 1.89  CI [-0.14, 3.83]  width 3.97
CUPED theta = 1.262; CI width reduced by 20%
```

## 5. Decision

```python
significant_after = cup[1] > 0
print("Original claim: significant lift.")
print(f"After fixing duplicates and the analysis unit: CI includes zero = {not significant_after}")
print("DECISION:", "GO" if significant_after else "NO-GO on the original claim: the lift was driven by duplicated treatment events. "
      "Fix event logging, then re-run; CUPED is recommended to keep the re-run short.")
```

```text
Original claim: significant lift.
After fixing duplicates and the analysis unit: CI includes zero = True
DECISION: NO-GO on the original claim: the lift was driven by duplicated treatment events. Fix event logging, then re-run; CUPED is recommended to keep the re-run short.
```
