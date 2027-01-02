
# Risk response

<p class="lead"><strong>A risk response is a decision about what to do with a risk, and who will do it.</strong> It is the third step of the <a href="what-is-risk.md#cycle">risk management cycle</a>. A risk with a high score but no response is only a worry written down. A response turns it into a plan with an owner, a budget and a date.</p>

## Four basic strategies for threats

<div class="cards four" markdown>

<div class="card risk" markdown>
<span class="icon">:material-sign-direction:</span>
<p class="title">Avoid</p>

Change the plan so that the risk **cannot occur** or no longer matters: remove the feature, change the approach, change the contract.

<p class="meta"><b>When:</b> critical risks that are not worth taking at any price</p>
</div>

<div class="card assume" markdown>
<span class="icon">:material-swap-horizontal:</span>
<p class="title">Transfer</p>

Shift the **consequences** to another party that is better placed to carry them: through a contract clause, insurance or a subcontractor. The risk does not disappear; someone else pays if it occurs.

<p class="meta"><b>When:</b> another party controls the cause or can absorb the cost</p>
</div>

<div class="card blue" markdown>
<span class="icon">:material-arrow-down-bold-circle-outline:</span>
<p class="title">Mitigate</p>

Take action to reduce the **probability**, the **impact**, or both. The most common strategy.

<p class="meta"><b>When:</b> the action costs less than the reduction in exposure it buys</p>
</div>

<div class="card good" markdown>
<span class="icon">:material-check-decagram-outline:</span>
<p class="title">Accept</p>

Consciously take the risk. **Passive** acceptance means doing nothing until it occurs. **Active** acceptance means setting aside a contingency reserve and preparing a contingency plan.

<p class="meta"><b>When:</b> low risks, or risks where no response is cost-effective</p>
</div>

</div>

The PMBOK® Guide adds a fifth option, **escalate**: pass the risk to a higher level (programme, portfolio, client leadership) when it is outside the project's authority.

## Strategies for threats and opportunities

Positive risks (opportunities) have their own strategies, which mirror those for threats:

| For threats | What it means | For opportunities | What it means |
| --- | --- | --- | --- |
| **Avoid** | Change the plan so the threat cannot occur | **Exploit** | Make sure the opportunity happens |
| **Mitigate** | Reduce probability or impact | **Enhance** | Increase probability or impact |
| **Transfer** | Shift ownership to a third party (e.g. insurance, contract clause) | **Share** | Give ownership to a partner better able to capture it |
| **Accept** | Take the risk consciously, often with a contingency reserve | **Accept** | Take the benefit if it comes, without acting on it |
| **Escalate** | Pass it to a higher level when it is outside the project's authority | **Escalate** | Same, for opportunities beyond the project's control |

> *Example from [What is a project risk](what-is-risk.md):* for "a key developer may leave", a **mitigation** is pairing and documentation so that knowledge is shared. An **acceptance** with contingency is a time buffer in the plan for onboarding a replacement.

## One risk, four possible responses

The best way to see the difference between the strategies is to apply all four to the same risk. Take one of the typical risks from the [risk assessment](risk-assessment.md) matrix:

