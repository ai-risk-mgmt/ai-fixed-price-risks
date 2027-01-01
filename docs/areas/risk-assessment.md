
# Risk assessment

<p class="lead"><strong>Risk assessment turns a long list of risks into a short list of priorities.</strong> It is the second step of the <a href="what-is-risk.md#cycle">risk management cycle</a>. For each risk you estimate two things, probability and impact, and combine them into a score that tells you where to spend time and money first.</p>

## Probability × impact

- **Probability**: how likely the risk is to occur.
- **Impact**: how much it would affect the project objectives (schedule, cost, scope, quality) if it did occur.

Multiplying the two gives a **risk score**. A risk that is almost certain but harmless, and a risk that is severe but very unlikely, can both end up lower on the list than a risk that is fairly likely and fairly severe. This is the basis of *qualitative* risk analysis in the PMBOK® Guide.

!!! warning "Define the scales before you score"
    "High impact" means different things to different people. The scales below are an example for a fixed-price project. Agree your own at the start of the project, ideally in the risk management plan, so that everyone scores the same way.

<div class="cards two" markdown>

<div class="card blue" markdown>
<span class="kicker">Example scale</span>
<p class="title">Probability</p>

| Score | Label | Likelihood |
| --- | --- | --- |
| 1 | Rare | below 10% |
| 2 | Unlikely | 10–30% |
| 3 | Possible | 30–50% |
| 4 | Likely | 50–70% |
| 5 | Almost certain | above 70% |

</div>

<div class="card risk" markdown>
<span class="kicker">Example scale</span>
<p class="title">Impact in a fixed-price project</p>

| Score | Label | Effect |
| --- | --- | --- |
| 1 | Negligible | under 1% of budget; days of delay |
| 2 | Minor | 1–3% of budget; 1–2 weeks |
| 3 | Moderate | 3–5% of budget; 2–4 weeks |
| 4 | Major | 5–10% of budget; over a month; a key target missed |
| 5 | Severe | over 10% of budget; margin wiped out; contract dispute |

</div>

</div>

## The 5×5 matrix

Placing every risk on a grid of probability against impact gives the **probability–impact matrix**. The score in each cell is probability × impact, from 1 to 25, and the colour shows the priority zone:

<div class="legend"><span class="zone low">1–4 Low: accept and watch</span><span class="zone med">5–9 Medium: plan a response</span><span class="zone high">10–16 High: act now</span><span class="zone crit">20–25 Critical: escalate, act before committing</span></div>

The thresholds are a common convention, not a rule. Your organisation may set them differently.

## Typical risks of AI-first fixed-price projects on the matrix

The matrix below places the most common risks of AI-first fixed-price projects where they typically sit **before any response is planned** (inherent risk). It is an illustration based on the nature of each risk, not data from real projects: in your project the same risk may sit elsewhere. Click a risk to see why it is placed there.

