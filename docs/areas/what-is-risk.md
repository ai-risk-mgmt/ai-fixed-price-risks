
# What is a project risk

<p class="lead"><strong>A project risk is an uncertain event or condition that, if it occurs, would affect at least one project objective</strong>: scope, schedule, cost or quality. The key word is <em>uncertain</em>. A risk has not happened yet, and it may never happen.</p>

The main standards use slightly different words but agree on the essence:

<div class="defs" markdown>
<div class="def"><span class="src">PMBOK® Guide (PMI)</span><p>An uncertain event or condition that, if it occurs, has a positive or negative effect on one or more project objectives.</p></div>
<div class="def"><span class="src">PRINCE2®</span><p>An uncertain event or set of events that, should it occur, will have an effect on the achievement of objectives.</p></div>
<div class="def"><span class="src">ISO 31000:2018</span><p>The effect of uncertainty on objectives.</p></div>
</div>

All three share two ideas: **uncertainty** (it may or may not happen) and an **effect on objectives** (it matters only if it touches what the project must deliver). All three also allow that effect to be **positive or negative**.

## Three terms not to confuse

<div class="cards three" markdown>

<div class="card risk" markdown>
<span class="icon">:material-alert-outline:</span>
<span class="kicker">Future</span>
<p class="title">Risk</p>

Something that **may happen** and affect the project. It is managed through probability and impact.

<p class="example">"A key developer may leave during the project."</p>

<p class="meta"><b>Action:</b> assess and plan a response<br><b>Recorded in:</b> risk register</p>
</div>

<div class="card issue" markdown>
<span class="icon">:material-fire:</span>
<span class="kicker">Present</span>
<p class="title">Issue</p>

Something that **is already happening** and affects the project. PMBOK describes it as a current condition or situation with a possible impact on project objectives.

<p class="example">"The key developer has handed in their notice."</p>

<p class="meta"><b>Action:</b> resolve or escalate now<br><b>Recorded in:</b> issue log</p>
</div>

<div class="card assume" markdown>
<span class="icon">:material-help-circle-outline:</span>
<span class="kicker">Starting point</span>
<p class="title">Assumption</p>

Something we **accept as true without proof**, so that we can plan and estimate. In PMBOK terms, a planning factor considered true, real or certain without proof.

<p class="example">"The client will provide a test environment in the first week."</p>

<p class="meta"><b>Action:</b> validate early; write into the contract<br><b>Recorded in:</b> assumption log</p>
</div>

</div>

### How one turns into another

<div class="flow">
<span class="node assume">Assumption</span>
<span class="edge">if it may be false</span>
<span class="node risk">Risk</span>
<span class="edge">if it materialises</span>
<span class="node issue">Issue</span>
</div>

- **Every assumption is a hidden risk.** The question to ask of each one is: *what if it turns out to be false?* If the test environment arrives in week four instead of week one, the schedule slips. That possibility is a risk and belongs in the risk register.
- **A risk that materialises becomes an issue.** The developer *may* leave (risk) → the developer *has resigned* (issue). From that moment it needs action, not assessment.

### The fourth term: dependency

The RAID log adds a fourth item to risks, assumptions and issues:

<div class="cards" style="grid-template-columns: 1fr;" markdown>

<div class="card blue" markdown>
<span class="icon">:material-link-variant:</span>
<span class="kicker">Relationship</span>
<p class="title">Dependency</p>

Something the project **needs from someone or something else** before it can move on: another task, another team, the client or a third party. A dependency is not uncertain in itself, but it is one of the most common **sources of risk**, because the project does not control it.

<p class="example">"Integration testing can start only when the client delivers access to its API test environment."</p>

<p class="meta"><b>Action:</b> name an owner and a needed-by date; track it<br><b>Recorded in:</b> dependency log · <b>Becomes a risk when:</b> the delivery date is uncertain</p>
</div>

</div>

!!! tip "RAID log"
    Many teams keep all four in one document called a **RAID log**: **R**isks, **A**ssumptions, **I**ssues and **D**ependencies. One place and one review rhythm make it easy to move an item from one column to another when its nature changes, for example when a late dependency turns into an issue.

### What you need to identify each one

None of these items can be spotted in a vacuum. Each one needs a reference point:

