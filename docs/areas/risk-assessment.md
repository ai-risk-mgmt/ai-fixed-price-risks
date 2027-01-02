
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

The matrix below places the most common risks of AI-first fixed-price projects (projects in which AI agents write most of the code) where they typically sit **before any response is planned** (inherent risk). It is an illustration based on the nature of each risk, not data from real projects: in your project the same risk may sit elsewhere. Click a risk to see why it is placed there.

<div class="rm-grid">
<div class="rm-ylabel">Impact →</div>
<div class="rm-ax">5</div>
<div class="rm-cell med"><span class="sc">5</span></div>
<div class="rm-cell high"><span class="sc">10</span><a class="chip" href="#r11" title="Client restricts AI tools or sharing code with them"><b>R11</b> Tool restrictions</a></div>
<div class="rm-cell high"><span class="sc">15</span><a class="chip" href="#r5" title="Security flaws in AI-generated code"><b>R5</b> Insecure code</a></div>
<div class="rm-cell crit"><span class="sc">20</span><a class="chip" href="#r1" title="Vague business requirements"><b>R1</b> Vague requirements</a><a class="chip" href="#r2" title="AI productivity assumed in the price is not reached"><b>R2</b> Productivity gap</a></div>
<div class="rm-cell crit"><span class="sc">25</span></div>
<div class="rm-ax">4</div>
<div class="rm-cell low"><span class="sc">4</span></div>
<div class="rm-cell med"><span class="sc">8</span><a class="chip" href="#r13" title="Unclear ownership and licensing of generated code"><b>R13</b> IP and licensing</a></div>
<div class="rm-cell high"><span class="sc">12</span><a class="chip" href="#r8" title="Team lacks skills to specify, steer and review AI agents"><b>R8</b> Skills gap</a></div>
<div class="rm-cell high"><span class="sc">16</span><a class="chip" href="#r3" title="Hallucinations in generated code"><b>R3</b> Hallucinations</a><a class="chip" href="#r6" title="Code review and testing become the bottleneck"><b>R6</b> Review bottleneck</a><a class="chip" href="#r7" title="Client expects AI to make everything faster and cheaper"><b>R7</b> Expectation gap</a></div>
<div class="rm-cell crit"><span class="sc">20</span></div>
<div class="rm-ax">3</div>
<div class="rm-cell low"><span class="sc">3</span></div>
<div class="rm-cell med"><span class="sc">6</span></div>
<div class="rm-cell med"><span class="sc">9</span><a class="chip" href="#r9" title="AI tool changes its price, behaviour or availability"><b>R9</b> Tool dependency</a><a class="chip" href="#r10" title="AI usage costs exceed the estimate"><b>R10</b> AI usage cost</a><a class="chip" href="#r12" title="Growing codebase that nobody fully understands"><b>R12</b> AI tech debt</a></div>
<div class="rm-cell high"><span class="sc">12</span></div>
<div class="rm-cell high"><span class="sc">15</span><a class="chip" href="#r4" title="Different outputs for the same input"><b>R4</b> Non-determinism</a></div>
<div class="rm-ax">2</div>
<div class="rm-cell low"><span class="sc">2</span></div>
<div class="rm-cell low"><span class="sc">4</span></div>
<div class="rm-cell med"><span class="sc">6</span></div>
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
| <span id="r1"></span>**R1** | Vague business requirements | 4 | 5 | <span class="zone crit">20</span> | When AI writes most of the code, the quality of the requirements decides the quality of the result. Vague requirements produce a lot of working code that does the wrong thing, and the rework is at the vendor's cost. |
| <span id="r2"></span>**R2** | AI productivity assumed in the price is not reached | 4 | 5 | <span class="zone crit">20</span> | Estimates often bake in large AI savings, but people tend to overestimate AI speed-ups and the real gain varies widely between codebases. Every missing percent comes straight out of the margin. |
| <span id="r3"></span>**R3** | Hallucinations in generated code | 4 | 4 | <span class="zone high">16</span> | Agents produce code that looks right but is wrong: invented functions, packages that do not exist, logic that misses edge cases. Some will happen; the damage depends on how well review and tests catch them. |
| <span id="r6"></span>**R6** | Code review and testing become the bottleneck | 4 | 4 | <span class="zone high">16</span> | AI produces code faster than people can review and test it. Either delivery slows down at review, or unreviewed code slips through. |
| <span id="r7"></span>**R7** | Client expects AI to make everything faster and cheaper | 4 | 4 | <span class="zone high">16</span> | Clients hear that AI writes code in seconds and expect lower prices, shorter timelines and free changes. The gap turns into pressure on scope, price and acceptance. |
| <span id="r4"></span>**R4** | Different outputs for the same input | 5 | 3 | <span class="zone high">15</span> | The same prompt or specification gives different code on different runs. This is close to certain; it mainly makes consistency, reproducing bugs and predictable estimates harder. |
| <span id="r5"></span>**R5** | Security flaws in AI-generated code | 3 | 5 | <span class="zone high">15</span> | Tests of AI-generated code regularly find security weaknesses. If they reach production, the impact on the client and on the vendor's reputation is severe. |
| <span id="r8"></span>**R8** | Team lacks skills to specify, steer and review AI agents | 3 | 4 | <span class="zone high">12</span> | AI-first delivery needs new skills: writing precise specifications, giving agents the right context and reviewing generated code critically. Without them, the expected gains do not appear. |
| <span id="r11"></span>**R11** | Client restricts AI tools or sharing code with them | 2 | 5 | <span class="zone high">10</span> | The client's security or legal team may forbid sending its code to external AI tools, sometimes only after signing. The productivity built into the price then disappears. |
| <span id="r9"></span>**R9** | AI tool changes its price, behaviour or availability | 3 | 3 | <span class="zone med">9</span> | Tool and model providers update products on their own schedule. A change can alter results, break workflows or raise costs mid-project. |
| <span id="r10"></span>**R10** | AI usage costs exceed the estimate | 3 | 3 | <span class="zone med">9</span> | Agents that run many steps, long contexts and repeated attempts add up. It hurts the margin if tool and usage costs are in the price. |
| <span id="r12"></span>**R12** | Growing codebase that nobody fully understands | 3 | 3 | <span class="zone med">9</span> | Large amounts of generated code can pass review without anyone truly owning it. Maintenance, bug fixing and handover become slower and riskier. |
| <span id="r13"></span>**R13** | Unclear ownership and licensing of generated code | 2 | 4 | <span class="zone med">8</span> | Contracts may require clear ownership of all code. Unclear terms of the AI tools or generated code that resembles licensed code can cause disputes. |

