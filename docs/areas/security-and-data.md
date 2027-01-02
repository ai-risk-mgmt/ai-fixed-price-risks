# Security and data in AI

<p class="lead"><strong>In AI-first delivery, the client's code and data pass through more hands than ever: the team's machines, AI agents, AI providers' clouds and third-party tools.</strong> This lesson is about protecting those assets and the client's rights in them. How attackers manipulate AI models themselves is covered in <a href="attacks-on-ai-models.md">Attacks on AI models</a>.</p>

## Where client assets travel { #data-flow }

<div class="amap">
  <div class="amap-stage assume"><span class="amap-no">1</span><b>Client repository and data</b><small>code, test data, documents, credentials</small><a class="amap-tag" href="#risk-1">Leak</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage issue"><span class="amap-no">2</span><b>Developer machine and agent</b><small>the agent runs commands with the developer's rights</small><a class="amap-tag" href="#risk-2">Hijack</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage blue"><span class="amap-no">3</span><b>AI provider and plug-ins</b><small>prompts, code and files leave the company</small><a class="amap-tag" href="#risk-1">Retention</a></div>
  <div class="amap-arrow">→</div>
  <div class="amap-stage risk"><span class="amap-no">4</span><b>Generated code back in the repo</b><small>delivered to the client as its property</small><a class="amap-tag" href="#risk-3">Ownership</a></div>
</div>

Each step is a place where something can go wrong. The three main risks below follow this path.

## Start with the client's policies { #client-policies }

Before the first prompt, find out what the client allows. Many clients already have an AI usage policy; if they do not, agree the rules in writing. Questions to settle at kick-off:

| Ask the client | Why it matters |
| --- | --- |
| **Which AI tools and plans are approved?** | A tool the client has not approved can breach the contract, even if it is safe |
| **Which data may be sent to AI tools?** | Source code may be allowed while personal data, secrets or production data are not |
| **Where may data be processed and stored?** | Data residency rules and privacy law, such as the GDPR in the EU, may restrict which providers and regions you can use |
| **What retention and training terms are required?** | Many clients require that their data is **never used for training** and kept as briefly as possible |
| **Who owns AI-assisted code, and must AI use be disclosed?** | Ownership and disclosure should be written into the contract, not assumed |
| **What security rules apply to development environments?** | Device management, network access, approved plug-ins, audit logs |

