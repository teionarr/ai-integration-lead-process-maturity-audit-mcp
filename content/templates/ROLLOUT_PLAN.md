# Rollout Plan: [Feature Name]

**Owner:** [Name]
**Launch start:** [Date]
**Target full rollout:** [Date]
**Feature flag key:** [flag identifier]

---

## What's being rolled out

Two sentences. What's new, what behavior changes.

---

## The ramp

| Stage | % traffic | Hold for | Audience | Gate to next |
|-------|-----------|----------|----------|--------------|
| 1 | 0% (shadow) | 1–2 weeks | Production traffic logged but not used | Agreement rate ≥ X% with current system |
| 2 | 1% | 3 days | Internal users | All gates pass |
| 3 | 5% | 1 week | External beta opt-in | All gates pass |
| 4 | 25% | 1 week | Random sample | All gates pass |
| 5 | 50% | 1 week | Half of traffic | All gates pass |
| 6 | 100% | — | Full rollout | — |

> Adjust stage durations based on traffic volume. Higher volume can move faster; lower volume needs longer holds to see weekly patterns.

---

## Gates

The new stage does not start until ALL of these are within tolerance:

| Metric | Baseline | Threshold | Why |
|--------|----------|-----------|-----|
| Cost per request | $X | within ±20% | Budget integrity |
| P95 latency | Xms | < Xms | User experience |
| Error rate | X% | < X% + 0.5pp | System health |
| Quality score (eval) | X | not below X − 2pts | Output quality |
| Human override rate | X% | not above X% + 1pp | Trust signal |
| [Project-specific] | | | |

> Gates check current stage. Only proceed when all are green for the full hold duration.

---

## Rollback triggers

If any of these happen, immediately revert via feature flag:

- [Specific incident type]
- [Specific incident type]
- Any SEV1 or SEV2 attributable to this rollout
- Cost spike >50% above baseline
- Error rate spike >2x baseline
- [Project-specific]

**Rollback procedure:**
1. Toggle feature flag `[flag-key]` to `off` in [tool]
2. Verify metrics return to baseline within 5 minutes
3. Open incident channel
4. Notify stakeholders
5. Post-mortem within 5 business days

---

## Monitoring

Where to watch during the ramp:

- **Dashboard:** [link]
- **Alerts route to:** [Slack channel / pager]
- **Daily review:** [who, when]
- **Eval pipeline:** [how often it runs, where results land]

---

## Communication

| Stage | Internal notification | External notification |
|-------|----------------------|----------------------|
| 1% | Engineering + product | None |
| 5% | + Support team | Beta users notified |
| 25% | + Sales | None |
| 50% | + Customer success | Help docs updated |
| 100% | All-hands note | Public announcement |

---

## Decision log

Decisions made during the rollout, who made them, and why.

| Date | Decision | Made by | Reasoning |
|------|----------|---------|-----------|
| | | | |

> The decision log is the contemporaneous record. Fill it in real-time, not retroactively.

---

## Pre-launch checklist

- [ ] Pre-mortem completed and filed
- [ ] Feature flag created and tested in staging
- [ ] Rollback procedure documented and tested in staging
- [ ] Monitoring dashboard built; alerts configured
- [ ] Eval pipeline running and producing baseline numbers
- [ ] Cost projections built and approved
- [ ] Support team briefed on what's new and what to escalate
- [ ] Customer-facing docs ready (if relevant)
- [ ] Incident response on-call confirmed for launch window

---

*Rollout template based on progressive delivery patterns from Flagsmith, GrowthBook, and AWS prescriptive guidance.*