!!! danger "Sample risk: R2 AI productivity assumed in the price is not reached"
    **Because** the fixed price assumes that AI agents will cut development effort by 50%, based on results from earlier, simpler projects (**cause**), **there is a risk that** the real productivity gain on this client's legacy codebase is much lower (**risk**), **which would** push effort well over the fixed budget and erase the margin (**effect**).

    Probability 4 · Impact 5 · Score **20 (critical)** · See [R2 on the matrix](risk-assessment.md#r2)

<div class="cards two" markdown>

<div class="card risk" markdown>
<span class="kicker">Avoid</span>
<p class="title">Do not build unproven AI savings into the price</p>

Price the fixed part on productivity that has already been **proven on similar work**, and treat any further AI gain as upside. Alternatively, split the deal: a short, paid **pilot phase** measures the real gain on this codebase, and only then is the fixed price for delivery agreed.

<p class="meta"><b>Effect:</b> the risk disappears from the fixed price · <b>Cost:</b> a higher first price or a two-step deal that is harder to sell</p>
</div>

<div class="card assume" markdown>
<span class="kicker">Transfer</span>
<p class="title">Share the risk with the client in the contract</p>

State the **assumptions behind the price** in the SOW: access to the codebase, the AI tools the client allows, requirements signed off by a set date. If the client restricts the tools or the requirements arrive late, a **change request** applies. A **gain-share** model can split both the savings and the shortfall between the parties.

<p class="meta"><b>Effect:</b> the vendor no longer pays for causes it does not control · <b>Cost:</b> negotiation effort; the client may push back</p>
</div>

<div class="card blue" markdown>
<span class="kicker">Mitigate</span>
<p class="title">Lower the probability and the impact</p>

Run an [AI delivery spike](risk-identification.md#ai-delivery-spike) on a representative slice before signing. In delivery, invest in precise **specifications** for the agents, strong automated tests and a clear review process, and **measure productivity every sprint** against the plan.

<p class="meta"><b>Effect:</b> probability 4 → 2, impact 5 → 4 · <b>Cost:</b> a few days of spike work; more effort on specifications and tests</p>
</div>

<div class="card good" markdown>
<span class="kicker">Accept (actively)</span>
<p class="title">Take the risk, with money and a plan set aside</p>

Keep the AI-based price, but add a **contingency reserve** of four weeks of extra engineering effort, sized from the risk's expected monetary value. Prepare a **contingency plan**: if measured productivity is below 70% of the plan by sprint 3, add an experienced engineer and focus the agents on the parts of the code where they work well.

<p class="meta"><b>Effect:</b> the risk stays, but its cost is covered · <b>Cost:</b> a higher, less competitive price</p>
</div>

</div>

**What a good response looks like in practice:** strategies are usually **combined**. A sensible plan for this risk would be to *mitigate* (spike before signing, measurement every sprint), *transfer* the parts the vendor does not control through the SOW, and *actively accept* what is left with a smaller contingency reserve. *Avoid* is the right choice when the codebase is unknown and the client will not allow a pilot before signing.

!!! warning "Watch the side effects"
    Every response changes the picture. The part of the risk that remains after the response is the **residual risk**. A new risk created by the response is a **secondary risk**: here, a stricter review process reduces the risk of poor-quality code but also eats part of the AI speed-up, which makes the productivity target harder to reach. Both go back into the register.

## Contingency plan, fallback plan and reserves

These terms are often mixed up:

| Term | What it is | Example for the sample risk |
| --- | --- | --- |
| **Trigger** | An early warning sign, agreed in advance, that tells you to act | Measured productivity below 70% of the plan by sprint 3 |
| **Contingency plan** | A prepared response, carried out **only if** the trigger fires | Add an experienced engineer and focus the agents where they work well |
| **Fallback plan** | Plan B, used if the contingency plan does not work | Agree a narrower scope with the client through a change request |
| **Workaround** | An unplanned reaction to a problem nobody prepared for | Improvised fixes when an unlisted risk occurs |
| **Contingency reserve** | Time or money for **known** risks in the register (known unknowns) | Four weeks of extra engineering effort in the price |
| **Management reserve** | Time or money for **unknown** risks not in the register (unknown unknowns) | Held by management, released only with approval |

The difference between a contingency plan and a workaround is preparation: a contingency plan is decided calmly in advance, with a trigger and a budget; a workaround is decided under pressure, after the damage has started.

## The risk owner

Every significant risk needs **one named risk owner**: the person accountable for watching the risk and making sure the response happens.

- **One person, not a team.** "The team owns it" means nobody does.
- **Closest to the risk, with enough authority** to act on it. Requirements risks may be owned by the business analyst or the client's product owner; productivity risks by the delivery lead.
- **Owner is not the same as doer.** The owner can delegate individual actions to **action owners**, but stays accountable for the result.
- **The owner watches the trigger** and starts the contingency plan when it fires, without waiting for the next status meeting.

## Choosing a response

A few rules of thumb:

1. **Match the response to the score.** Critical risks: avoid or mitigate before committing to a price. Low risks: accept and watch.
2. **Compare cost with benefit.** A response is worth it when it costs less than the reduction in exposure it buys. Spending €30,000 to remove a €10,000 exposure is not risk management.
3. **Make it concrete.** A good response is **specific** (what exactly), **owned** (who), **funded** (what it costs and where the money comes from), **timed** (by when) and **agreed** (with the people who must act).
4. **Record the decision.** Especially for accepted risks: writing down *why* you accepted a risk protects you when it occurs.

!!! success "Key takeaways"
    - Four strategies for threats: **avoid, transfer, mitigate, accept**; escalate what is beyond your authority.
    - One risk can have several possible responses: choose by **cost compared with the reduction in exposure**.
    - Watch for **secondary risks** created by the response itself.
    - A **contingency plan** has a trigger and a budget agreed in advance; a workaround is improvised under pressure.
    - Every significant risk has **one named owner**.

## Further reading

- **PMBOK® Guide** (Project Management Institute): *Plan Risk Responses* and *Implement Risk Responses*.
- **PMI, "A model to develop and use risk contingency reserve"**: sizing the contingency reserve from EMV.