| Item | You cannot identify it without… | Why |
| --- | --- | --- |
| **Risk** | **Clear objectives and a baseline**: agreed scope, schedule, budget, quality targets and acceptance criteria | A risk is an uncertain effect *on objectives*. If nobody has agreed what success looks like, there is nothing to be at risk, and no way to judge how much a risk would matter. |
| **Issue** | **A plan and current status data**: what should be happening now, and what is actually happening | An issue is a problem that is already affecting the project. You only see it by comparing reality (progress, metrics, blockers) against the plan. |
| **Assumption** | **The estimate written down together with the reasons behind the numbers**: what the plan relies on, such as data, people and client inputs | An assumption nobody wrote down cannot be checked. Ask *"what has to be true for this estimate to hold?"* and write the answers down. |
| **Dependency** | **A map of the work and its inputs**: who delivers what, to whom and by when | You only see what the project relies on once the sequence of work and the external inputs are laid out. |

!!! example "In AI-first fixed-price projects"
    The reference point most often missing is the one for risks: **clear objectives and requirements**. When AI agents write most of the code, they build exactly what they are told, quickly. Vague business requirements ("the system should handle orders smoothly") no longer cost a developer a day of questions; they produce a lot of working code that does the wrong thing. Until the requirements and acceptance criteria are specific, the biggest risks of the project cannot even be named properly.

### Risks can be positive too

Uncertainty works both ways. A risk with a negative effect is a **threat**; a risk with a positive effect is an **opportunity**.

> *Example of an opportunity:* "The client may agree to an earlier go-live." If it happens, the project finishes sooner and frees the team for the next engagement. It is worth planning how to make it more likely.

### Writing a risk well

A risk written as one word ("staffing", "data") cannot be assessed or managed. Describe it in three parts:

<div class="chain">
<div class="assume"><b>Cause</b>The project depends on one developer who knows the legacy system.</div>
<div class="risk"><b>Risk</b>That developer may leave during delivery.</div>
<div class="issue"><b>Effect</b>Integration would be delayed by several weeks.</div>
</div>

The cause is a fact today, the risk is the uncertain event, and the effect is what happens to the objectives. Written this way, the risk shows **where you can act**: remove the **cause** (share knowledge from day one, so the project no longer depends on one person), make the **event** less likely (keep the developer engaged), or soften the **effect** (a time buffer and a plan to onboard a replacement).

!!! example "In AI-first fixed-price projects"
    Fixed price moves most of the risk to the vendor: every unvalidated assumption in the estimate becomes the vendor's cost if it turns out false. AI-first delivery adds its own assumptions, above all **how much faster the AI will make the team**. It also adds its own uncertainty: AI agents can **hallucinate** (produce code or facts that look right but are wrong) and can give **different outputs for the same input**. That is why assumptions deserve particular attention here, and why it pays to write them explicitly into the SOW.

## The risk management cycle { #cycle }

Risk management is a **cycle, not a one-off task**. It is not finished when the risk register is filled in at kick-off.

<div class="loop"><svg viewBox="0 0 820 500" role="img" aria-label="Risk management cycle: 1 Identify, 2 Assess, 3 Respond, 4 Monitor, then back to Identify"><defs><marker id="lh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head" d="M0,0 L10,5 L0,10 z"/></marker></defs><path class="arc" d="M446.3,104.5 A150,150 0 0 1 554.9,211.2" marker-end="url(#lh)"/><path class="arc" d="M555.5,286.3 A150,150 0 0 1 448.8,394.9" marker-end="url(#lh)"/><path class="arc" d="M373.7,395.5 A150,150 0 0 1 265.1,288.8" marker-end="url(#lh)"/><path class="arc" d="M264.5,213.7 A150,150 0 0 1 371.2,105.1" marker-end="url(#lh)"/><circle class="nodebg" cx="410" cy="100" r="26"/><text class="num" x="410" y="107" text-anchor="middle">1</text><circle class="nodebg" cx="560" cy="250" r="26"/><text class="num" x="560" y="257" text-anchor="middle">2</text><circle class="nodebg" cx="410" cy="400" r="26"/><text class="num" x="410" y="407" text-anchor="middle">3</text><circle class="nodebg" cx="260" cy="250" r="26"/><text class="num" x="260" y="257" text-anchor="middle">4</text><text class="lbl" x="410" y="40" text-anchor="middle">Identify</text><text class="sub" x="410" y="64" text-anchor="middle">What could happen?</text><text class="lbl" x="602" y="246">Assess</text><text class="sub" x="602" y="270">How likely? How big?</text><text class="lbl" x="410" y="462" text-anchor="middle">Respond</text><text class="sub" x="410" y="486" text-anchor="middle">What do we do?</text><text class="lbl" x="218" y="246" text-anchor="end">Monitor</text><text class="sub" x="218" y="270" text-anchor="end">Has anything changed?</text><text class="ctrb" x="410" y="242" text-anchor="middle">A continuous cycle</text><text class="ctr" x="410" y="268" text-anchor="middle">back to step 1 at every</text><text class="ctr" x="410" y="290" text-anchor="middle">change in the project</text></svg></div>

