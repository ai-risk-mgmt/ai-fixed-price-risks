# Risk template

Copy the block below into the right category page and fill it in. Delete any parts you don't need.

```markdown
## Risk name

<span class="badge high">impact: high</span>
<span class="badge medium">probability: medium</span>
<span class="badge phase">phase: pricing</span>

**Description.** What can go wrong and why it hurts especially in fixed price.

**Warning signs**

- ...
- ...

**Mitigation**

- ...
- ...

**Contract / SOW clauses**

- ...

!!! example "From practice"
    A short, anonymised story from a project.
```

## Available badges

| Type | Result |
| --- | --- |
| `<span class="badge critical">critical</span>` | <span class="badge critical">critical</span> |
| `<span class="badge high">high</span>` | <span class="badge high">high</span> |
| `<span class="badge medium">medium</span>` | <span class="badge medium">medium</span> |
| `<span class="badge low">low</span>` | <span class="badge low">low</span> |
| `<span class="badge phase">phase: delivery</span>` | <span class="badge phase">phase: delivery</span> |

## Available boxes

| Type at the start of a line | Colour |
| --- | --- |
| `!!! danger "Title"` | red, for warnings |
| `!!! warning "Title"` | orange |
| `!!! success "Title"` | green, for what worked |
| `!!! example "From practice"` | purple, for stories |
| `??? note "Title"` | collapsible, opens on click |

Write the box content on the next line, indented by 4 spaces.
