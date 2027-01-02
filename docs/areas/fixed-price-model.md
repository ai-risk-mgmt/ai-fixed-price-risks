# The fixed price model

<p class="lead"><strong>In fixed price, the vendor promises a defined result for one agreed price, and takes on the risk that the work costs more than planned.</strong> This lesson explains what exactly the vendor takes on, and the three mechanisms that make fixed price work: capacity, the risk reserve and change requests. How fixed price compares with staff augmentation and other models is covered in <a href="forward-deployed-engineering.md">Forward deployed engineering</a>.</p>

## What the vendor takes on { #what-the-vendor-takes-on }

A fixed price does not make risk disappear. It moves most of the **delivery risk** to the vendor, while the client keeps the risk of **changing its mind**.

| Risk | Who carries it in fixed price | How to protect the price |
| --- | --- | --- |
| **The estimate is wrong** (the work takes longer) | Vendor | A [risk reserve](#risk-reserve) calculated from named risks |
| **The team is less productive than planned**, including the expected AI speed-up | Vendor | A [capacity plan](#capacity) based on measured, not assumed, productivity |
| **The client changes the scope** | Client, through a change request | A disciplined [change request](#change-requests) process |
| **Requirements are vague** | Disputed, and in practice often the vendor | Clear acceptance criteria, and the rule that separates a [clarification from a change](#change-requests) |
| **People leave or are unavailable** | Vendor | Buffer in the capacity plan; knowledge not held by one person |
| **Defects found after delivery** | Vendor, within the warranty | Testing and an agreed definition of done |
| **The AI provider changes a model or its prices** | Vendor, unless the contract says otherwise | A contract clause on model changes; AI usage costs in the estimate |

!!! tip "The rule behind the table"
    The party that **controls** a risk should carry it. The vendor controls how it estimates and works, so it carries the estimate. The client controls what it asks for, so it pays for scope changes.

## Capacity { #capacity }

Capacity is the amount of work a team can deliver in a period. In fixed price the client does not buy capacity, but **the price is built on the vendor's capacity plan**: how many people, with which skills, for how long, are needed to deliver the scope.

A capacity plan behind a fixed price should cover:

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">The team</span>

- **Size and skill mix**, including senior people for review
- **Availability**: holidays, onboarding, part-time roles
</div>

<div class="card assume" markdown>
<span class="kicker">The productivity</span>

- How much the team delivers per sprint, **including the AI speed-up**
- Based on **measurement**, not on vendor claims
</div>

<div class="card risk" markdown>
<span class="kicker">The client's side</span>

- **Client time** for decisions, reviews, testing and access
- Written into the SOW as an **assumption**
</div>

</div>

!!! example "In AI-first projects"
    With AI agents doing most of the coding, **headcount no longer tells you output**. A team of four with well-run agents may deliver what used to need eight, or may not, if the agents struggle on the codebase. The capacity plan rests on an assumption about AI productivity, which should be [measured, not assumed](risk-identification.md#ai-delivery-spike). And as AI speeds up coding, **the client's capacity** to decide, review and accept often becomes the bottleneck.

In a **fixed capacity** contract (also called a **dedicated team**), capacity is the opposite: it is exactly what the client buys, while the scope stays open.

## The risk reserve { #risk-reserve }

In fixed price, the vendor carries the estimate risk, so the price must include money to pay for it. A fixed price is built from three layers:

<div class="pricebar">
  <div class="pb base" style="flex: 70"><b>Base estimate</b><span>effort for the scope, as planned</span></div>
  <div class="pb reserve" style="flex: 18"><b>Risk reserve</b><span>for known risks</span></div>
  <div class="pb margin" style="flex: 12"><b>Margin</b><span>profit</span></div>
</div>
<p class="meta-note">Illustrative proportions only: the right reserve depends on the risks of each project.</p>

- The **risk reserve** (contingency reserve) covers the **known risks** in the register. How to size it from expected monetary value is explained in [Risk assessment](risk-assessment.md#risk-exposure).
- The vendor may also hold a **management reserve** for unknown risks. It usually sits outside the price shown to the client, in the vendor's own budget.
- **Unused reserve becomes margin** for the vendor. Used-up reserve with work still left means the margin is being eaten.

!!! warning "Watch out for"
    A reserve that is too small makes the price attractive and the project loss-making. A reserve that is too big loses the deal. That is why the reserve should be **calculated from named risks**, not added as a flat percentage: it is defensible in negotiation and it shows which assumptions drive the price.

## Change requests { #change-requests }

In fixed price, the scope is fixed, so any change must go through a **change request (CR)**: a formal proposal to change the scope, price or schedule, agreed by both parties before the work starts.

**First, decide what you are dealing with:**

<div class="defs">
  <div class="def"><span class="src">Change</span><p>New or different work beyond the agreed scope. <b>Goes through a CR</b> and is usually paid by the client.</p></div>
  <div class="def"><span class="src">Defect</span><p>The delivered work does not meet the agreed requirements. <b>Fixed by the vendor</b> at its own cost.</p></div>
  <div class="def"><span class="src">Clarification</span><p>A detail the scope left open, resolved within its intent. <b>No CR</b>, but record the decision.</p></div>
</div>

**Then follow the process:**

<div class="timeline five">
  <div><b>Request</b><span>Anyone can raise it; it is written down with the reason for the change.</span></div>
  <div><b>Impact analysis</b><span>The vendor assesses the effect on effort, schedule, quality and existing risks.</span></div>
  <div><b>Offer</b><span>A price and a new date, or a trade-off: what is removed to make room.</span></div>
  <div><b>Decision</b><span>The client approves or rejects it in writing, through the agreed change authority.</span></div>
  <div><b>New baseline</b><span>Scope, plan, price and risk register are updated. Only now does the work start.</span></div>
</div>

!!! warning "Watch out for scope creep"
    Small changes done "as a favour", without a change request, add up and quietly eat the reserve. Keep a **change log**, agree in advance **who may approve changes** (the change authority), and consider a small **change budget** for minor changes, so that they do not each need a negotiation.

!!! example "Change requests in AI-first fixed price"
    - **"The agent can do it in an hour."** AI makes building a change fast, but review, testing, regression and documentation still cost time. Price the whole change, not the coding.
    - **The AI itself changes.** When the AI provider updates or retires a model, a feature built on it may behave differently. Agree in the contract whether adapting to a new model version is a change or part of the fixed scope.
    - **Vague requirements produce disputes about what is a change.** How to write requirements that prevent this is the subject of topic 19 in the [learning plan](../learning-plan.md).

!!! tip "Fixed price does not have to start on day one"
    When the scope or the AI productivity is still uncertain, a short **time-and-materials discovery phase** can clarify the requirements and measure what the AI really delivers, followed by a **fixed price** for the build.

!!! success "Key takeaways"
    - In fixed price, the vendor carries the **estimate and productivity** risk; the client pays for **scope changes**.
    - The price is built on a **capacity plan**: team, productivity (measured, including AI) and the client's own time.
    - In AI-first projects, **headcount no longer predicts output**.
    - The **risk reserve** belongs in the price and should be calculated from named risks.
    - Every change goes through a **change request** before work starts; price the whole change, not only the coding.

## Further reading

- **PMBOK® Guide** (Project Management Institute): Project Procurement Management, contract types and their risk allocation.
- **Adrienne Watt, [Project Management, chapter 13: Procurement Management](https://opentextbc.ca/projectmanagement/chapter/chapter-13-procurement-management-project-management/)** (open textbook): fixed-price, cost-reimbursable and time-and-materials contracts compared.
- **PRINCE2®** (AXELOS/PeopleCert): the *Change* practice (a *theme* in earlier editions), with change authority and change budget.
