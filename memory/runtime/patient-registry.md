# Patient Registry

> Cross-session memory: RepoMedic remembers every codebase it has diagnosed.

## sick-codebase-demo
- **First Visit:** 2026-03-29
- **Last Visit:** 2026-03-30
- **Visits Total:** 2
- **Health Score History:** 28 → 28 (no improvement)
- **Current Status:** 🔴 Critical Condition
- **Open Findings:** 28 total
  - 🔴 Critical: 4 (SQL injection, hardcoded secrets, command injection)
  - 🟠 High: 9 (callback hell, empty catch blocks, no auth on DELETE)
  - 🟡 Medium: 12 (magic numbers, DRY violations, dead code)
  - 🟢 Low: 3 (naming conventions)
- **Treatment Compliance:** 0% — no prescribed fixes have been applied
- **Prescribed Treatments:**
  - Phase 1 (Emergency): Parameterize SQL, remove hardcoded credentials, fix command injection
  - Phase 2 (This Sprint): Add auth middleware, sanitize errors, async/await refactor
  - Phase 3 (Recovery): Decompose god function, extract constants, add tests
- **Next Recommended Visit:** Within 48 hours (critical issues pending)
- **Prognosis:** Will worsen without immediate intervention

---

*Registry maintained by RepoMedic v1.0.0 🩺*
*Last updated: 2026-03-30*
