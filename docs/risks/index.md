# Overview and risk map

The map shows how many risks in the knowledge base fall into each cell. The closer to the top right corner, the more urgently they need attention when pricing.

<table class="risk-map">
  <tr><th>Impact \ Probability</th><th>Low</th><th>Medium</th><th>High</th></tr>
  <tr><th>High</th><td class="a">0</td><td class="r">2</td><td class="r">2</td></tr>
  <tr><th>Medium</th><td class="g">0</td><td class="a">1</td><td class="r">0</td></tr>
  <tr><th>Low</th><td class="g">0</td><td class="g">0</td><td class="a">0</td></tr>
</table>

Update the numbers in the map by hand when you add a risk.

## All risks

| Risk | Category | Impact | Probability |
| --- | --- | --- | --- |
| [No clear definition of a "good" AI output](scope.md) | Scope | <span class="badge high">high</span> | <span class="badge critical">high</span> |
| [The demo works, production doesn't](model-quality.md) | Model quality | <span class="badge high">high</span> | <span class="badge medium">medium</span> |
| [Data access arrives late](client-data.md) | Client data | <span class="badge high">high</span> | <span class="badge critical">high</span> |
| [Inference costs grow faster than traffic](costs.md) | Costs | <span class="badge medium">medium</span> | <span class="badge medium">medium</span> |
| [Acceptance without a measurable quality threshold](acceptance.md) | Acceptance | <span class="badge high">high</span> | <span class="badge medium">medium</span> |
