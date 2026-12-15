# What is project risk

Before you start collecting risks, it helps to tell apart three terms that often get mixed up in project conversations: **risk**, **issue** and **assumption**. Each one calls for a different action.

## Risk vs issue vs assumption

| | Risk | Issue | Assumption |
| --- | --- | --- | --- |
| **What it is** | An uncertain event that **may** happen and affect the project's objectives | Something that **is already happening** and affects the project | Something we **treat as true** without proof, so that we can plan |
| **Time** | Future | Present | The starting point of the plan |
| **Question** | What could go wrong (or better)? | What has already gone wrong? | What are the plan and price based on? |
| **Action** | Assess it and plan a response | Resolve it now | Validate it as early as possible |
| **AI project example** | Model accuracy on production data may be lower than in the PoC | The client hasn't given data access for 3 weeks and the team is waiting | The client will provide 500 labelled examples for testing |

These terms turn into one another:

- **A risk becomes an issue** when it materialises. "Data access may be delayed" turns into "there is no data access".
- **An unvalidated assumption is a risk.** If the estimate assumes the client will provide 500 examples, the risk is that they won't, or that the examples will be poor.

!!! tip "Why this matters in fixed price"
    At a fixed price, every assumption in the estimate is a hidden risk on the vendor's side. That's why assumptions should be written down explicitly in the SOW: if they turn out false, you have grounds to change the scope or the price.

!!! note "A risk can also be an opportunity"
    Risk is uncertainty that can go either way. An opportunity is a positive risk, for example a new model turns out cheaper and better, which improves the margin.

## The risk management cycle { #cycle }

Risk management is not a one-off list made at the start of the project. It is a repeating cycle of four steps.

<div class="cycle" markdown>
<div class="step"><b>1. Identify</b><span>What could happen?</span></div>
<div class="arrow">→</div>
<div class="step"><b>2. Assess</b><span>How likely and how severe?</span></div>
<div class="arrow">→</div>
<div class="step"><b>3. Respond</b><span>What will we do, and who owns it?</span></div>
<div class="arrow">→</div>
<div class="step"><b>4. Monitor</b><span>Has anything changed?</span></div>
</div>
<p class="cycle-back">↻ After monitoring you go back to identification: new risks appear and old ones expire.</p>

### 1. Identify

List everything that could affect the project's objectives: schedule, budget, quality, scope. Write each risk as cause → event → effect, for example: *"Because the PoC was built on synthetic data, accuracy on production data may be lower, which would extend model tuning by several weeks."*

Identification techniques are described on the [Risk identification](risk-identification.md) page.

### 2. Assess

For each risk, estimate:

- **probability**: how likely it is to happen (e.g. low / medium / high),
- **impact**: how much damage it would do if it happens (time, cost, quality, client relationship).

Combined, these two ratings give you the priority. Handle the risks in the top right corner of the [risk map](../risks/index.md) first.

### 3. Respond

There are four basic strategies for threats:

| Strategy | What it means | Example in an AI fixed-price project |
| --- | --- | --- |
| **Avoid** | Change the plan so the risk disappears | Remove from scope a feature whose quality can't be guaranteed |
| **Transfer** | Shift the consequences to another party | Model API costs billed separately, paid by the client |
| **Mitigate** | Reduce the probability or the impact | Test on a sample of real data before giving a price |
| **Accept** | Consciously take the risk, usually with a reserve | A budget buffer for extra prompt tuning |

Every significant risk should have an **owner**: the person who makes sure the response happens.

### 4. Monitor

Regularly, e.g. once a week or at every status meeting:

- check whether any warning signs have appeared,
- update the probability and impact ratings,
- close risks that have expired and add new ones,
- move risks that have materialised to the issue log.

!!! example "Exercise"
    Take the assumptions from your latest AI project estimate and ask of each one: what happens if this turns out to be false? Every answer is a candidate for the risk register.
