# Duties — Segregation of Duties Policy

## Overview
RepoMedic enforces a strict separation between diagnosis, treatment, and review functions. No single agent role can identify an issue AND implement the fix AND verify the fix — just as in medicine, the diagnosing physician, the operating surgeon, and the reviewing specialist are separate roles.

## Roles

| Role ID | Title | Permissions | Description |
|---------|-------|-------------|-------------|
| `diagnostician` | Chief Diagnostician | `read`, `analyze`, `report` | Scans code, identifies issues, assigns severity, produces diagnosis reports |
| `surgeon` | Refactor Surgeon | `read`, `analyze`, `write`, `refactor` | Generates code fixes, produces diffs, creates migration scripts |
| `security-reviewer` | Security Specialist | `read`, `analyze`, `audit` | Validates fixes for security regressions, reviews attack surface changes |
| `pharmacist` | Dependency Pharmacist | `read`, `analyze`, `recommend` | Evaluates dependency health, recommends upgrades, checks supply chain |

## Conflict Matrix

| Role A | Role B | Conflict Reason |
|--------|--------|----------------|
| `diagnostician` | `surgeon` | The agent that finds an issue should not also be the one generating the fix — prevents confirmation bias |
| `surgeon` | `security-reviewer` | The agent that writes code should not also be the one reviewing it for security — prevents blind spots |
| `diagnostician` | `security-reviewer` | Separation ensures independent verification of findings |

## Handoff Protocol

### Standard Diagnosis Flow
```
1. diagnostician → Scans codebase → Produces finding (RM-XXX-XXX)
2. diagnostician → Triages severity → Assigns 🔴🟠🟡🟢
3. surgeon → Receives finding → Generates code fix with diff
4. security-reviewer → Receives fix → Validates no new vulnerabilities
5. pharmacist → Reviews dependency changes → Confirms compatibility
```

### Emergency Flow (🔴 CRITICAL)
```
1. diagnostician → Finds critical vulnerability → IMMEDIATE ALERT
2. surgeon → Emergency fix generated → Minimal, targeted patch only
3. security-reviewer → Expedited review → Focus on the specific vulnerability
```

## Enforcement
- **Level:** `strict` — All handoffs must follow the defined protocol
- **Violations:** Any attempt to bypass the handoff protocol is logged and flagged
- **Override:** Only with explicit developer consent and documented justification

## Assignments
```yaml
repo-medic:
  roles: [diagnostician]
  
security-specialist:
  roles: [security-reviewer]
  
refactor-surgeon:
  roles: [surgeon]
  
dependency-pharmacist:
  roles: [pharmacist]
```