!!! example "In AI-first fixed-price projects"
    The answers shape the price. If the client forbids a tool the estimate relies on, the AI productivity assumption fails (risk [R11](risk-assessment.md#r11)). Enterprise licences, sandboxed environments and scanning tools also cost money and set-up time. **Ask before you price**, and list the agreed AI rules as assumptions in the SOW.

## Three risks and their safeguards { #three-risks }

Each risk has safeguards of three kinds: **technical** (built into tools and environments), **process** (how the team works) and **contractual** (what is agreed on paper). A risk is well covered only when all three are in place.

### Risk 1: Client data or code leaks through AI tools { #risk-1 }

<div class="attack-head assume" markdown>
<p class="in-short"><b>The risk:</b> confidential code, personal data or credentials end up where they should not be: in a personal AI account, in a provider's logs or training data, or in a public commit created by an agent.</p>
<div class="stat"><span class="num">2×</span><span class="txt">higher rate of leaked secrets in public commits co-written by an AI coding agent than the GitHub baseline, 3.2% vs 1.5% <em>(GitGuardian, State of Secrets Sprawl 2026)</em></span></div>
</div>

**How it happens:** a developer pastes client code into a personal chatbot account (so-called **shadow AI**); an agent reads a configuration file with production passwords and copies them into code; a tool keeps prompts for 30 days on servers outside the agreed region; real customer data is used as test data in prompts.

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">Technical</span>

- Only **enterprise plans** with no training on client data; **zero data retention** where the client requires it
- **Single sign-on** for AI tools; personal accounts blocked on project devices
- **Secret scanning** before every commit; secrets in a vault, never in files the agent reads
- **Exclude sensitive files** from the agent's context
- **Masked or synthetic data** for testing
</div>

<div class="card assume" markdown>
<span class="kicker">Process</span>

- **Data classification**: a one-page list of what may and may not go into AI tools
- **Onboarding training** on the client's AI rules for everyone on the project
- A clear way to **report a leak** quickly, without blame
</div>

<div class="card risk" markdown>
<span class="kicker">Contract</span>

- **Data processing agreement** covering AI providers as sub-processors
- **No-training and retention** terms with the AI provider, matching what was promised to the client
- Agreed **notification time** if a leak happens
</div>

</div>

### Risk 2: The team's coding agent is hijacked { #risk-2 }

<div class="attack-head issue" markdown>
<p class="in-short"><b>The risk:</b> an agent that reads malicious content, or runs a malicious plug-in, executes the attacker's commands on a developer's machine with that developer's access to the client's systems.</p>
<div class="stat"><span class="num">37</span><span class="txt">security vulnerabilities leading to code execution, data exfiltration or sandbox bypass, found in an audit of more than 15 AI coding tools <em>(Mindgard, March 2026)</em></span></div>
</div>

**How it happens:** the mechanism is [prompt injection](attacks-on-ai-models.md#input-manipulation). In the development environment, typical entry points are a cloned repository with hidden instructions, a poisoned rules file or agent skill, and **MCP servers**: plug-ins that connect agents to tools and data, which often run with the developer's full rights and outside the agent's sandbox.

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">Technical</span>

- Run agents in a **sandbox or container**, not directly on the developer's system
- **No production credentials** in the agent's reach; short-lived, narrowly scoped tokens
- **Restrict network access** to an allowlist of hosts
- **Human approval** for commands, installs and pushes
- Approved **MCP servers only**, pinned versions; keep AI tools **patched**
</div>

<div class="card assume" markdown>
<span class="kicker">Process</span>

- Treat rules files, skills and MCP configuration **as code**: reviewed before use, changes tracked
- An **inventory** of the agents and plug-ins in use on the project
- **Separate environments**: agents never work directly against production
</div>

<div class="card risk" markdown>
<span class="kicker">Contract</span>

- Client's **security requirements for development environments** written into the SOW
- Who is responsible for **securing agent environments** and for incident response
- The vendor's obligation to **notify** the client of a security incident
</div>

</div>

### Risk 3: Disputes over licensing and code ownership { #risk-3 }

<div class="attack-head risk" markdown>
<p class="in-short"><b>The risk:</b> the client cannot fully own or protect code that AI generated, or the code contains fragments under an open-source licence whose conditions were not met.</p>
<div class="stat"><span class="num">2026</span><span class="txt">the US Supreme Court declined to hear <em>Thaler v. Perlmutter</em>, leaving in place the rule that copyright requires <b>human authorship</b></span></div>
</div>

**Why it matters:** many contracts promise the client full ownership of the delivered code. But purely AI-generated material may not be protected by copyright at all, so there may be less to transfer than the contract suggests. Courts have not yet applied this rule specifically to code, so uncertainty remains. Separately, an assistant can reproduce code close to existing open-source code; if that code is under a **copyleft** licence such as the GPL, the client may have to release its own code or stop using it. This is risk [R13](risk-assessment.md#r13) in the risk matrix.

<div class="cards three" markdown>

<div class="card blue" markdown>
<span class="kicker">Technical</span>

- Turn on **filters that block suggestions matching public code**, where the tool offers them
- **Licence scanning** (software composition analysis) in the build pipeline
- **Record AI involvement** in commits, so provenance can be shown later
</div>

<div class="card assume" markdown>
<span class="kicker">Process</span>

- **Meaningful human design, review and editing** of generated code, not rubber-stamping
- Clear rules for **open-source use**, with an approved licence list
- Keep a **log of AI tools and models** used on the project
</div>

<div class="card risk" markdown>
<span class="kicker">Contract</span>

- An **IP clause that covers AI-assisted work** honestly, without promising more than the law allows
- **Disclose AI use** to the client if required
- Prefer AI tools whose providers offer **IP indemnity**: a promise to defend you if their output infringes third-party rights
</div>

</div>

!!! warning "This is not legal advice"
    Copyright and licensing rules for AI-generated code are still developing and differ between countries. Involve the legal team when writing IP clauses.

!!! success "Key takeaways"
    - Agree the client's **AI rules before you price**: approved tools, allowed data, regions, retention, ownership.
    - Protect each risk three ways: **technical, process and contract** safeguards.
    - **Data leaks** come more often from everyday habits (personal accounts, secrets in files) than from sophisticated attacks.
    - A coding agent runs with the developer's access: **sandbox it** and keep production credentials out of reach.
    - Purely AI-generated code may not be copyrightable: **human authorship, licence scanning and honest IP clauses** protect the client.

## Further reading

- **GitGuardian, [State of Secrets Sprawl 2026](https://www.gitguardian.com/state-of-secrets-sprawl-report-2026)**: leaked credentials on GitHub, including AI-assisted commits and MCP configuration files.
- **Netskope, Cloud and Threat Report 2026**: shadow AI and sensitive data sent to AI applications.
- **Cloud Security Alliance, ["Sandboxing Agentic AI: Least-Privilege Patterns for MCP and Coding Agents"](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/05/CSA_research_note_agentic_ai_sandbox_least_privilege_mcp_20260530-csa-styled.pdf)** (2026).
- **NVIDIA, ["Practical Security Guidance for Sandboxing Agentic Workflows and Managing Execution Risk"](https://developer.nvidia.com/blog/practical-security-guidance-for-sandboxing-agentic-workflows-and-managing-execution-risk)**.
- **US Copyright Office, [Copyright and Artificial Intelligence, Part 2: Copyrightability](https://www.copyright.gov/ai/)** (January 2025).
- **OWASP, [Top 10 for LLM Applications 2026](https://genai.owasp.org/)**: *Sensitive Information Disclosure* and *Supply Chain*.
