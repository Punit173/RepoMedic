---
name: tech-debt-audit
description: "Quantifies and prioritizes technical debt — identifies TODO/FIXME debt markers, architectural shortcuts, missing tests, and calculates the cost of delay."
license: MIT
allowed-tools: Bash Read Write
metadata:
  author: repo-medic
  version: "1.0.0"
  category: code-quality
  risk_tier: low
---

# Technical Debt Audit

## Purpose
This skill performs a comprehensive audit of technical debt in a codebase. It doesn't just find debt — it quantifies it, estimates the cost of carrying it, and produces a prioritized paydown plan based on business impact and risk.

## When to Use
- User asks about "technical debt," "TODO," "FIXME," "cleanup," or "refactoring priorities"
- Before sprint planning to identify high-value refactoring targets
- When evaluating whether to refactor or rewrite a module
- As part of a full codebase health check

## Instructions

### Step 1: Catalog Explicit Debt
Search for explicit debt markers in the codebase:
- `TODO`, `FIXME`, `HACK`, `WORKAROUND`, `XXX`, `TEMP`, `DEPRECATED`
- Comments containing phrases like "this is a hack," "fix later," "temporary," "needs refactoring"
- Disabled tests (`.skip`, `@Ignore`, `xit`, commented-out test blocks)
- Commented-out code blocks (dead code waiting for deletion)

### Step 2: Identify Implicit Debt
Detect debt that developers didn't explicitly mark:

**Test Debt:**
- Files/modules with no corresponding test files
- Test coverage gaps (if coverage reports available)
- Tests that only test happy paths (no error cases)
- Brittle tests (mocking everything, testing implementation details)

**Documentation Debt:**
- Public APIs without JSDoc/docstrings
- Missing README or outdated README
- Stale comments that no longer match the code
- Missing CHANGELOG or contribution guidelines

**Architecture Debt:**
- Circular dependencies between modules
- God files (> 500 lines of complex logic)
- Inconsistent patterns across similar modules
- Business logic in presentation layers
- Hard-coded configuration values

**Dependency Debt:**
- Major version gaps in dependencies
- Deprecated packages still in use
- Multiple packages solving the same problem
- Missing lockfile

### Step 3: Quantify the Debt
For each debt item, estimate:
- **Fix Effort:** time to resolve (hours/days)
- **Carry Cost:** ongoing cost of keeping the debt (risk, velocity drag)
- **Interest Rate:** how the debt compounds over time
- **Business Impact:** who is affected and how

### Step 4: Generate Debt Ledger
```
📋 TECHNICAL DEBT LEDGER
├── Total Debt Items: XX
├── Explicit (TODO/FIXME): XX
├── Implicit (Detected): XX
├── Estimated Total Fix Effort: XX hours
├── High-Interest Debt Items: XX
├── Debt-to-Code Ratio: X.X%
└── Debt Grade: B+ (Manageable)
```

Debt Grades:
- **A (Pristine):** < 1% debt ratio, no high-interest items
- **B (Healthy):** 1-3% debt ratio, few high-interest items
- **C (Manageable):** 3-7% debt ratio, some high-interest items
- **D (Concerning):** 7-15% debt ratio, many high-interest items
- **F (Critical):** > 15% debt ratio or critical unfixed issues

### Step 5: Produce Paydown Plan
Create a prioritized debt paydown plan:

**Priority 1: High-Interest Debt** (fix immediately)
- Items actively causing bugs, security risks, or blocking development

**Priority 2: Compounding Debt** (fix this quarter)
- Items that will become significantly harder to fix over time

**Priority 3: Drag Debt** (schedule opportunistically)
- Items slowing developers down but not actively harmful

**Priority 4: Cosmetic Debt** (fix when touching the file)
- Items that are messy but functional

## Output Format
Structure as a Financial Report metaphor:
1. **Balance Sheet** — total debt overview
2. **Line Items** — detailed debt entries with estimates
3. **Interest Analysis** — which debts are compounding fastest
4. **Paydown Schedule** — prioritized remediation plan
5. **Budget Recommendation** — suggested % of sprint time for debt reduction
