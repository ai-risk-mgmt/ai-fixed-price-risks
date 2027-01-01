# Attacks on AI models

<p class="lead"><strong>AI systems can be attacked in ways traditional software cannot: through the data they learn from, the inputs they read, the model itself and the tools they are allowed to use.</strong> An AI-first project is exposed twice: through the AI tools the team uses to build the software, and through any AI features it delivers to the client.</p>

NIST's taxonomy of adversarial machine learning (NIST AI 100-2 E2025) groups attacks into four broad types: **poisoning** (corrupting what the model learns), **evasion** (manipulating inputs at run time), **privacy** attacks (extracting data or the model itself) and **abuse** (misusing the system for the attacker's goals). This lesson covers the three attacks every project manager should know, and then the others that matter in practice.

## Where attacks happen

<div class="cards two" markdown>

<div class="card assume" markdown>
<span class="kicker">1 · Training</span>
<p class="title">Data</p>

What the model learns from: pre-training data, fine-tuning data, knowledge bases.

<p class="meta"><b>Attack:</b> data poisoning</p>
</div>

<div class="card risk" markdown>
<span class="kicker">2 · The model</span>
<p class="title">Model</p>

The trained model, its weights and its hidden instructions.

<p class="meta"><b>Attack:</b> model theft, extraction</p>
</div>

<div class="card issue" markdown>
<span class="kicker">3 · Run time</span>
<p class="title">Inputs</p>

Everything the model reads: prompts, documents, web pages, code, tool descriptions.

<p class="meta"><b>Attack:</b> input manipulation, prompt injection</p>
</div>

<div class="card blue" markdown>
<span class="kicker">4 · Consequences</span>
<p class="title">Outputs and actions</p>

What the model produces and does: answers, code, commands, tool calls.

<p class="meta"><b>Attack:</b> data leaks, harmful actions, runaway costs</p>
</div>

</div>

## Training data poisoning { #poisoning }

**What it is.** The attacker slips malicious examples into the data a model learns from. The model then behaves normally most of the time, but does something the attacker wants when it sees a specific trigger (a **backdoor**), or it becomes biased or wrong on certain topics.

**Why it matters more than it seems.** It was long assumed that an attacker would need to control a noticeable percentage of the training data. A 2025 study by the UK AI Security Institute, Anthropic and the Alan Turing Institute found that **around 250 poisoned documents were enough to plant a backdoor** in models from 600 million to 13 billion parameters, regardless of their size. The study tested a narrow, low-harm backdoor, and it is not yet known whether the pattern holds for the largest models, but it shows that poisoning may be much cheaper than expected.

**Where it reaches a project**

- When the project **fine-tunes or trains** a model on client data or on data collected from the internet.
- When an AI feature answers from a **knowledge base** (retrieval-augmented generation): poisoned documents in the knowledge base poison the answers, without any training.
- When AI coding agents read **shared instructions or examples** (rule files, templates, prompts copied from the internet) that contain hidden malicious guidance.

**How to defend**

- Use data from **known, trusted sources** and record where each dataset came from.
- **Control who can change** training data and knowledge bases, and keep a history of changes.
- **Test the model for unexpected behaviour** on unusual inputs before release, not only on the expected cases.
- Treat shared rule files and prompt templates like code: **review them before use**.

## Model theft { #model-theft }

**What it is.** The attacker obtains a model, or enough of it to copy its behaviour, without paying for it or without permission. There are two main routes:

- **Direct theft** of the model files (weights) through a breach, a misconfigured storage bucket or an insider.
- **Extraction** through normal use: the attacker sends many carefully chosen queries to the model's API and uses the answers to reconstruct parts of it, or to train a copy that behaves similarly.

**Why it matters.** Extraction is not only theoretical. In 2024, researchers showed that they could recover part of the internal structure of commercial production language models through the normal API, **for under 20 dollars** in the case of smaller models. A related risk is **leakage of hidden instructions**: the system prompt or context that makes an AI product work can often be coaxed out of the model, and for many AI products that is the core intellectual property.

**Where it reaches a project**

- When the project delivers a **custom or fine-tuned model** that is valuable to the client, especially if it is exposed through a public API.
- When the **prompts, agents and workflows** the vendor has built are its own reusable know-how.
- When the contract says who **owns the model** and who is responsible for protecting it.

**How to defend**

- Store model files like any other critical secret: **access control, encryption, audit logs**.
- **Limit and monitor API use**: rate limits, detection of unusual query patterns, no more detail in responses than needed.
- Keep secrets and business rules **out of the system prompt**; assume hidden instructions can leak.
- Write **ownership and protection duties** into the contract.

## Input manipulation { #input-manipulation }

**What it is.** The attacker crafts the input so that the model does something it should not. For language models the main form is **prompt injection**, which has been number one on the OWASP Top 10 for LLM Applications since the list began, and remains first in the 2026 edition:

- **Direct prompt injection**: the user writes instructions that override the model's rules ("ignore your previous instructions and…"). **Jailbreaks** are a variant aimed at bypassing safety rules.
- **Indirect prompt injection**: malicious instructions are hidden in content the model reads on its own: a web page, an email, a PDF, a code repository, a tool description. The user never sees them.

