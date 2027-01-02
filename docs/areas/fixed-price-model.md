# The fixed price model

<p class="lead"><strong>A contract model does not remove risk. It decides who carries it.</strong> This lesson compares the three models most often used in software delivery (time and materials, fixed capacity and fixed price) and explains three mechanisms that make fixed price work: capacity, the risk reserve and change requests.</p>

## Three models at a glance { #three-models }

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">Time and materials (T&M)</span>
<p class="title">The client buys hours</p>

The client pays agreed rates for the time actually worked. Scope can change at any moment; the final cost is open.

<p class="meta"><b>Paid for:</b> effort</p>
</div>

<div class="card assume" markdown>
<span class="kicker">Fixed capacity</span>
<p class="title">The client buys a team</p>

A dedicated team of agreed size and skills for a fixed monthly fee. The client sets priorities; the vendor keeps the team staffed and productive.

<p class="meta"><b>Paid for:</b> a team per month</p>
</div>

<div class="card risk" markdown>
<span class="kicker">Fixed price (FP)</span>
<p class="title">The client buys a result</p>

One agreed price for a defined scope, delivered by an agreed date. If it takes more effort than planned, the vendor pays for it.

<p class="meta"><b>Paid for:</b> deliverables</p>
</div>

</div>

Lesson 6 compares fixed price with staff augmentation and [forward deployed engineering](forward-deployed-engineering.md). Here the focus is on how risk moves between the three classic models.

## Who carries the risk { #who-carries-the-risk }

<div class="rspec">
  <div class="rspec-points">
    <div class="rspec-pt blue" style="left: 10%"><b>T&M</b></div>
    <div class="rspec-pt assume" style="left: 50%"><b>Fixed capacity</b></div>
    <div class="rspec-pt risk" style="left: 90%"><b>Fixed price</b></div>
  </div>
  <div class="rspec-bar"></div>
  <div class="rspec-ends"><span>← Client carries most of the risk</span><span>Vendor carries most of the risk →</span></div>
</div>

The picture is a simplification: each model splits **different kinds of risk** differently.

| Risk | T&M | Fixed capacity | Fixed price |
| --- | --- | --- | --- |
| **The estimate is wrong** (the work takes longer) | Client | Client: less gets done in the same months | **Vendor** |
| **The scope changes** | Client | Client: reprioritises the backlog | Client, **through change requests** |
| **The team is less productive than planned** (including the expected AI speed-up) | Client | Shared: client gets less, vendor must fix team performance | **Vendor** |
| **People leave or are unavailable** | Client finds the gap in output | **Vendor**: must replace people quickly | **Vendor** |
| **Quality problems found later** | Client | Client, unless a warranty says otherwise | **Vendor**, within the warranty |

!!! tip "The rule behind the table"
    The party that **controls** a risk should carry it. The vendor controls how it estimates and works, so in fixed price it carries the estimate. The client controls what it asks for, so scope changes are paid by the client in every model.

## Capacity { #capacity }

Capacity is the amount of work a team can deliver in a period. It matters in every model, but it means something different in each:

- In **T&M**, capacity is simply the people the client pays for.
- In **fixed capacity**, it is **the product**: the vendor commits to a team of a given size and skill mix, and to replacing anyone who leaves within an agreed time.
- In **fixed price**, capacity is **the vendor's internal plan**: how many people, for how long, are needed to deliver the scope. The client does not buy it, but the price is built on it.

!!! example "In AI-first projects"
    With AI agents doing most of the coding, **headcount no longer tells you output**. A team of four with well-run agents may deliver what used to need eight, or may not, if the agents struggle on the codebase. In fixed capacity, agree how output will be measured, not only how many people are on the team. In fixed price, the capacity plan rests on an assumption about AI productivity, which should be [measured, not assumed](risk-identification.md#ai-delivery-spike).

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

How the reserve works in the other models:

| | T&M | Fixed capacity | Fixed price |
| --- | --- | --- | --- |
| **Is a risk reserve in the price?** | No | No | **Yes** |
| **Where the buffer for surprises sits** | In the client's budget | In the backlog: lower-priority items are dropped | In the vendor's price |
| **Who keeps what is not used** | Client | Client | Vendor |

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

**How change behaves in each model:**

- **T&M**: no CR needed; the client simply redirects the team, and the bill follows.
- **Fixed capacity**: changes go into the backlog and push other items out; a CR is needed only to change the team itself.
- **Fixed price**: every change needs a CR. Without a disciplined process, small unpriced changes add up (**scope creep**) and eat the reserve.

!!! example "Change requests in AI-first fixed price"
    - **"The agent can do it in an hour."** AI makes building a change fast, but review, testing, regression and documentation still cost time. Price the whole change, not the coding.
    - **The AI itself changes.** When the AI provider updates or retires a model, a feature built on it may behave differently. Agree in the contract whether adapting to a new model version is a change or part of the fixed scope.
    - **Vague requirements produce disputes about what is a change.** How to write requirements that prevent this is the subject of topic 19 in the [learning plan](../learning-plan.md).

## Choosing the model { #choosing }

| Choose | When |
| --- | --- |
| **T&M** | The scope is unclear or exploratory, and the client wants full control and can manage the team |
| **Fixed capacity** | The work is ongoing, priorities change often, and the client wants a stable team with predictable monthly cost |
| **Fixed price** | The scope can be written down as testable requirements, the client needs budget certainty, and the vendor can estimate with confidence |

Many engagements combine them: for example a short **T&M discovery phase** to clarify scope and measure AI productivity, followed by a **fixed price** for the build.

!!! success "Key takeaways"
    - A contract model **allocates** risk; it does not remove it.
    - In fixed price, the vendor carries the **estimate and productivity** risk; the client still pays for **scope changes**.
    - In AI-first projects, **headcount no longer predicts output**: base capacity on measured AI productivity.
    - The **risk reserve** belongs in the fixed price and should be calculated from named risks.
    - Every change goes through a **change request** before work starts; price the whole change, not only the coding.

## Further reading

- **PMBOK® Guide** (Project Management Institute): Project Procurement Management, contract types and their risk allocation.
- **Adrienne Watt, [Project Management, chapter 13: Procurement Management](https://opentextbc.ca/projectmanagement/chapter/chapter-13-procurement-management-project-management/)** (open textbook): fixed-price, cost-reimbursable and time-and-materials contracts compared.
- **PRINCE2®** (AXELOS/PeopleCert): the *Change* practice (a *theme* in earlier editions), with change authority and change budget.
