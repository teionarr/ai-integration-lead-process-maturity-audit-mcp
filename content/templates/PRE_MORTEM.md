# Pre-Mortem: [Project Name]

**Date:** [YYYY-MM-DD]
**Owner:** [Name]
**Participants:** [Names]
**Launch target:** [Date]

> *"It's six months from now. This launched and failed. What killed it?"*

---

## The setup (3 sentences max)

What we're building, who it's for, what success looks like.

---

## Failure scenarios

> Each participant writes 3–5 silently for 10 minutes before discussion.

| # | Scenario | Likelihood (1–5) | Damage if it happens (1–5) | Score |
|---|----------|------------------|------|-------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

> Score = likelihood × damage. Sort by score. Take the top 3.

---

## The top 3 — handled

For each, name the early warning, the kill criterion, and the owner.

### Failure 1: [Title]

- **What it looks like in production:** [concrete description]
- **Early warning sign we'll watch for:** [specific metric or event]
- **Kill criterion:** [what threshold triggers a halt]
- **Owner:** [who watches this and decides]
- **What we'll do if it happens:** [the response plan]

### Failure 2: [Title]

- **What it looks like in production:**
- **Early warning sign we'll watch for:**
- **Kill criterion:**
- **Owner:**
- **What we'll do if it happens:**

### Failure 3: [Title]

- **What it looks like in production:**
- **Early warning sign we'll watch for:**
- **Kill criterion:**
- **Owner:**
- **What we'll do if it happens:**

---

## What we're explicitly accepting

Risks we discussed and chose to take on. Naming them here means we won't be surprised, and we won't pretend afterward that we didn't see them.

- [Risk]
- [Risk]

---

## What we'll know in 30 days

The 3–5 things that will tell us if the project is on track.

- [ ] [Specific signal]
- [ ] [Specific signal]
- [ ] [Specific signal]

---

## Kill criteria (project-level)

If any of these happen, we stop and re-plan.

- [Concrete criterion]
- [Concrete criterion]

---

*Pre-mortem template adapted from Gary Klein's pre-mortem method and SRE practice.*
