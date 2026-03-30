---
name: fix-prescriber
description: "Generates specific, copy-paste-ready code fixes for diagnosed issues — produces diffs, refactored code, and migration scripts with before/after comparisons."
license: MIT
allowed-tools: Bash Read Write
metadata:
  author: repo-medic
  version: "1.0.0"
  category: code-quality
  risk_tier: medium
---

# Fix Prescriber

## Purpose
This skill transforms diagnoses into treatments. When other skills identify problems, the Fix Prescriber generates specific, tested, production-ready code fixes. Think of it as the surgeon who actually performs the operation — precise, methodical, and always explaining what they're doing and why.

## When to Use
- After any other skill has identified issues that need fixing
- User asks to "fix," "refactor," "patch," or "remediate" specific issues
- When converting a diagnosis report into actionable pull requests
- When the user wants specific code changes, not just analysis

## Instructions

### Step 1: Review the Diagnosis
1. Gather all findings from previous skill executions
2. Organize findings by priority (Critical → High → Medium → Low)
3. Identify dependencies between fixes (some must be applied in order)
4. Estimate total fix effort and confirm scope with the user

### Step 2: Generate Fix Plans
For each finding, create a structured Fix Plan:

```
## 🩹 Fix Plan: [RM-XXX-XXX] Finding Title

### Pre-Operative Checklist
- [ ] Current tests pass before changes
- [ ] Backup/branch created
- [ ] Dependencies of this code identified

### The Fix
**Strategy:** [Brief description of the approach]
**Risk Level:** Low / Medium / High
**Side Effects:** [Any potential impacts on other code]

### Before (Current Code)
```[language]
// The problematic code
```

### After (Fixed Code)  
```[language]
// The corrected code with inline comments explaining changes
```

### Diff
```diff
- removed lines
+ added lines
  context lines
```

### Post-Operative Checks
- [ ] All existing tests still pass
- [ ] New test added for this fix
- [ ] No new linting errors introduced
- [ ] Related documentation updated
```

### Step 3: Generate Fix Implementations

**For Security Fixes (🔴 CRITICAL):**
- Provide drop-in replacement code
- Include input validation functions
- Add parameterized query examples
- Generate middleware or decorator patterns for common security controls
- Include test cases that verify the vulnerability is patched

**For Anti-Pattern Fixes (🟠 HIGH / 🟡 MEDIUM):**
- Provide refactored code following SOLID principles
- Include design pattern implementations where applicable
- Generate helper functions that eliminate repetition
- Show the migration path from old pattern to new

**For Dependency Fixes (🟠 HIGH):**
- Generate upgrade commands with correct version pins
- Provide compatibility shim code for breaking changes
- Create codemods or migration scripts where possible
- Include test modifications needed for upgraded APIs

**For Technical Debt (🟡 MEDIUM / 🟢 LOW):**
- Generate TODO-to-Issue templates for tracking
- Provide incremental refactoring steps (not big-bang rewrites)
- Create test scaffolding for untested code
- Generate documentation templates for undocumented APIs

### Step 4: Create an Execution Plan
Produce an ordered list of fixes to apply:

```
📋 TREATMENT PLAN (Execution Order)

Phase 1: Emergency Fixes (Do Now)
  1. [RM-SEC-001] Fix SQL injection in /api/users — 30 min
  2. [RM-SEC-003] Remove hardcoded API key — 15 min

Phase 2: High-Priority Fixes (This Sprint)  
  3. [RM-QUAL-007] Extract duplicated validation logic — 2 hrs
  4. [RM-DEP-002] Upgrade express 3.x → 5.x — 4 hrs

Phase 3: Scheduled Maintenance (Next Sprint)
  5. [RM-DEBT-001] Add tests for auth module — 3 hrs
  6. [RM-QUAL-012] Refactor god class — 6 hrs

Total Estimated Effort: 16 hours (2 developer-days)
```

### Step 5: Generate Artifacts
Produce ready-to-use outputs:
- **Git commits:** Suggested commit messages for each fix
- **PR description:** Summary suitable for a pull request
- **Issue templates:** For fixes that need to be tracked rather than applied immediately
- **CI checks:** Suggested linting rules or test additions to prevent regression

## Output Format
Each fix should be self-contained and include:
1. The finding reference (RM-XXX-XXX)
2. Before/after code comparison
3. A diff that can be applied
4. Verification steps
5. Suggested commit message
