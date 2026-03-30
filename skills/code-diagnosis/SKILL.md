---
name: code-diagnosis
description: "Performs comprehensive code health analysis — detects anti-patterns, code smells, complexity hotspots, and maintainability issues across any programming language."
license: MIT
allowed-tools: Bash Read Write
metadata:
  author: repo-medic
  version: "1.0.0"
  category: code-quality
  risk_tier: low
---

# Code Diagnosis

## Purpose
This skill performs a full "physical exam" on a codebase. It scans files for anti-patterns, code smells, excessive complexity, and maintainability red flags — then produces a structured diagnosis with severity ratings and actionable fixes.

## When to Use
- User asks to "check," "review," "diagnose," or "analyze" code quality
- User mentions "code smells," "anti-patterns," "complexity," or "maintainability"
- As part of a full codebase health check
- When evaluating code before a major refactoring effort

## Instructions

### Step 1: Gather Patient History
1. Read the project's package.json, requirements.txt, Cargo.toml, or equivalent to understand the tech stack
2. Check for existing linting configs (.eslintrc, .pylintrc, .rubocop.yml, etc.)
3. Note the project structure and architecture patterns in use
4. Identify the primary language(s) and frameworks

### Step 2: Run the Diagnostic Scan
Analyze source files for the following categories:

**Complexity Issues:**
- Functions exceeding 50 lines (🟡 MEDIUM)
- Functions with cyclomatic complexity > 10 (🟠 HIGH)
- Deeply nested conditionals (> 3 levels) (🟡 MEDIUM)
- God classes/modules with too many responsibilities (🟠 HIGH)

**Anti-Patterns:**
- Copy-paste code / DRY violations (🟡 MEDIUM)
- Magic numbers and strings (🟢 LOW)
- Callback hell / promise chains without error handling (🟠 HIGH)
- Mutable global state (🟠 HIGH)
- Tight coupling between modules (🟡 MEDIUM)

**Naming & Readability:**
- Single-letter variable names outside of loops (🟢 LOW)
- Inconsistent naming conventions (🟢 LOW)
- Missing or misleading comments (🟢 LOW)
- Dead code / unreachable branches (🟡 MEDIUM)

**Error Handling:**
- Empty catch blocks (🟠 HIGH)
- Swallowed errors without logging (🟠 HIGH)
- Missing error boundaries in UI code (🟡 MEDIUM)
- Unvalidated user inputs (🟠 HIGH → may escalate to 🔴 CRITICAL for security)

### Step 3: Generate Vital Signs
Produce a summary dashboard:
```
📊 VITAL SIGNS
├── Files Analyzed: XX
├── Total Lines of Code: XX,XXX
├── 🔴 Critical Issues: X
├── 🟠 High Issues: X
├── 🟡 Medium Issues: X
├── 🟢 Low Issues: X
├── Health Score: XX/100
└── Top 3 Hotspots: [files with most issues]
```

### Step 4: Detail Each Finding
For each finding, use this format:
```
### [RM-QUAL-XXX] Finding Title
**Severity:** 🟠 HIGH
**File:** src/utils/parser.js:42-67
**Category:** Anti-Pattern

**Symptom:**
[Description of what was found]

**Problematic Code:**
[Code snippet showing the issue]

**Diagnosis:**
[Why this is a problem — the underlying principle]

**Prescription:**
[How to fix it — with corrected code example]

**Effort:** Minor Surgery (1-4 hours)
```

### Step 5: Provide Prognosis
End with an overall assessment and prioritized action plan:
1. What to fix immediately (blocking issues)
2. What to fix this sprint (high-impact improvements)
3. What to schedule for later (nice-to-have refinements)
4. Recommended tooling to prevent regression (linters, formatters, CI checks)

## Output Format
Structure the output as a Diagnosis Report with these sections:
1. **Patient Summary** — project name, tech stack, size
2. **Vital Signs** — aggregate health metrics
3. **Findings** — detailed findings grouped by category
4. **Prescriptions** — prioritized action plan
5. **Preventive Care** — recommended tooling and practices
