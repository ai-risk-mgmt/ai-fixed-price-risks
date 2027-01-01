
# Risk identification

<p class="lead"><strong>Risk identification is the first step of the <a href="what-is-risk.md#cycle">risk management cycle</a>.</strong> Its goal is a list of risks that is as complete as possible, with each risk described clearly enough to be assessed. No single technique finds everything, so good practice is to combine several techniques and involve people with different perspectives. This area covers four core techniques from project management practice and one technique specific to AI projects.</p>

## Four core techniques

<div class="cards four" markdown>

<div class="card blue" markdown>
<span class="icon">:material-lightbulb-on-outline:</span>
<p class="title">Brainstorming</p>

<p class="meta"><b>Best for:</b> a broad first list, new or unusual projects</p>
<p class="meta"><b>Strength:</b> fast, many ideas, shared awareness</p>
<p class="meta"><b>Limitation:</b> misses less obvious risks</p>
<p class="meta"><b>When:</b> kick-off, start of a phase</p>

[Details :octicons-arrow-right-24:](#brainstorming){ .stretch .more }
</div>

<div class="card good" markdown>
<span class="icon">:material-format-list-checks:</span>
<p class="title">Checklists</p>

<p class="meta"><b>Best for:</b> not missing the obvious</p>
<p class="meta"><b>Strength:</b> quick, reuses past lessons</p>
<p class="meta"><b>Limitation:</b> finds only risks seen before</p>
<p class="meta"><b>When:</b> pre-sales, estimation, kick-off</p>

[Details :octicons-arrow-right-24:](#checklists){ .stretch .more }
</div>

<div class="card assume" markdown>
<span class="icon">:material-help-circle-outline:</span>
<p class="title">Assumption analysis</p>

<p class="meta"><b>Best for:</b> fixed-price estimates and contracts</p>
<p class="meta"><b>Strength:</b> exposes risks hidden in the price</p>
<p class="meta"><b>Limitation:</b> only as good as the assumption list</p>
<p class="meta"><b>When:</b> estimation, SOW review, re-planning</p>

[Details :octicons-arrow-right-24:](#assumption-analysis){ .stretch .more }
</div>

<div class="card risk" markdown>
<span class="icon">:material-skull-outline:</span>
<p class="title">Pre-mortem</p>

<p class="meta"><b>Best for:</b> breaking optimism before commitment</p>
<p class="meta"><b>Strength:</b> surfaces risks people hesitate to name</p>
<p class="meta"><b>Limitation:</b> needs a safe atmosphere</p>
<p class="meta"><b>When:</b> plan ready, before signing</p>

[Details :octicons-arrow-right-24:](#pre-mortem){ .stretch .more }
</div>

</div>

Projects with an AI component get one more technique, specific to AI:

<div class="cards" style="grid-template-columns: 1fr;" markdown>

<div class="card good" markdown>
<span class="icon">:material-flask-outline:</span>
<span class="kicker">AI-specific technique</span>
<p class="title">Real-data spike</p>

<p class="meta"><b>Best for:</b> AI components with a quality target and unknown data &nbsp;·&nbsp; <b>Strength:</b> produces evidence, not opinions &nbsp;·&nbsp; <b>Limitation:</b> costs time; a small sample is indicative, not a guarantee &nbsp;·&nbsp; <b>When:</b> before committing to a fixed price</p>

[Details :octicons-arrow-right-24:](#real-data-spike){ .stretch .more }
</div>

</div>

## Brainstorming { #brainstorming }

**What it is.** The team writes down, in a short time, everything that could go wrong (or better) in the project. Ideas are collected first and judged later.

**How to run it**

1. Share the context: objectives, scope, key constraints, contract type.
2. Let everyone write risks **silently and individually** for 5–10 minutes. This reduces groupthink and stops the most senior or loudest person from steering the list.
3. Collect all ideas, read them out and group similar ones.
4. Only then discuss, merge duplicates and rewrite each item as cause → risk → effect.
5. Record the result in the risk register.

!!! success "When to use it"
    At the start of a project or phase, especially when the project is new or unusual and there is no history to rely on.

!!! warning "Watch out for"
    Brainstorming is fast, but it is easy to stop at the obvious. Combine it with a checklist or a prompt list (see [other techniques](#other-techniques)) to push thinking into areas nobody raised.

## Checklists { #checklists }

**What it is.** A list of typical risks collected from previous projects, usually grouped into categories. The team goes through it item by item and asks: *does this apply to us?*

| Category | Example risks |
| --- | --- |
| People | Key person leaves; skills gap; team availability |
| Technology | Immature technology; integration problems; performance |
| Client | Slow decisions; unavailable stakeholders; changing priorities |
| Contract | Vague acceptance criteria; penalties; unclear scope boundaries |
| Suppliers | Third-party delays; licence or pricing changes |
| Data and AI | Data access and quality; model quality on real data; usage costs |

**How to run it**

1. Take the checklist that fits the project type.
2. Mark each item: *applies*, *does not apply* or *don't know yet*.
3. Treat every *don't know yet* as a risk until it is clarified.
4. Add the applicable items to the risk register, rewritten for this specific project.

!!! success "When to use it"
    Always, as a safety net. It is particularly useful during pre-sales and estimation, when time is short and missing an obvious risk is expensive.

!!! warning "Watch out for"
    A checklist only contains what has happened before, so new, project-specific risks slip through. Never use it as the only technique. A checklist also needs maintenance: lessons learned from each project should feed back into it.

!!! tip "Organisational risk knowledge base"
    Many organisations keep a central risk knowledge base built from lessons learned across projects. It plays exactly the role of a checklist: a structured memory of what has gone wrong before, ready to reuse when a new project starts.

## Assumption analysis { #assumption-analysis }

**What it is.** You list every assumption the plan and the price are built on and ask of each one: **what if this is not true?** Every assumption that is uncertain and important becomes a risk. The PMBOK® Guide calls this *assumption and constraint analysis*: it tests whether assumptions hold and whether constraints are as fixed as they seem.

**How to run it**

1. Collect assumptions from the estimate, plan, proposal and SOW. Look for phrases like *"the client will provide…"*, *"we assume that…"*, *"it is expected that…"*. Ask estimators for the assumptions they made but did not write down.
2. For each assumption, rate **how confident** you are that it is true and **how much it would hurt** if it were false.
3. Low confidence and high impact → record it as a risk and plan a response.
4. Decide how to **validate** the most important assumptions early: a question to the client, a technical spike, a data sample.
5. Write the remaining assumptions **explicitly into the SOW or contract**, so that if one proves false there is a basis for a change request.

| Assumption | Confidence | Impact if false | Action |
| --- | --- | --- | --- |
| The client provides a test environment in week 1 | Medium | High: testing and integration slip | Risk + SOW clause with a date |
| The client's data is available and clean enough to use | Low | High: rework, model quality below target | Risk + validate on a data sample before pricing |
| Users work in English only | High | Low | SOW clause |

!!! success "When to use it"
    In every fixed-price estimate. In fixed price, assumptions are effectively part of the price: if one is wrong and it was not written into the contract, the vendor pays for it. Repeat it at contract review and whenever the plan is re-baselined.

!!! warning "Watch out for"
    The hardest part is surfacing assumptions nobody realises they are making. Asking *"what has to be true for this estimate to hold?"* helps.

## Pre-mortem { #pre-mortem }

**What it is.** Before the project starts, the team imagines that it is already over and **has failed**, then asks: *why did it fail?* Psychologist Gary Klein described the technique in Harvard Business Review in 2007, building on research into *prospective hindsight*: imagining that an event has already happened helps people explain why it could happen. Later studies support it: in a 2010 experiment the pre-mortem reduced overconfidence more than other ways of critiquing a plan, and a 2017 field study found that teams using it made fewer errors without spending more time on planning.

Its main advantage is psychological. In a normal planning meeting people hesitate to question the plan. When failure is presented as a "fact", naming its causes is no longer pessimism; it is the task.

**How to run it**

1. Gather the team once the plan is known but before the commitment is final (signing, kick-off).
2. Say: *"Imagine it is [a date after the planned end]. The project has failed: it was late, over budget and the client is unhappy. What happened?"*
3. Everyone writes down reasons **individually** for 5–10 minutes, including ones they would not normally say out loud.
4. Go round the room; each person reads one reason at a time until all are listed.
5. Group the reasons, pick the most likely and most damaging, and add them to the risk register with owners and responses.

!!! success "When to use it"
    When the plan is ready and confidence is high, especially before signing a fixed-price contract, on strategic projects, or when the team is very optimistic about a new technology.

!!! warning "Watch out for"
    It only works if people feel safe to speak. The facilitator, often the project manager, should take part as an equal and must not defend the plan during the session. Research from 2021 adds one caution: a pre-mortem can make people blame external factors, such as the client or suppliers. Ask the team explicitly for causes within its own control as well.

## AI-specific technique: real-data spike { #real-data-spike }

**What it is.** Before committing to a price, the team runs a short, time-boxed experiment: it tries the planned AI approach (model, prompts, data pipeline) on a **sample of the client's real data** and measures the result against the quality target. The goal is not to build the solution but to learn what can go wrong. Unlike workshop techniques, which collect opinions, a spike produces **evidence**.

!!! note "Where this technique comes from"
    It is not a named technique in the PMBOK® Guide or PRINCE2®. It combines two established ideas:

    - **The agile spike** (from Extreme Programming, also used in Scrum and SAFe®): a time-boxed piece of research whose purpose is to reduce uncertainty, for example the risk of a technical approach or the unreliability of an estimate.
    - **AI evaluation guidance**, such as the **NIST AI Risk Management Framework (AI RMF 1.0)**. Its MEASURE function calls for measuring AI systems before deployment in conditions similar to the expected use, because AI performance depends directly on the quality and representativeness of the data.

**Risks it typically reveals**

| What the spike shows | Risk it reveals |
| --- | --- |
| Missing fields, inconsistent formats, poor scans | Data quality is lower than assumed in the estimate |
| Accuracy well below the target | The quality threshold may not be reachable at this price |
| Ambiguous or unusual inputs that the model gets wrong | Edge cases will need far more effort than planned |
| Client experts disagree on what the correct answer is | Acceptance will be disputed without an agreed evaluation set |
| Cost per request higher than assumed | Usage costs will eat the margin |
| Slow responses | Performance requirements may not be met |

**How to run it**

1. **Define one question** the spike must answer, e.g. *"Can we reach 90% correct answers on this type of document?"*
2. **Agree the time box** (typically a few days to two weeks) and who pays for it. It is often run as a short paid discovery phase.
3. **Get a sample of real data**, anonymised if needed. Include hard and unusual cases on purpose, not only clean examples.
4. **Build a small evaluation set**: inputs with expected outputs agreed with a client expert. A few dozen good examples are enough to start.
5. **Run the simplest workable approach** and measure quality, cost per request and response time.
6. **Record every surprise as a risk** (cause → risk → effect). Feed the results into the [assumption analysis](#assumption-analysis) and the SOW, for example as the agreed quality threshold and data requirements.

!!! success "When to use it"
    Before committing to a fixed price for any AI component, especially when the client expects a specific accuracy or when nobody has yet seen the real data.

!!! warning "Watch out for"
    A spike on clean, hand-picked data creates false confidence, which can be worse than no spike at all. Results from a small sample are indicative, not a guarantee: say so in the SOW. Keep the time box strict and treat the spike code as throwaway.

## Other techniques worth knowing { #other-techniques }

The four techniques above cover most needs. The PMBOK® Guide lists several others that complement them:

| Technique | In one sentence |
| --- | --- |
| **Prompt lists** | Predefined categories of risk sources that prompt broad thinking, e.g. PESTLE (political, economic, social, technological, legal, environmental) or TECOP (technical, environmental, commercial, operational, political). |
| **Expert interviews** | One-to-one conversations with experienced people or specialists; good for sensitive topics people won't raise in a group. |
| **Document analysis** | Careful review of the SOW, contract, requirements and plans to find gaps, ambiguities and inconsistencies. |
| **SWOT analysis** | Looks at strengths, weaknesses, opportunities and threats; helpful for finding opportunities, not only threats. |
| **Root cause analysis** | Looks behind a visible problem to its underlying causes, which often reveals further risks. |

## Further reading

- **PMBOK® Guide** (Project Management Institute): the *Identify Risks* process and its tools and techniques.
- **Gary Klein, "Performing a Project Premortem"**, Harvard Business Review, September 2007.
- **PRINCE2®**: the *Identify* step of the risk management procedure.
- **NIST AI Risk Management Framework (AI RMF 1.0, NIST AI 100-1)**: the MEASURE function on testing and evaluating AI systems.
- **SAFe® (Scaled Agile Framework), ["Spikes"](https://scaledagileframework.com/spikes/)**: on using time-boxed research to reduce technical risk and make estimates more reliable.
