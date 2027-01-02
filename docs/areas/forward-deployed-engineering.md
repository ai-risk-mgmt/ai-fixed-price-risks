
# Forward deployed engineering

<p class="lead"><strong>Forward deployed engineering (FDE) is a delivery model in which senior engineers from the provider work inside the client's team, in the client's environment, and own a business outcome rather than a list of tasks.</strong> The model was pioneered about two decades ago by the data-analytics company Palantir. Since the rise of generative AI it has been adopted at scale by AI model providers such as OpenAI and Anthropic, by large technology companies and by AI service firms, because getting AI to work on real data, inside real processes, is exactly where many AI projects stall.</p>

## How the FDE model works

<div class="timeline five">
<div><b>Embed</b><span>An engineer, or a small senior team, joins the client's business team. They observe how the work is really done, with real data and real users.</span></div>
<div><b>Find the problem</b><span>Together with a business owner they pick one problem worth solving, often before there is a written specification.</span></div>
<div><b>Build early</b><span>Instead of asking for requirements, they build a working version quickly and put it in front of users.</span></div>
<div><b>Ship and iterate</b><span>They deploy into the client's systems, test on real cases, measure results and improve in short cycles.</span></div>
<div><b>Hand over and share feedback</b><span>They hand over a system the client can run, and pass what they learned as feedback to the provider's product or platform team.</span></div>
</div>

Three features make FDE different from other models:

- **Accountability for an outcome.** The engineer is judged by whether the solution works in production and moves a business result, not by hours worked or tickets closed.
- **Discovery as part of delivery.** Scope is not fixed up front; it is found and refined with the client as the work goes on.
- **A feedback loop to the product.** What one client needs often becomes a feature for all clients, which is why product companies invest in the model.

## FDE vs staff augmentation vs fixed price

| | Staff augmentation | Fixed price | Forward deployed engineering |
| --- | --- | --- | --- |
| **What the client buys** | Capacity: people with the right skills | A defined scope of deliverables | A working solution to a business problem |
| **Who defines the scope** | The client, as the work goes | Both parties, up front, in the SOW | Both parties, continuously, through discovery |
| **Who manages the work day to day** | The client | The vendor | The vendor's engineers, together with the client's business owner |
| **Typical pricing** | Time and materials (rates × hours) | One agreed price | Varies: time and materials, a retainer, or partly linked to outcomes |
| **Who carries delivery risk** | Mostly the client | Mostly the vendor | Shared; shifts to the vendor when pay depends on outcomes |
| **How change is handled** | The client simply redirects people | Through change requests | Built into the model |
| **Works best when** | The client has a clear lead and needs extra hands | Requirements are clear and stable | The path is unclear, the value is high, and AI is involved |

## Main risks of each model

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">Staff augmentation</span>
<p class="title">Risk sits with the client</p>

- **Quality depends on the client's management**: good people can be badly directed.
- **Knowledge leaves with the people** when the engagement ends.
- **Attrition and replacements** disrupt the client's team.
- For the vendor: **rate pressure** and being treated as a commodity.
- Nobody owns the **outcome**; success is measured in hours delivered.
</div>

<div class="card risk" markdown>
<span class="kicker">Fixed price</span>
<p class="title">Risk sits with the vendor</p>

- **Estimation errors** turn directly into lost margin.
- **Vague scope** leads to disputes about what is in and out.
- **Change requests** become a constant negotiation.
- **Acceptance disputes**, especially with non-deterministic AI output.
- **Hidden assumptions** in the price, such as the expected AI productivity or client availability.
</div>

<div class="card assume" markdown>
<span class="kicker">Forward deployed engineering</span>
<p class="title">Risk is shared, and easy to blur</p>

- **Dependence on scarce senior people**: the model stands or falls with a few individuals.
- **Endless bespoke work**: without boundaries, discovery never ends.
- **Unclear commercial terms**: who pays for exploration that leads nowhere?
- **Knowledge locked in the engineer** if handover is weak.
- **Burnout**: embedded engineers juggle client politics, coding and support.
</div>

</div>

## Outcome-based pricing and its risks

In **outcome-based pricing**, the client pays for a **result** instead of time or deliverables: for example per customer query resolved by an AI agent, per document processed correctly, or as a share of the savings achieved. It often goes together with FDE and AI agents, because both promise outcomes rather than effort.

For the vendor, it moves risk even further than fixed price: **in fixed price the vendor risks its cost for a defined scope; in outcome-based pricing the vendor risks its revenue, even when the agreed work has been delivered.**

| Risk | What goes wrong |
| --- | --- |
| **Attribution** | The result depends on many factors: the client's processes, people, data, market timing. It is hard to prove how much of it the AI delivered. |
| **Measurement and definitions** | If "a resolved query" or "a correct document" is not defined precisely, every invoice becomes a debate. |
| **Outcomes outside the vendor's control** | Late client data, process changes or low user adoption reduce the result, and the vendor's revenue with it. |
| **Cost before revenue** | The vendor pays for building, running the model and failed attempts before any outcome is billable. |
| **Unpredictable revenue** | Income moves with the client's volumes and results, which complicates forecasting and cash flow. |
| **Gaming and perverse incentives** | Both sides can be tempted to optimise the metric rather than the real goal, for example by counting easy cases. |
| **Baseline disputes** | Savings or improvements need an agreed "before" figure. Without it, nobody can say what changed. |
| **Longer sales cycles** | Agreeing outcomes, baselines and measurement takes much longer than agreeing a rate or a price. |

**How to reduce these risks**

1. **Use a hybrid model**: a guaranteed base fee that covers cost, plus an outcome-based bonus on top.
2. **Define the outcome in writing before the first invoice**: what counts, how it is measured, over what period, and what is excluded.
3. **Agree the baseline** at the start and freeze it.
4. **Choose outcomes the vendor can influence**, and exclude factors it cannot control.
5. **Agree independent measurement** or audit rights, so that neither side scores its own homework.
6. **Set caps and floors** on variable fees to limit swings for both sides.

!!! tip "The thread through all models"
    Each model answers the same question differently: **who carries the risk of the unknown?** In staff augmentation, the client. In fixed price, the vendor, for a defined scope. In outcome-based pricing, the vendor again, but for the result itself. FDE sits in the middle and works only when the commercial terms say clearly how that risk is shared.

!!! success "Key takeaways"
    - In **FDE**, senior engineers work inside the client's team and environment and **own a business outcome**, not a list of tasks.
    - Staff augmentation, fixed price, FDE and outcome-based pricing differ in **who carries the risk of the unknown**.
    - Fixed price puts that risk on the **vendor**, for a defined scope and its assumptions, such as the expected AI productivity.
    - Outcome-based pricing needs **measurable outcomes the vendor can influence**, independent measurement, and caps and floors.

## Further reading

- **PMBOK® Guide** (Project Management Institute): procurement and contract types (fixed price, time and materials, incentive fees).
- **Technology & Services Industry Association (TSIA)**: "Outcome-Based Pricing: When It Works and How to Start".
