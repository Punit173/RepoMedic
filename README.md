# 🩺 RepoMedic — AI Code Doctor

> *"Every codebase tells a story. Some need a check-up. Some need surgery. I'm here to help."*

**RepoMedic** is an AI-powered code health agent that diagnoses codebases like a doctor diagnoses patients. It scans for anti-patterns, security vulnerabilities, technical debt, and dependency risks — then prescribes specific, actionable fixes with severity-based triage.

Built for the [GitAgent Hackathon](https://gitagent.sh) using the [gitagent standard](https://github.com/open-gitagent/gitagent).

---

## 🏥 What Does RepoMedic Do?

| Skill | What It Does | Medical Metaphor |
|-------|-------------|-----------------|
| **Code Diagnosis** | Scans for anti-patterns, complexity, and code smells | Physical Exam |
| **Security Scan** | Finds vulnerabilities, injection flaws, hardcoded secrets | Immunology Panel |
| **Tech Debt Audit** | Quantifies TODO/FIXME debt, estimates fix costs | Financial Health Check |
| **Dependency Health** | Checks for outdated, vulnerable, or abandoned packages | Disease Vector Analysis |
| **Fix Prescriber** | Generates copy-paste-ready fixes with diffs | Treatment & Surgery |

## 🩻 Sample Diagnosis Output

```
📊 VITAL SIGNS
├── Files Analyzed: 47
├── Total Lines of Code: 12,340
├── 🔴 Critical Issues: 2
├── 🟠 High Issues: 8
├── 🟡 Medium Issues: 15
├── 🟢 Low Issues: 23
├── Health Score: 62/100
└── Top 3 Hotspots: [src/api/auth.js, src/utils/db.js, src/handlers/upload.js]

🛡️ SECURITY ALERT
[RM-SEC-001] SQL Injection in User Login — 🔴 CRITICAL
File: src/api/auth.js:34
→ Using string concatenation in SQL query
→ Fix: Use parameterized queries (code fix included)

💊 DEPENDENCY HEALTH
[RM-DEP-003] express@3.4.8 → 5.1.0 — 🟠 HIGH
→ 3 major versions behind, 2 known CVEs
→ Fix: Upgrade with migration guide included
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm
- An API key for OpenAI, Anthropic, or Google AI

### Option 1: Run with gitclaw (CLI)
```bash
# Install gitclaw
npm install -g gitclaw

# Set your API key
export OPENAI_API_KEY="sk-..."

# Point RepoMedic at any project
gitclaw --dir ./path/to/your/project "Give me a full health check of this codebase"

# Or clone this repo and run against itself
gitclaw --dir . "Diagnose this project's code quality"
```

### Option 2: Run with gitclaw (SDK)
```javascript
import { query } from "gitclaw";

for await (const msg of query({
  prompt: "Perform a security scan and dependency health check",
  dir: "./my-project",
  model: "openai:gpt-4o",
})) {
  if (msg.type === "delta") process.stdout.write(msg.content);
  if (msg.type === "assistant") console.log("\n\nDiagnosis complete.");
}
```

### Option 3: Deploy with clawless (Browser)
```bash
# Clone and run clawless
git clone https://github.com/open-gitagent/clawless.git
cd clawless
npm install
npm run dev

# Configure with your agent repo URL in the UI
```

## 📁 Project Structure

```
repo-medic/
├── agent.yaml                    # Agent manifest
├── SOUL.md                       # Identity & personality
├── RULES.md                      # Behavioral constraints
├── README.md                     # This file
├── skills/
│   ├── code-diagnosis/
│   │   └── SKILL.md              # Anti-pattern & complexity analysis
│   ├── security-scan/
│   │   └── SKILL.md              # OWASP-aligned vulnerability scanning
│   ├── tech-debt-audit/
│   │   └── SKILL.md              # Technical debt quantification
│   ├── dependency-health/
│   │   └── SKILL.md              # Package & supply chain analysis
│   └── fix-prescriber/
│       └── SKILL.md              # Code fix generation
├── tools/
│   ├── analyze-file.yaml         # File analysis tool schema
│   ├── scan-dependencies.yaml    # Dependency scanning tool schema
│   └── generate-report.yaml      # Report generation tool schema
├── examples/
│   ├── sample-diagnosis.md       # Example diagnosis report
│   └── sick-codebase/            # Intentionally bad code for demo
│       ├── vulnerable-api.js     # Security vulnerabilities
│       ├── spaghetti-logic.js    # Code smell examples
│       └── package.json          # Outdated dependencies
└── demo/
    └── run-demo.js               # Interactive demo script
```

## 🧪 Try the Demo

The `examples/sick-codebase/` directory contains intentionally problematic code for RepoMedic to diagnose:

```bash
# Run against the demo sick codebase
gitclaw --dir ./examples/sick-codebase "Run a full diagnosis on this patient"
```

**What RepoMedic will find:**
- 🔴 SQL injection in API endpoints
- 🔴 Hardcoded API keys
- 🟠 Deeply nested callback hell
- 🟠 Empty catch blocks swallowing errors
- 🟡 God function with 100+ lines
- 🟡 Magic numbers everywhere
- 🟢 Inconsistent naming conventions

## 🎯 Example Prompts

| Prompt | Skills Activated |
|--------|-----------------|
| *"Give me a full health check"* | All 5 skills |
| *"Are there any security vulnerabilities?"* | Security Scan |
| *"How bad is our technical debt?"* | Tech Debt Audit |
| *"Check if our dependencies are up to date"* | Dependency Health |
| *"Fix the top 5 most critical issues"* | Fix Prescriber |
| *"Review src/api/auth.js for problems"* | Code Diagnosis + Security Scan |
| *"What should I refactor first?"* | Tech Debt Audit + Code Diagnosis |

## 🏗️ Architecture

RepoMedic follows the **gitagent standard** — a framework-agnostic, git-native format for defining AI agents:

- **`agent.yaml`** — Declares the agent's identity, model preferences, skills, and tools
- **`SOUL.md`** — Defines the "code doctor" personality with medical metaphors and empathetic communication
- **`RULES.md`** — Hard constraints ensuring safe, ethical, and structured operation
- **Skills** — Five composable capability modules following the Agent Skills open standard
- **Tools** — MCP-compatible tool definitions for programmatic code analysis

The agent is powered by **gitclaw** (the runtime SDK) and can optionally be deployed serverlessly using **clawless** (browser-based WebContainer runtime).

## 🔒 Safety

- **Never outputs discovered secrets** — references by file:line only
- **Never auto-applies fixes** — always presents changes for developer approval
- **Respects .gitignore** — skips generated/vendored files
- **Evidence-based only** — every finding backed by specific code references
- **Read-only by default** — analysis tools don't modify files

## 📄 License

MIT — Use freely, diagnose responsibly. 🩺

---

*Built with ❤️ for the GitAgent Hackathon*
