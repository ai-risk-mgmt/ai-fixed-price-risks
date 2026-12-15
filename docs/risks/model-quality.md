# Model quality

## The demo works, production doesn't

<span class="badge high">impact: high</span>
<span class="badge medium">probability: medium</span>
<span class="badge phase">phase: delivery</span>

**Description.** A proof of concept on hand-picked examples gives great results, so the price gets locked. On the client's real data accuracy drops noticeably, and getting it back to demo level takes weeks.

**Warning signs**

- The PoC was built on hand-prepared or synthetic data.
- There is no test set taken from production.
- The team says "it works on these examples".

**Mitigation**

- Test on a random sample of real data before you give a price.
- Measure quality automatically after every change (an evaluation set).
- Keep a budget buffer for tuning once you move to production data.

**Contract / SOW clauses**

- A quality threshold measured on a dataset provided by the client, not on the demo.
- A re-pricing clause if production data differs significantly from the sample.

!!! danger "Red flag"
    The client refuses to share a sample of real data before signing the contract.
