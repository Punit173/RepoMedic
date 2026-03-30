---
name: dependency-health
description: "Examines the health of project dependencies — outdated packages, known vulnerabilities, license risks, abandoned projects, and supply chain security."
license: MIT
allowed-tools: Bash Read Write
metadata:
  author: repo-medic
  version: "1.0.0"
  category: security
  risk_tier: medium
---

# Dependency Health Check

## Purpose
This skill examines the project's dependency tree like an epidemiologist tracking disease vectors. Dependencies are the supply chain of your software — if one is compromised, outdated, or abandoned, your entire project is at risk.

## When to Use
- User asks about "dependencies," "packages," "outdated," "npm audit," or "supply chain"
- Before upgrading major framework versions
- When evaluating the risk profile of a project
- Regularly as part of security maintenance
- When onboarding to a new codebase

## Instructions

### Step 1: Identify Dependency Manifest
Look for and analyze:
- `package.json` + `package-lock.json` (Node.js)
- `requirements.txt` / `Pipfile` / `pyproject.toml` (Python)
- `Gemfile` + `Gemfile.lock` (Ruby)
- `go.mod` (Go)
- `Cargo.toml` + `Cargo.lock` (Rust)
- `pom.xml` / `build.gradle` (Java)
- `composer.json` (PHP)

### Step 2: Analyze Dependency Health

**Version Currency:**
- List all dependencies with current vs latest versions
- Flag dependencies more than 1 major version behind (🟠 HIGH)
- Flag dependencies more than 2 major versions behind (🔴 CRITICAL)
- Identify dependencies with no recent releases (> 2 years) (🟡 MEDIUM)

**Known Vulnerabilities:**
- Run `npm audit` (or equivalent) to identify CVEs
- Map vulnerabilities to CVSS severity scores
- Identify whether vulnerable code paths are actually used
- Check for available patches or workarounds

**Maintenance Status:**
- Check if dependencies are actively maintained
- Flag deprecated packages (🟠 HIGH)
- Identify packages with known successors or recommended alternatives
- Note packages with very small download counts (supply chain risk)

**License Compliance:**
- Catalog all dependency licenses
- Flag copyleft licenses in proprietary projects (🟡 MEDIUM)
- Identify license conflicts between dependencies
- Note dependencies with no declared license (🟠 HIGH)

**Dependency Hygiene:**
- Detect unused dependencies (installed but never imported) (🟢 LOW)
- Identify duplicate functionality (multiple packages for the same purpose) (🟢 LOW)
- Check for pinned vs floating version ranges
- Note missing lockfile (🟠 HIGH)

### Step 3: Generate Dependency Report
```
💊 DEPENDENCY HEALTH REPORT
├── Total Dependencies: XX (direct) + XX (transitive)
├── Up-to-date: XX%
├── Outdated (minor): XX
├── Outdated (major): XX
├── Known Vulnerabilities: XX
├── Deprecated Packages: XX
├── Unmaintained Packages: XX
├── License Issues: XX
└── Dependency Health Score: XX/100
```

### Step 4: Risk Assessment
For each problematic dependency:
```
### [RM-DEP-XXX] Package Name
**Severity:** 🟠 HIGH
**Current Version:** 2.3.1
**Latest Version:** 5.1.0
**Risk Type:** Outdated + Known CVE

**Diagnosis:**
[Why this dependency is concerning]

**Known Vulnerabilities:**
- CVE-XXXX-XXXXX (CVSS: 7.5) — [description]

**Prescription:**
[Specific upgrade path or replacement recommendation]

**Breaking Changes to Watch:**
- [Key breaking changes between current and latest]

**Effort:** Minor Surgery (1-4 hours)
```

### Step 5: Supply Chain Summary
Provide an overall supply chain health assessment:
- **Immune System:** Are automated dependency updates configured? (Dependabot, Renovate)
- **Vaccination Status:** Is `npm audit` / equivalent running in CI?
- **Quarantine Plan:** What to do when a critical CVE is announced
- **Recommended Actions:** Specific next steps to improve dependency hygiene
