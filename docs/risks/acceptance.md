# Acceptance

## Acceptance without a measurable quality threshold

<span class="badge high">impact: high</span>
<span class="badge medium">probability: medium</span>
<span class="badge phase">phase: acceptance</span>

**Description.** An AI system can answer slightly differently every time. Without a numeric threshold, acceptance turns into an endless discussion about individual wrong answers.

**Warning signs**

- The client reports individual bad answers as blockers for acceptance.
- Acceptance criteria copied from projects that had no AI in them.

**Mitigation**

- Agree on a test set and a scoring method before delivery starts.
- Show the score on that set regularly, not only at acceptance.

**Contract / SOW clauses**

- Acceptance when the system reaches at least X% correct answers on the agreed dataset.
- Individual wrong answers within the threshold do not block acceptance.

!!! success "What worked"
    An 85% threshold on a set of 200 examples, chosen together with the client at the start of the project.
