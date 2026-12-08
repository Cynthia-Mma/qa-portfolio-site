---
layout: ../../components/DocLayout.astro
title: JMeter performance test plan
description: Workload model, thresholds and a runnable JMeter plan targeting this site. No result numbers are published here.
kind: template
downloads:
  - href: /evidence/files/portfolio-load-test.jmx
    label: .jmx (JMeter 5.x)
---

> **Honesty note:** this page shows how I plan and structure performance tests. Client results are confidential, and I have **not** published results for this plan: run it yourself with the command below and JMeter generates the HTML dashboard.

## 1. Objective

Confirm that the portfolio's pages and downloads respond within thresholds at a modest, realistic load, and observe how latency and errors change under a stress ramp.

## 2. Workload model

<div class="table-wrap" tabindex="0" role="region" aria-label="Workload model">

| Journey | Share | Requests |
|---|---|---|
| Recruiter skim | 70% | Home → one case study |
| Deep review | 25% | Home → evidence page → CV download |
| Asset fetch | 5% | Postman collection download |

</div>

## 3. Scenarios

<div class="table-wrap" tabindex="0" role="region" aria-label="Scenarios">

| Scenario | Threads | Ramp-up | Duration | Purpose |
|---|---|---|---|---|
| Load | 20 | 60 s | 5 min | Expected peak behaviour |
| Stress | 20 → 100 | step +20 / min | 5 min | Find the knee of the latency curve |
| Soak | 10 | 60 s | 30 min | Stability, no degradation over time |

</div>

The `.jmx` contains the **Load** scenario; threads, ramp-up and duration are properties so the same plan runs all three.

## 4. Pass / fail thresholds

- p95 response time **< 800 ms** per page, **< 1500 ms** for the CV download
- Error rate **< 1%**
- Every response asserted: status 200 and a content check (page heading / PDF header)

## 5. Run it

```bash
jmeter -n -t portfolio-load-test.jmx \
  -Jhost=qa-portfolio-site-six.vercel.app -Jthreads=20 -Jrampup=60 -Jduration=300 \
  -l results.jtl -e -o report/
```

Run against a preview deployment where possible, and keep loads modest: the target is a CDN-hosted static site, not a system you should hammer.

## 6. Plan structure

```text
Test Plan  (properties: host, threads, rampup, duration)
├── HTTP Request Defaults        https://${host}
├── HTTP Header Manager          User-Agent, Accept
├── Thread Group                 ${threads} / ${rampup}s / ${duration}s
│   ├── Random Controller... (journeys as Throughput Controllers 70/25/5)
│   │   ├── GET /                              + Response Assertion: "Cynthia Agwaraonye"
│   │   ├── GET /projects/pharmarun           + Response Assertion: "PharmaRun"
│   │   ├── GET /evidence/test-plan           + Response Assertion: "Test strategy"
│   │   └── GET /cv/…pdf                       + Response Assertion: "%PDF"
│   └── Uniform Random Timer     think time 1–3 s
└── Summary Report / Aggregate Report (disabled in CLI runs)
```