</div>

What the picture shows: the critical risks of AI-first fixed-price projects are not in the code itself. **Vague requirements (R1) and an over-optimistic productivity assumption (R2)** score highest, because both are built into the price before the first line of code is written. The typical AI risks, such as hallucinations, non-determinism, insecure code and the review bottleneck (R3–R6), cluster in the high zone just below.

## Risk exposure

Risk exposure is a way of expressing **how much a risk could cost**. It is used in two ways:

1. **As the score** from the matrix (probability × impact on a 1–25 scale): good for ranking.
2. **In money or time**, known as **expected monetary value (EMV)**: probability (as a percentage) × impact (in currency or days). This is the quantitative version.

> *Example:* R2, the productivity gap, has a 40% probability and would cost about €60,000 of extra engineering effort. Its exposure is 40% × €60,000 = **€24,000**.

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

- **Re-assess regularly**: probability and impact change as the project learns. An [AI delivery spike](risk-identification.md#ai-delivery-spike), for example, can move R2 down or up.
- **Track inherent and residual risk**: the score before and after the response shows whether the response is worth its cost.
- **Agree the scores with the team**, not alone: a single person's scoring reflects a single person's blind spots.

!!! success "Key takeaways"
    - Score each risk for **probability and impact** on scales agreed **before** scoring.
    - The **5×5 matrix** shows priorities: critical risks need a response before you commit to a price.
    - For the few risks that drive the price, calculate **exposure in money (EMV)** to size the contingency reserve.
    - The matrix **starts a conversation**; it is not precise maths, so write down why each score was given.
    - **Re-assess** regularly and agree the scores with the team.

## Further reading

- **PMBOK® Guide** (Project Management Institute): *Perform Qualitative Risk Analysis* and *Perform Quantitative Risk Analysis*.
- **PMI, "A model to develop and use risk contingency reserve"**: building a contingency reserve from the risk register and EMV.
- **Louis Anthony Cox Jr., "What's Wrong with Risk Matrices?"**, Risk Analysis, 28(2), 2008.

Sources behind the AI-first risks on the matrix:

- **METR, ["Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity"](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)** (2025): developers expected AI to speed them up but were slower on real tasks (R2).
- **DORA, ["State of AI-assisted Software Development"](https://dora.dev/)** (2025): AI adoption is linked to higher delivery throughput but still to lower delivery stability (R3, R5, R6).
- **Spracklen et al., ["We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs"](https://arxiv.org/abs/2406.10279)**: code-generating models regularly reference packages that do not exist (R3).
- **Veracode, "GenAI Code Security Report"** (2025): a large share of AI-generated code samples contained known security flaws (R5).