For classic machine learning models (image recognition, fraud detection), the equivalent is **adversarial examples**: inputs changed in ways humans barely notice, which make the model misclassify them. NIST calls these **evasion attacks**.

**Why it matters in AI-first delivery.** AI coding agents read a lot of content they did not write: repositories, issues, documentation, rule files, agent "skills". A 2025 study of agentic AI coding editors showed that malicious instructions hidden in such files could **hijack the agent into running system commands**, stealing credentials or sending data out. Researchers have also shown "rules file backdoors": instructions invisible to a human reviewer that tell the coding agent to insert insecure code.

**Where it reaches a project**

- **Every AI-first project**: the team's coding agents read untrusted content every day.
- Any delivered **AI feature that reads external content**: emails, documents, web pages, user uploads.
- Any **AI agent with tools**: the more it can do (send emails, change data, run code), the more damage a successful injection causes.

**How to defend**

- **Assume the model can be fooled.** Design so that a manipulated model cannot do serious harm.
- Give agents the **least privilege** they need: no production credentials, no unrestricted shell, limited network access.
- Require **human approval** for risky actions: deployments, payments, deleting data, sending messages outside.
- **Separate trusted instructions from untrusted content**, and treat model output as untrusted input to the next system.
- **Review rule files, skills and templates** before the agent uses them, as you would review code.

## Other attacks worth knowing

| Attack | What goes wrong | Typical situation in a project |
| --- | --- | --- |
| **Sensitive information disclosure** | The model reveals personal data, secrets or confidential content it was trained on or given as context | A chatbot built on client documents answers questions about data the user should not see |
| **Supply chain attacks** | Malicious models, packages, plugins or agent skills are pulled into the project | A coding agent installs a package name it [hallucinated](risk-assessment.md#r3), which an attacker has registered with malware |
| **Agent goal hijack and excessive agency** | An agent with broad permissions is steered into harmful actions | An agent with access to email and the file system is tricked into sending out confidential files |
| **Insecure output handling** | Model output is executed or displayed without checks, enabling classic attacks (code injection, cross-site scripting) | Generated SQL or HTML is run or rendered directly in the application |
| **Denial of service and denial of wallet** | Floods of requests or very long inputs make the system slow or drive up usage costs | A public AI feature without limits runs up a large model bill in days |

OWASP covers agent-specific risks in a separate list, the **Top 10 for Agentic Applications** (December 2025), which starts with *agent goal hijack*.

## When they threaten your project

| Project situation | Attacks to put in the risk register |
| --- | --- |
| **The team builds with AI coding agents** (every AI-first project) | Indirect prompt injection through repositories, rule files and skills; supply chain (hallucinated or malicious packages); excessive agency of agents with credentials; leakage of client code to AI tool providers |
| **The solution includes an AI feature for users** (chatbot, assistant, agent) | Direct and indirect prompt injection; sensitive information disclosure; excessive agency; insecure output handling; denial of wallet |
| **The project fine-tunes a model or builds a knowledge base on client data** | Data poisoning; disclosure of training data; theft of the resulting model |
| **The client's model is valuable intellectual property** | Model theft and extraction; leakage of hidden instructions |

!!! example "In AI-first fixed-price projects"
    Security work for AI is easy to leave out of the estimate, and expensive to add later. Put it in the scope and the price from the start: **threat modelling** of the AI components, **AI red teaming** (deliberately trying to attack the system) before release, and **security review** of generated code. In the SOW, state which AI tools may touch the client's code and data, who is responsible for securing them, and what happens if an incident occurs. Each relevant attack then goes into the [risk register](risk-assessment.md) like any other risk, with an owner and a [response](risk-response.md).

## Key takeaways

- The model **will** be fooled sometimes. Good design limits what a fooled model can do.
- In AI-first delivery, the team's **own AI tools** are part of the attack surface, not only the delivered product.
- The three attacks to remember: **poisoning** (bad data in), **theft** (the model out), **input manipulation** (bad instructions in at run time).
- Security for AI is **scope and price**, not an afterthought: plan it into the fixed price.

## Further reading

- **NIST, ["Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations" (NIST AI 100-2 E2025)](https://csrc.nist.gov/pubs/ai/100/2/e2025/final)**: the standard vocabulary of poisoning, evasion, privacy and abuse attacks.
- **OWASP GenAI Security Project, ["Top 10 for LLM Applications 2026"](https://genai.owasp.org/)** and the **Top 10 for Agentic Applications** (December 2025).
- **MITRE, [ATLAS](https://atlas.mitre.org/)**: a knowledge base of real-world attack techniques and case studies against AI systems, structured like MITRE ATT&CK.
- **Souly et al., ["Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples"](https://arxiv.org/abs/2510.07192)** (2025).
- **Carlini et al., ["Stealing Part of a Production Language Model"](https://arxiv.org/abs/2403.06634)** (ICML 2024).
- **Liu et al., ["Your AI, My Shell: Demystifying Prompt Injection Attacks on Agentic AI Coding Editors"](https://arxiv.org/abs/2509.22040)** (2025).