<div class="rm-grid">
<div class="rm-ylabel">Impact →</div>
<div class="rm-ax">5</div>
<div class="rm-cell med"><span class="sc">5</span></div>
<div class="rm-cell high"><span class="sc">10</span><a class="chip" href="#r10" title="Prompt injection or another security incident"><b>R10</b> Prompt injection</a><a class="chip" href="#r11" title="Client data exposed to a third-party model"><b>R11</b> Data privacy</a></div>
<div class="rm-cell high"><span class="sc">15</span><a class="chip" href="#r5" title="Model quality on real data below the SOW threshold"><b>R5</b> Quality below SOW</a></div>
<div class="rm-cell crit"><span class="sc">20</span><a class="chip" href="#r1" title="Unclear goals and success criteria"><b>R1</b> Unclear goals</a></div>
<div class="rm-cell crit"><span class="sc">25</span></div>
<div class="rm-ax">4</div>
<div class="rm-cell low"><span class="sc">4</span></div>
<div class="rm-cell med"><span class="sc">8</span><a class="chip" href="#r12" title="Key AI engineer leaves mid-project"><b>R12</b> Key person</a></div>
<div class="rm-cell high"><span class="sc">12</span></div>
<div class="rm-cell high"><span class="sc">16</span><a class="chip" href="#r3" title="Hallucinations reach end users"><b>R3</b> Hallucinations</a><a class="chip" href="#r6" title="Client data late, incomplete or of poor quality"><b>R6</b> Data issues</a></div>
<div class="rm-cell crit"><span class="sc">20</span><a class="chip" href="#r2" title="Client expectations not aligned with what AI can do"><b>R2</b> Expectation gap</a></div>
<div class="rm-ax">3</div>
<div class="rm-cell low"><span class="sc">3</span></div>
<div class="rm-cell med"><span class="sc">6</span></div>
<div class="rm-cell med"><span class="sc">9</span><a class="chip" href="#r8" title="Inference costs exceed the estimate"><b>R8</b> Inference cost</a><a class="chip" href="#r9" title="Model provider changes or retires the model"><b>R9</b> Model change</a></div>
<div class="rm-cell high"><span class="sc">12</span><a class="chip" href="#r7" title="Scope creep through endless prompt and feature tweaks"><b>R7</b> Scope creep</a></div>
<div class="rm-cell high"><span class="sc">15</span><a class="chip" href="#r4" title="Different outputs for the same input"><b>R4</b> Non-determinism</a></div>
<div class="rm-ax">2</div>
<div class="rm-cell low"><span class="sc">2</span></div>
<div class="rm-cell low"><span class="sc">4</span></div>
<div class="rm-cell med"><span class="sc">6</span><a class="chip" href="#r13" title="Responses too slow for performance requirements"><b>R13</b> Latency</a></div>
<div class="rm-cell med"><span class="sc">8</span></div>
<div class="rm-cell high"><span class="sc">10</span></div>
<div class="rm-ax">1</div>
<div class="rm-cell low"><span class="sc">1</span></div>
<div class="rm-cell low"><span class="sc">2</span></div>
<div class="rm-cell low"><span class="sc">3</span></div>
<div class="rm-cell low"><span class="sc">4</span></div>
<div class="rm-cell med"><span class="sc">5</span></div>
<div></div><div></div>
<div class="rm-ax">1</div>
<div class="rm-ax">2</div>
<div class="rm-ax">3</div>
<div class="rm-ax">4</div>
<div class="rm-ax">5</div>
<div></div><div></div><div class="rm-xlabel">Probability →</div>
</div>

<div class="sticky-table" markdown>

| ID | Risk | P | I | Score | Why it sits there |
| --- | --- | --- | --- | --- | --- |
| <span id="r1"></span>**R1** | Unclear goals and success criteria | 4 | 5 | <span class="zone crit">20</span> | AI initiatives often start with a vague aim ("make support smarter"). Without a measurable target there is no basis for acceptance, and every deliverable can be challenged. |
| <span id="r2"></span>**R2** | Client expectations not aligned with what AI can do | 5 | 4 | <span class="zone crit">20</span> | Clients often expect human-level or 100% correct answers. The gap is almost always there at the start and, if not managed, turns into disputes at acceptance. |
| <span id="r3"></span>**R3** | Hallucinations reach end users | 4 | 4 | <span class="zone high">16</span> | Language models sometimes produce confident but wrong answers. Some will occur; the impact depends on how critical the answers are and whether a human checks them. |
| <span id="r6"></span>**R6** | Client data late, incomplete or of poor quality | 4 | 4 | <span class="zone high">16</span> | Data access is often blocked by security or legal reviews, and real data is rarely as clean as the sample. It delays work and lowers model quality. |
| <span id="r4"></span>**R4** | Different outputs for the same input | 5 | 3 | <span class="zone high">15</span> | Model outputs are not deterministic, so this is close to certain. It mainly complicates testing, reproducing bugs and acceptance, rather than breaking the project. |
| <span id="r5"></span>**R5** | Model quality on real data below the SOW threshold | 3 | 5 | <span class="zone high">15</span> | Accuracy seen in a proof of concept often drops on real, messy data. If a numeric threshold is in a fixed-price contract, missing it is severe. |
| <span id="r7"></span>**R7** | Scope creep through endless prompt and feature tweaks | 4 | 3 | <span class="zone high">12</span> | AI output is easy to keep "improving". Without a limit on tuning rounds, the vendor absorbs the extra work. |
| <span id="r10"></span>**R10** | Prompt injection or another security incident | 2 | 5 | <span class="zone high">10</span> | Less likely in a well-designed system, but an attacker steering the model or leaking data would be severe for the client and the vendor. |
| <span id="r11"></span>**R11** | Client data exposed to a third-party model | 2 | 5 | <span class="zone high">10</span> | Sending personal or confidential data to an external model without the right agreements breaches privacy rules and client policies. |
| <span id="r8"></span>**R8** | Inference costs exceed the estimate | 3 | 3 | <span class="zone med">9</span> | Longer prompts, agents calling the model many times and growing traffic raise the bill. It hurts the margin if usage costs are in the price. |
| <span id="r9"></span>**R9** | Model provider changes or retires the model | 3 | 3 | <span class="zone med">9</span> | Providers update and deprecate models on their own schedule. A change can shift behaviour and force re-testing. |
| <span id="r12"></span>**R12** | Key AI engineer leaves mid-project | 2 | 4 | <span class="zone med">8</span> | AI skills are scarce and knowledge often sits with one person. Not frequent, but costly when it happens. |
| <span id="r13"></span>**R13** | Responses too slow for performance requirements | 3 | 2 | <span class="zone med">6</span> | Larger models and multi-step agents add latency. Usually solvable with a smaller model or caching, so the impact is limited. |

