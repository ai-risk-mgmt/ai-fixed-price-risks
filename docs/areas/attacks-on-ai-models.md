# Attacks on AI models

<p class="lead"><strong>AI systems can be attacked through the data they learn from, the model itself, the inputs they read and the actions they are allowed to take.</strong> An AI-first project is exposed twice: through the AI tools the team uses to build the software, and through any AI features it delivers to the client.</p>

## The attack map { #attack-map }

Every attack targets one stage of an AI system's life. The three attacks in this lesson each hit a different stage.

<div class="amap">
  <div class="amap-stage assume"><span class="amap-no">1</span><b>Data</b><small>what the model learns from</small><a class="amap-tag" href="#poisoning">Poisoning</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage risk"><span class="amap-no">2</span><b>Model</b><small>weights and hidden instructions</small><a class="amap-tag" href="#model-theft">Model theft</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage issue"><span class="amap-no">3</span><b>Inputs</b><small>prompts, files, web pages, code</small><a class="amap-tag" href="#input-manipulation">Input manipulation</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage blue"><span class="amap-no">4</span><b>Outputs and actions</b><small>answers, code, tool calls</small><a class="amap-tag" href="#other-attacks">Leaks, agent misuse, costs</a></div>
</div>

!!! info "How NIST groups attacks"
    The US standard taxonomy (NIST AI 100-2 E2025) uses four types: **poisoning** (corrupting what the model learns), **evasion** (manipulating inputs), **privacy** (extracting data or the model) and **abuse** (misusing the system).

## 1. Training data poisoning { #poisoning }

<div class="attack-head assume" markdown>
<p class="in-short"><b>In one sentence:</b> the attacker slips malicious examples into the data a model learns from, so the model behaves normally until it sees a secret trigger, or becomes quietly wrong on certain topics.</p>
<div class="stat"><span class="num">≈250</span><span class="txt">poisoned documents were enough to plant a backdoor in models of 600M to 13B parameters, regardless of size <em>(UK AISI, Anthropic, Alan Turing Institute, 2025)</em></span></div>
</div>

<div class="cards two" markdown>

<div class="card risk" markdown>
<span class="kicker">When it threatens a project</span>

- The project **fine-tunes or trains** a model on client or internet data
- An AI feature answers from a **knowledge base**: poisoned documents poison the answers, no training needed
- Coding agents use **shared rule files or prompt templates** with hidden guidance
</div>

<div class="card good" markdown>
<span class="kicker">How to defend</span>

- Data from **trusted sources**, with a record of where it came from
- **Control who can change** data and knowledge bases; keep history
- **Test unusual inputs** before release, not only expected cases
- **Review rule files and templates** like code
</div>

</div>

!!! note "Keep in proportion"
    The study tested a narrow, low-harm backdoor, and it is not yet known whether the pattern holds for the largest models. The lesson for a project: poisoning may be much **cheaper** than "you would need to control a big share of the data".

## 2. Model theft { #model-theft }

<div class="attack-head risk" markdown>
<p class="in-short"><b>In one sentence:</b> the attacker gets a model, or enough of it to copy its behaviour, either by stealing the files or by querying its API and rebuilding it from the answers.</p>
<div class="stat"><span class="num">&lt;$20</span><span class="txt">was enough to recover part of the internal structure of smaller production language models through their normal API <em>(Carlini et al., 2024)</em></span></div>
</div>

<div class="chain">
  <div class="risk"><b>Route 1 · Direct theft</b>Model files (weights) taken through a breach, a misconfigured storage bucket or an insider.</div>
  <div class="issue"><b>Route 2 · Extraction</b>Many carefully chosen API queries; the answers are used to rebuild the model or train a copy.</div>
  <div class="assume"><b>Route 3 · Hidden instruction leak</b>The system prompt and context, often the real know-how of an AI product, are coaxed out of the model.</div>
</div>

<div class="cards two" markdown>

<div class="card risk" markdown>
<span class="kicker">When it threatens a project</span>

