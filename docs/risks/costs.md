# Costs

## Inference costs grow faster than traffic

<span class="badge medium">impact: medium</span>
<span class="badge medium">probability: medium</span>
<span class="badge phase">phase: run and maintenance</span>

**Description.** The estimate assumed a certain level of model usage, but longer prompts, agents calling the model many times and a growing number of users multiply the bill. If cloud and API costs are included in the price, the vendor pays.

**Warning signs**

- No monitoring of cost per request.
- An agentic solution with no limit on the number of steps.
- The model provider changes its pricing during the project.

**Mitigation**

- Calculate the cost of a single request during the PoC and multiply it by realistic traffic.
- Set budget limits and alerts.
- Check cheaper models for simpler tasks.

**Contract / SOW clauses**

- API and infrastructure costs billed separately, or capped within the price.

??? note "Example clause (click to expand)"
    Costs of language model services above X per month are covered by the Client based on actual usage.
