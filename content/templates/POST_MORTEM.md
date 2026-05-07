# Post-Mortem: [Incident Title]

**Date of incident:** [YYYY-MM-DD]
**Author:** [Name]
**Status:** Draft / In review / Final
**Severity:** SEV1 / SEV2 / SEV3

> *Blameless. We focus on the system that allowed the failure, not the individual who triggered it.*

---

## TL;DR

Two sentences. What happened, what was the impact.

---

## Impact

| Dimension | Value |
|-----------|-------|
| Duration | [hh:mm UTC start → hh:mm UTC end] |
| Users affected | [count or %] |
| Revenue impact | [$ or N/A] |
| Data loss | [yes/no, scope] |
| External communications | [yes/no, what was said] |

---

## Timeline

All times UTC.

| Time | Event | Who knew what |
|------|-------|---------------|
| HH:MM | [What happened] | [What was visible to whom] |
| HH:MM | [Next event] | |
| HH:MM | [Detection] | |
| HH:MM | [Response started] | |
| HH:MM | [Mitigation applied] | |
| HH:MM | [Resolution confirmed] | |

> Note: include what people knew at the time, not what we know now. The gap between the two is often the most useful finding.

---

## Root cause

The technical cause, in plain English. Not "human error." A human acted within a system; describe the system that allowed the failure.

[2–4 paragraphs]

---

## Contributing factors

Things that made the incident worse or harder to detect, beyond the root cause.

- [Factor]
- [Factor]
- [Factor]

---

## Detection

- **How was the incident detected?** [Alert, customer report, internal observation]
- **Who detected it?** [Role, not name]
- **How long after it started?** [Detection lag in minutes]
- **Could we have detected it earlier?** [Yes/no, with reasoning]

---

## Response

What the team did, in order. Where it worked, where it didn't.

- [Action taken, by which role, at what time]
- [Action taken]
- [Action taken]

**What worked:**
- [Thing]
- [Thing]

**What didn't:**
- [Thing]
- [Thing]

---

## Recovery

- **How was the system restored?** [Procedure that worked]
- **How was recovery confirmed?** [What we checked before declaring resolved]
- **Was the rollback procedure used?** [Yes/no, and how it went]

---

## Lessons learned

The honest read on what this incident revealed about our system, our process, our team.

[2–4 paragraphs. No platitudes. Concrete observations.]

---

## Action items

Each one has an owner, a date, and a tracking ticket. Items without these are not action items, they are wishes.

| Item | Owner | Due | Ticket |
|------|-------|-----|--------|
| [Specific action] | [Name] | [Date] | [Link] |
| [Specific action] | [Name] | [Date] | [Link] |
| [Specific action] | [Name] | [Date] | [Link] |

> An action item without an owner is not an action item.
> A post-mortem with three open action items six months later is a post-mortem that didn't help.

---

## What we're not changing (and why)

Things that came up in discussion but we explicitly chose not to act on. Naming them here prevents the same conversation in the next post-mortem.

- [Suggestion]: [Why we're not doing it]

---

## Backlog check

Were there backlog items that could have prevented this? If yes, why weren't they prioritized? This is the discipline of looking honestly at past prioritization.

[2–3 sentences]

---

## Recurrence

Has this root cause caused incidents before? List them. If yes, why is this incident a recurrence? This is the discipline of looking honestly at whether previous post-mortems' action items shipped.

[2–3 sentences]

---

*Post-mortem template adapted from the SRE Book (Google), counteractive/incident-response-plan-template, and Atlassian's incident management framework.*
