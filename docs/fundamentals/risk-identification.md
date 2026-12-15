# Risk identification

Identification is the first step of the [risk management cycle](what-is-risk.md#cycle). Combining several techniques works best, because each one catches different kinds of risks.

## When to use which technique

| Technique | Best when... | Time | Who takes part |
| --- | --- | --- | --- |
| [Brainstorming](#brainstorming) | The project is new or unusual and you need a broad view | 45–60 min | The team, ideally with presales and an AI expert |
| [Checklists](#checklists) | You want a quick check that no known traps were missed | 15–30 min | One person or a pair |
| [Assumption analysis](#assumption-analysis) | You are preparing an estimate or a SOW | 30–60 min | The estimator + the delivery manager |
| [Pre-mortem](#pre-mortem) | The plan is ready and the team is too optimistic | 45–60 min | The whole project team |

## Brainstorming { #brainstorming }

**What it is.** A group names as many possible risks as it can in a short time, without judging them. Selection and assessment come afterwards.

**How to run it**

1. Present the project goal, scope and key constraints (price, deadline).
2. Give participants 5–10 minutes to write risks on sticky notes silently, each on their own. This stops the loudest person from dominating.
3. Collect the notes and group similar ones.
4. Only now discuss them and remove duplicates.

**When to use it.** At the start of a new or unusual project, when you have no similar experience to draw on.

!!! tip "Prompt questions for AI projects"
    What if the model doesn't reach the required quality? What if the data is different from what we think? What if the model provider changes its price or retires the model? What if the client expects answers "like a human"?

## Checklists { #checklists }

**What it is.** You go through a ready-made list of risks collected from previous projects and ask of each item: does this apply to us?

**How to run it**

1. Take a checklist, e.g. the [Pre-pricing checklist](../checklists/pricing.md) or the list of categories in the [risk overview](../risks/index.md).
2. Mark each item: applies / doesn't apply / don't know.
3. Treat every "don't know" as a risk until you clarify it.

**When to use it.** Always, as a complement to other techniques. Especially for repeatable project types and under time pressure.

!!! warning "Limitation"
    A checklist only catches what has happened before. New, project-specific risks will slip through, so never use it as your only technique.

## Assumption analysis { #assumption-analysis }

**What it is.** You list every assumption the plan and price rely on, then check each one. Every uncertain assumption is a risk.

**How to run it**

1. List the assumptions in the estimate, plan and SOW. Look for sentences like "the client will provide…", "we assume that…", "the model will handle…".
2. For each assumption, rate two things: **how certain it is** and **what happens if it turns out false**.
3. Move uncertain and important assumptions into the risk register as risks.
4. Write the remaining assumptions explicitly into the SOW.

| Assumption | Certainty | Effect if false | Outcome |
| --- | --- | --- | --- |
| The client will provide 500 labelled test examples | Low | No basis for quality acceptance | Risk + SOW clause |
| One language model is enough | Medium | Higher costs and longer integration | Risk |
| Users write in English | High | Small | SOW clause |

**When to use it.** For every fixed-price estimate, because that is exactly where hidden assumptions most often eat the margin.

## Pre-mortem { #pre-mortem }

**What it is.** The team imagines that the project **has already ended in failure** and looks for the reasons why. The technique was popularised by psychologist Gary Klein. Asking "why did it fail?" breaks through optimism more easily than asking "what could go wrong?".

**How to run it**

1. Tell the team: "It's a year from now. The project went 40% over budget and the client is unhappy. What happened?"
2. Everyone spends 5–10 minutes writing down possible causes.
3. Go round the room, each person reading one cause at a time, until the list runs out.
4. Pick the most likely causes and add them to the risk register with a response.

**When to use it.** When the plan and estimate are almost ready, before the contract is signed. Especially when the team is very confident or the project is strategic.

!!! example "Typical answers in AI projects"
    "The demo was on hand-picked data." "Nobody defined what a good answer means." "API costs grew tenfold once all the users came in."

## How to combine the techniques

A proven order when pricing an AI fixed-price project:

1. **Assumption analysis** while building the estimate.
2. **Checklist**, so you don't miss known traps.
3. **Brainstorming** with the team, to add project-specific risks.
4. **Pre-mortem** just before sending the offer, as a final optimism test.