</div>

What the picture shows: the critical risks of AI-first fixed-price projects are not technical. **Unclear goals (R1) and misaligned expectations (R2)** score highest, because they make every other risk harder to handle and turn acceptance into a negotiation. Technical AI risks (R3–R6) cluster in the high zone just below them.

## Risk exposure

Risk exposure is a way of expressing **how much a risk could cost**. It is used in two ways:

1. **As the score** from the matrix (probability × impact on a 1–25 scale): good for ranking.
2. **In money or time**, known as **expected monetary value (EMV)**: probability (as a percentage) × impact (in currency or days). This is the quantitative version.

> *Example:* R5, model quality below the SOW threshold, has a 40% probability and would cost about €50,000 of extra tuning work. Its exposure is 40% × €50,000 = **€20,000**.

Adding up the EMV of the main risks gives a defensible size for the **contingency reserve**: the budget set aside for *known* risks. It is different from the **management reserve**, which covers *unknown* risks that are not in the register. A PMI article on the topic makes the same distinction: contingency reserve responds to "known unknowns", management reserve to "unknown unknowns".

!!! tip "Why this matters in fixed price"
    In fixed price, the contingency reserve is part of the price. A reserve calculated from EMV is easier to defend in negotiation than a flat "plus 15%", and it shows the client which assumptions drive the price.

## Limits of the risk matrix

The matrix is simple and useful, but it has known weaknesses. In *What's Wrong with Risk Matrices?* (Risk Analysis, 2008), Tony Cox showed that matrices can:

- **compress very different risks into the same cell** (poor resolution),
- depend on **subjective, ambiguous ratings**, so two people score the same risk differently,
- **mislead prioritisation**, because multiplying ordinal numbers (1–5) is not real arithmetic.

His conclusion was not to abandon them, but to use them **with caution and with the judgement behind each rating explained**.

In practice:

- Use the matrix to **start a conversation** and rank risks, not as precise maths.
- Write down **why** each risk got its score.
- For the few risks that drive the price, calculate **EMV** in money or days.
- Look beyond probability and impact: **urgency** (how soon the risk could occur) also matters.

## Keep the assessment alive

- **Re-assess regularly**: probability and impact change as the project learns. A real-data spike, for example, can move R5 down or up.
- **Track inherent and residual risk**: the score before and after the response shows whether the response is worth its cost.
- **Agree the scores with the team**, not alone: a single person's scoring reflects a single person's blind spots.

## Further reading

- **PMBOK® Guide** (Project Management Institute): *Perform Qualitative Risk Analysis* and *Perform Quantitative Risk Analysis*.
- **PMI, "A model to develop and use risk contingency reserve"**: building a contingency reserve from the risk register and EMV.
- **Louis Anthony Cox Jr., "What's Wrong with Risk Matrices?"**, Risk Analysis, 28(2), 2008.
