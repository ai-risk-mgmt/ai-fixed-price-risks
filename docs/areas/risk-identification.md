
# Risk identification

<p class="lead"><strong>Risk identification is the first step of the <a href="what-is-risk.md#cycle">risk management cycle</a>.</strong> Its goal is a list of risks that is as complete as possible, with each risk described clearly enough to be assessed. No single technique finds everything, so good practice is to combine several techniques and involve people with different perspectives. This area covers four core techniques from project management practice and one technique specific to AI-first delivery.</p>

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

AI-first projects get one more technique, specific to AI-first delivery:

<div class="cards" style="grid-template-columns: 1fr;" markdown>

<div class="card good" markdown>
<span class="icon">:material-flask-outline:</span>
<span class="kicker">AI-specific technique</span>
<p class="title">AI delivery spike</p>

<p class="meta"><b>Best for:</b> testing how much AI really speeds up delivery on this project &nbsp;·&nbsp; <b>Strength:</b> produces evidence, not opinions &nbsp;·&nbsp; <b>Limitation:</b> costs time; a small slice is indicative, not a guarantee &nbsp;·&nbsp; <b>When:</b> before committing to a fixed price</p>

[Details :octicons-arrow-right-24:](#ai-delivery-spike){ .stretch .more }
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
| AI-first delivery | Productivity assumed in the price not reached; hallucinated or insecure generated code; review and testing capacity; AI tool dependency and costs; client restrictions on AI tools |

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
4. Decide how to **validate** the most important assumptions early: a question to the client, a technical spike, a pilot with the AI tools.
5. Write the remaining assumptions **explicitly into the SOW or contract**, so that if one proves false there is a basis for a change request.

| Assumption | Confidence | Impact if false | Action |
| --- | --- | --- | --- |
| AI agents will cut development effort by 50% on this codebase | Low | High: effort exceeds the fixed budget | Risk + validate with an AI delivery spike before pricing |
| The client allows the use of our AI tools on its code | Medium | High: productivity assumed in the price disappears | Risk + SOW clause |
| Business requirements will be agreed and signed off by week 2 | Medium | High: agents build the wrong thing, rework | Risk + SOW clause with a date |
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

## AI-specific technique: AI delivery spike { #ai-delivery-spike }

**What it is.** Before committing to a fixed price, the team runs a short, time-boxed pilot: it builds a **small but representative slice of the real scope** with the planned AI tools and way of working, on the client's real codebase and requirements where possible, and **measures** how fast and how well the work really goes. The goal is not to deliver the slice but to test the assumptions behind the price. Unlike workshop techniques, which collect opinions, a spike produces **evidence**.

!!! note "Why measuring beats assuming"
    People consistently overestimate how much AI speeds them up. In a 2025 randomised controlled trial by the research group METR, experienced developers expected AI tools to make them about 24% faster. On their real projects they were 19% **slower**, and afterwards they still believed AI had sped them up. Tools have improved since, and other teams report large gains, so the lesson is not that AI is slow. The lesson is that **the speed-up on a given project must be measured, not assumed**.

!!! note "Where this technique comes from"
    It is not a named technique in the PMBOK® Guide or PRINCE2®. It applies the **agile spike** (from Extreme Programming, also used in Scrum and SAFe®), a time-boxed piece of research whose purpose is to reduce uncertainty, for example the risk of a technical approach or the unreliability of an estimate, to the biggest uncertainty of AI-first delivery: how well the AI will work on this particular project.

**Risks it typically reveals**

| What the spike shows | Risk it reveals |
| --- | --- |
| The slice took far longer than the AI-based estimate | Productivity assumed in the price will not be reached |
| Agents misread vague requirements and built the wrong thing | Requirements are not specific enough for AI-first delivery |
| Generated code calls functions or packages that do not exist | Hallucinations will need systematic checks |
| The same specification produced different code on each run | Non-determinism will complicate consistency and testing |
| Reviewers could not keep up with the generated code | Code review and testing will become the bottleneck |
| Security scans flagged issues in generated code | Extra security review is needed and must be priced in |
| The client's environment or policies block the AI tools | The AI-first approach may not be allowed at all |

**How to run it**

1. **Define one question** the spike must answer, e.g. *"Can we deliver a typical feature with AI agents at least 30% faster than without them, at acceptable quality?"*
2. **Agree the time box** (typically a few days to two weeks) and who pays for it. It is often run as a short paid discovery phase.
3. **Pick a representative slice**: a typical feature from the real backlog, including the messy parts (integration, legacy code, unclear rules), not the easiest task.
4. **Use the real way of working**: the same AI tools, specifications, code review and tests you plan to use in delivery.
5. **Measure** effort, rework, review time, defects and security findings, and compare them with the assumptions in the estimate.
6. **Record every surprise as a risk** (cause → risk → effect). Feed the results into the [assumption analysis](#assumption-analysis), the estimate and the SOW.

!!! success "When to use it"
    Before committing to a fixed price that assumes significant AI productivity, especially on an unfamiliar codebase, technology or domain, or when the client has not yet confirmed which AI tools are allowed.

!!! warning "Watch out for"
    A spike on the easiest, cleanest task creates false confidence, which can be worse than no spike at all. Results from a small slice are indicative, not a guarantee: say so in the SOW. Keep the time box strict and treat the spike code as throwaway.

## Other techniques worth knowing { #other-techniques }

The four techniques above cover most needs. The PMBOK® Guide lists several others that complement them:

| Technique | In one sentence |
| --- | --- |
| **Prompt lists** | Predefined categories of risk sources that prompt broad thinking, e.g. PESTLE (political, economic, social, technological, legal, environmental) or TECOP (technical, environmental, commercial, operational, political). |
| **Expert interviews** | One-to-one conversations with experienced people or specialists; good for sensitive topics people won't raise in a group. |
| **Document analysis** | Careful review of the SOW, contract, requirements and plans to find gaps, ambiguities and inconsistencies. |
| **SWOT analysis** | Looks at strengths, weaknesses, opportunities and threats; helpful for finding opportunities, not only threats. |
| **Root cause analysis** | Looks behind a visible problem to its underlying causes, which often reveals further risks. |

!!! success "Key takeaways"
    - No single technique finds everything: **combine** brainstorming, checklists, assumption analysis and pre-mortem.
    - Checklists bring in **lessons from past projects**; include an AI-first delivery category.
    - Write down and check **every assumption behind the estimate**, above all the expected AI productivity.
    - A **pre-mortem** makes it safe to say what could go wrong before it does.
    - An **AI delivery spike** measures what AI really delivers on the real codebase, instead of assuming it.

## Further reading

- **PMBOK® Guide** (Project Management Institute): the *Identify Risks* process and its tools and techniques.
- **Gary Klein, "Performing a Project Premortem"**, Harvard Business Review, September 2007.
- **PRINCE2®**: the *Identify* step of the risk management procedure.
- **METR, ["Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity"](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)** (2025): a randomised controlled trial of AI tools on real projects.
- **SAFe® (Scaled Agile Framework), ["Spikes"](https://scaledagileframework.com/spikes/)**: on using time-boxed research to reduce technical risk and make estimates more reliable.
