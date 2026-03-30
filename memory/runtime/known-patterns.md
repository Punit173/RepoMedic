# Known Patterns

> Patterns RepoMedic has learned from previous diagnosis sessions. This growing knowledge base helps detect issues faster in future scans.

## Anti-Patterns Catalog

### Pattern: SQL String Concatenation
- **First Seen:** 2026-03-29 (sick-codebase-demo)
- **Language:** JavaScript/Node.js
- **Detection Heuristic:** Template literals or string concatenation containing SQL keywords (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) combined with variable interpolation
- **Fix Template:** Replace with parameterized queries using `?` placeholders
- **Frequency:** Found in 100% of codebases diagnosed so far

### Pattern: Hardcoded Credential Smell
- **First Seen:** 2026-03-29 (sick-codebase-demo)
- **Language:** All
- **Detection Heuristic:** Variable assignments matching patterns: `password = "..."`, `apiKey = "..."`, `secret = "..."`, strings containing `sk-`, `ghp_`, `AKIA`
- **Fix Template:** Move to `.env` with `process.env.VAR_NAME` pattern
- **Frequency:** Found in 100% of codebases diagnosed so far

### Pattern: God Function
- **First Seen:** 2026-03-29 (sick-codebase-demo)
- **Language:** All
- **Detection Heuristic:** Function body exceeding 50 lines with multiple distinct responsibilities (look for unrelated variable groups, multiple API calls, mixed concerns)
- **Fix Template:** Extract into focused functions using Single Responsibility Principle
- **Frequency:** Found in 100% of codebases diagnosed so far

### Pattern: Error Swallowing
- **First Seen:** 2026-03-29 (sick-codebase-demo)
- **Language:** JavaScript/TypeScript
- **Detection Heuristic:** `catch` blocks that are empty or contain only `console.log` without re-throwing or proper error handling
- **Fix Template:** Add structured error logging, consider retry logic, propagate errors to callers
- **Frequency:** Found in 100% of codebases diagnosed so far

---

*Knowledge base maintained by RepoMedic v1.0.0 🩺*
*Patterns grow with each diagnosis session*