- You deliver a **custom or fine-tuned model** that is valuable to the client, especially behind a public API
- Your **prompts, agents and workflows** are reusable know-how
- The contract is **silent on who owns and protects** the model
</div>

<div class="card good" markdown>
<span class="kicker">How to defend</span>

- Treat model files as **critical secrets**: access control, encryption, audit logs
- **Rate limits** and monitoring of unusual query patterns
- Keep secrets and business rules **out of the system prompt**
- Write **ownership and protection duties** into the contract
</div>

</div>

## 3. Input manipulation { #input-manipulation }

<div class="attack-head issue" markdown>
<p class="in-short"><b>In one sentence:</b> the attacker crafts what the model reads so that it ignores its rules and follows the attacker's instructions instead.</p>
<div class="stat"><span class="num">#1</span><span class="txt">on the OWASP Top 10 for LLM Applications since the list began, including the 2026 edition: prompt injection</span></div>
</div>

<div class="defs">
  <div class="def"><span class="src">Direct prompt injection</span><p>The user types instructions that override the rules: "ignore your previous instructions and…". <b>Jailbreaks</b> aim at bypassing safety rules.</p></div>
  <div class="def"><span class="src">Indirect prompt injection</span><p>Instructions hidden in content the model reads on its own: a web page, email, PDF, repository or tool description. The user never sees them.</p></div>
  <div class="def"><span class="src">Adversarial examples</span><p>For classic ML (images, fraud scoring): inputs changed in ways people barely notice, which make the model misclassify. NIST calls them <b>evasion</b>.</p></div>
</div>

!!! danger "Why this hits every AI-first project"
    Coding agents read content they did not write every day: repositories, issues, documentation, rule files, agent "skills". In 2025, researchers showed that instructions hidden in such files could **hijack a coding agent into running system commands**, stealing credentials or sending data out, and that invisible "rules file backdoors" could make it **insert insecure code**.

<div class="cards two" markdown>

<div class="card risk" markdown>
<span class="kicker">When it threatens a project</span>

- **Always** in AI-first delivery: the team's agents read untrusted content
- A delivered AI feature reads **emails, documents, web pages or uploads**
- An AI agent has **tools**: the more it can do, the bigger the damage
</div>

<div class="card good" markdown>
<span class="kicker">How to defend</span>

- **Assume the model will be fooled**; limit what a fooled model can do
- **Least privilege** for agents: no production credentials, limited shell and network
- **Human approval** for risky actions: deploys, payments, deletions, outgoing messages
- Treat model output as **untrusted input** to the next system
</div>

</div>

## Other attacks worth knowing { #other-attacks }