The four steps below are a practical simplification. PMBOK®, PRINCE2® and ISO 31000 split and name them slightly differently, but follow the same logic. All three also stress that risk management should be **planned** before the cycle starts, and that **communication** with stakeholders runs through every step.

### 1. Identify { #1-identify .step }

Find and describe the risks that could affect project objectives. Use more than one technique, involve people with different roles, and write each risk as cause → risk → effect.

Techniques are covered in detail in the [Risk identification](risk-identification.md) area.

### 2. Assess { #2-assess .step }

Decide which risks matter most. For each risk, estimate:

- **Probability**: how likely it is to occur (for example on a 1–5 scale, or low / medium / high).
- **Impact**: how much it would affect schedule, cost, scope or quality if it occurred.

Combining the two gives a priority, usually shown on a **probability–impact matrix** (described in detail in [Risk assessment](risk-assessment.md)). Risks with high probability and high impact get attention first. Most projects use this *qualitative* assessment; *quantitative* analysis (for example a Monte Carlo simulation of schedule or cost) is reserved for large or critical projects.

### 3. Respond { #3-respond .step }

Choose a strategy, agree concrete actions and assign a **risk owner**: the one person who makes sure the response happens. The basic strategies for threats are:

- **Avoid**: change the plan so the risk cannot occur.
- **Transfer**: shift the consequences to another party.
- **Mitigate**: reduce the probability or the impact.
- **Accept**: take the risk consciously, often with a reserve set aside.

Strategies for opportunities, contingency plans, reserves and a worked example are described in [Risk response](risk-response.md).

### 4. Monitor { #4-monitor .step }

Track the risks and the responses throughout the project:

- Watch **triggers**: early warning signs that a risk is about to occur (for example the key developer starts declining long-term tasks).
- **Re-assess** probability and impact: a risk can grow, shrink or expire.
- Check that responses were **carried out** and whether they **worked**.
- Look for **secondary risks** (new risks created by a response) and **residual risks** (what remains after the response).
- **Move** materialised risks to the issue log, and **close** risks that are no longer relevant.
- **Communicate** the current risk picture to stakeholders, for example in every status report.

Review the register at a fixed rhythm (for example weekly or every sprint) and always after a significant change.

Monitoring is covered in more depth in topic 27 of the [learning plan](../learning-plan.md), *Risk monitoring and KRIs*: early warning indicators, register reviews and the escalation path.

!!! success "Key takeaways"
    - A **risk** is uncertain and in the future; an **issue** is happening now; an **assumption** is taken as true without proof; a **dependency** is something the project needs from outside.
    - An unverified assumption is a potential risk, and a risk that occurs becomes an issue.
    - Describe risks as **cause → event → effect**, so you know where you can act.
    - In AI-first fixed price, the **AI productivity in the price**, **hallucinations** and **non-determinism** need managing from day one.
    - Risk management is a **cycle**: identify, assess, respond, monitor, repeated throughout the project.

## Further reading

- **PMBOK® Guide** (Project Management Institute): Project Risk Management in the 6th edition; the risk-related performance domain in later editions.
- **PRINCE2®** (Foundation materials): the Risk theme (Risk practice in PRINCE2 7) and the risk management procedure.
- **ISO 31000:2018 Risk management – Guidelines**: standard vocabulary and process, useful for consistent terms. [ISO overview of the 2018 revision](https://www.iso.org/news/ref2263.html)