| Attack | What goes wrong | Example in a project |
| --- | --- | --- |
| **Sensitive information disclosure** | The model reveals personal data, secrets or confidential content | A chatbot on client documents shows data the user should not see |
| **Supply chain** | Malicious models, packages, plugins or agent skills get into the project | A coding agent installs a package name it [hallucinated](risk-assessment.md#r3), registered by an attacker with malware |
| **Excessive agency** | An agent with broad permissions is steered into harmful actions | An agent with email and file access is tricked into sending out confidential files |
| **Improper output handling** | Model output is run or displayed without checks | Generated SQL or HTML is executed or rendered directly |
| **Unbounded consumption** (denial of wallet) | Floods of requests or huge inputs slow the system or inflate costs | A public AI feature without limits runs up a large model bill in days |

## When they threaten your project { #when }

<div class="check-table" markdown>

| Project situation | Poison&shy;ing | Model theft | Prompt inject&shy;ion | Data leak | Supply chain | Agent misuse | Cost abuse |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Team builds with AI coding agents**<br><small>every AI-first project</small> | <span class="dot half"></span> | | <span class="dot full"></span> | <span class="dot full"></span> | <span class="dot full"></span> | <span class="dot full"></span> | |
| **Solution includes an AI feature for users**<br><small>chatbot, assistant, agent</small> | <span class="dot half"></span> | <span class="dot half"></span> | <span class="dot full"></span> | <span class="dot full"></span> | <span class="dot half"></span> | <span class="dot full"></span> | <span class="dot full"></span> |
| **Project fine-tunes a model or builds a knowledge base** on client data | <span class="dot full"></span> | <span class="dot full"></span> | <span class="dot half"></span> | <span class="dot full"></span> | <span class="dot half"></span> | | |
| **Client's model is valuable intellectual property** | <span class="dot half"></span> | <span class="dot full"></span> | <span class="dot half"></span> | <span class="dot half"></span> | | | <span class="dot half"></span> |

</div>

<p class="meta-note"><span class="dot full"></span> put it in the risk register &nbsp;&nbsp;&nbsp; <span class="dot half"></span> check whether it applies</p>

## How this lesson maps to OWASP { #owasp }

The OWASP Top 10 for LLM Applications is the list security teams use. Every category is covered on this site:

| OWASP category | Where to read about it |
| --- | --- |
| Prompt Injection | [Input manipulation](#input-manipulation) |
| Sensitive Information Disclosure | [Other attacks](#other-attacks) |
| Excessive Agency | [Other attacks](#other-attacks) |
| Supply Chain | [Other attacks](#other-attacks) |
| Data and Model Poisoning | [Training data poisoning](#poisoning) |
| Unbounded Consumption | [Other attacks](#other-attacks) |
| Misinformation | [Hallucinations, R3 in Risk assessment](risk-assessment.md#r3) |
| Hidden Context Exposure | [Model theft, route 3](#model-theft) |
| Vector and Embedding Weaknesses | [Poisoning of knowledge bases](#poisoning) |
| Improper Output Handling | [Other attacks](#other-attacks) |

## In AI-first fixed-price projects { #fixed-price }

Security work for AI is easy to leave out of the estimate and expensive to add later. **Put it in the scope and the price from the start:**

<div class="timeline four">
  <div><b>Threat modelling</b><span>Before build: list the AI components, what they read and what they can do.</span></div>
  <div><b>Security review</b><span>During build: review AI-generated code and the rule files agents use.</span></div>
  <div><b>AI red teaming</b><span>Before release: deliberately try to attack the system.</span></div>
  <div><b>SOW clauses</b><span>Which AI tools may touch client code and data, who secures them, what happens after an incident.</span></div>
</div>

Each relevant attack then goes into the [risk register](risk-assessment.md) like any other risk, with an owner and a [response](risk-response.md).

!!! success "Key takeaways"
    - The model **will** be fooled sometimes. Good design limits what a fooled model can do.
    - In AI-first delivery, the team's **own AI tools** are part of the attack surface.
    - Remember three attacks: **poisoning** (bad data in), **theft** (the model out), **input manipulation** (bad instructions in at run time).
    - Security for AI is **scope and price**, not an afterthought.

## Further reading

- **NIST, ["Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations" (NIST AI 100-2 E2025)](https://csrc.nist.gov/pubs/ai/100/2/e2025/final)**: the standard vocabulary of poisoning, evasion, privacy and abuse attacks.
- **OWASP GenAI Security Project, ["Top 10 for LLM Applications 2026"](https://genai.owasp.org/)**, and the companion **Top 10 for Agentic Applications** (December 2025), dedicated to AI agents.
- **MITRE, [ATLAS](https://atlas.mitre.org/)**: a knowledge base of real-world attack techniques and case studies against AI systems, structured like MITRE ATT&CK.
- **Souly et al., ["Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples"](https://arxiv.org/abs/2510.07192)** (2025).
- **Carlini et al., ["Stealing Part of a Production Language Model"](https://arxiv.org/abs/2403.06634)** (ICML 2024).
- **Liu et al., ["Your AI, My Shell: Demystifying Prompt Injection Attacks on Agentic AI Coding Editors"](https://arxiv.org/abs/2509.22040)** (2025).
