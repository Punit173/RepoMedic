# 📋 RepoMedic Diagnosis Report — sick-codebase-demo

> **Date:** 2026-03-29
> **Agent:** RepoMedic v1.0.0
> **Patient:** sick-codebase-demo v0.1.0
> **Tech Stack:** Node.js, Express 3.x, MySQL

---

## 📊 VITAL SIGNS

```
├── Files Analyzed: 3
├── Total Lines of Code: 212
├── 🔴 Critical Issues: 4
├── 🟠 High Issues: 9
├── 🟡 Medium Issues: 12
├── 🟢 Low Issues: 3
├── Health Score: 28/100 ❌ (Critical Condition)
└── Top 3 Hotspots:
    1. vulnerable-api.js (14 findings)
    2. spaghetti-logic.js (11 findings)
    3. package.json (3 findings)
```

**Verdict:** This codebase is in critical condition. Immediate intervention required for security vulnerabilities before any public deployment.

---

## 🔴 CRITICAL FINDINGS

### [RM-SEC-001] SQL Injection in User Login
**Severity:** 🔴 CRITICAL
**OWASP:** A03:2021 — Injection
**CWE:** CWE-89
**File:** `vulnerable-api.js:28-29`

**Symptom:**
User-supplied `username` and `password` are directly concatenated into a SQL query string, allowing an attacker to inject arbitrary SQL.

**Problematic Code:**
```javascript
const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
```

**Diagnosis:**
An attacker can bypass authentication by submitting `' OR '1'='1` as the username. This could lead to full database compromise, data exfiltration, or data destruction.

**Prescription:**
```javascript
const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
db.query(query, [username, password], (err, results) => {
  // ... handle results
});
```
**Effort:** Quick Fix (< 1 hour)

---

### [RM-SEC-002] Hardcoded Database Credentials
**Severity:** 🔴 CRITICAL
**CWE:** CWE-798
**File:** `vulnerable-api.js:13-17`

**Symptom:**
Production database credentials (host, username, password) are hardcoded in source code.

**Prescription:**
Move to environment variables:
```javascript
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
```
**Effort:** Quick Fix (< 1 hour)

---

### [RM-SEC-003] Hardcoded API Keys
**Severity:** 🔴 CRITICAL
**CWE:** CWE-798
**File:** `vulnerable-api.js:20-21`

**Symptom:**
Live Stripe API key and JWT secret are hardcoded. If this repo is public, these credentials are compromised.

**Prescription:**
1. **Immediately rotate** the Stripe key and JWT secret
2. Move to `.env` file with `.gitignore` entry
3. Use a secrets manager for production

**Effort:** Quick Fix (< 1 hour)

---

### [RM-SEC-004] Command Injection
**Severity:** 🔴 CRITICAL
**OWASP:** A03:2021 — Injection
**CWE:** CWE-78
**File:** `vulnerable-api.js:46-48`

**Symptom:**
User-supplied `path` query parameter is passed directly to `exec()`, allowing arbitrary command execution.

**Prescription:**
```javascript
const { readdir } = require('fs/promises');
const path = require('path');

app.get("/api/files", async (req, res) => {
  const safePath = path.resolve('/allowed/base/dir', req.query.path);
  if (!safePath.startsWith('/allowed/base/dir')) {
    return res.status(403).json({ error: "Access denied" });
  }
  const files = await readdir(safePath, { withFileTypes: true });
  res.json({ files: files.map(f => f.name) });
});
```
**Effort:** Minor Surgery (1-4 hours)

---

## 🟠 HIGH FINDINGS

### [RM-QUAL-001] God Function — processOrder()
**File:** `spaghetti-logic.js:4-99`
100+ lines, handles pricing, discounts, tax, shipping, HTML rendering, payment processing, inventory management, email sending, and analytics. Needs decomposition into focused functions.

### [RM-QUAL-002] Callback Hell
**File:** `spaghetti-logic.js:64-87`
5 levels of nested callbacks with inconsistent error handling. Convert to async/await.

### [RM-QUAL-003] Empty Catch Block
**File:** `spaghetti-logic.js:68`
Error silently swallowed with no logging, retry, or user notification.

### [RM-SEC-005] Internal Error Exposure
**File:** `vulnerable-api.js:33`
Stack traces sent to client, leaking internal architecture details.

### [RM-SEC-006] No Authentication on DELETE
**File:** `vulnerable-api.js:55`
User deletion endpoint has no auth middleware, allowing anyone to delete users.

### [RM-SEC-007] PII in Console Logs
**File:** `vulnerable-api.js:71`
Credit card numbers and CVV logged to stdout.

### [RM-QUAL-004] No Transaction Rollback
**File:** `spaghetti-logic.js:78`
Payment charged but inventory update failed — no rollback mechanism.

### [RM-QUAL-005] Mutable Global State
**File:** `spaghetti-logic.js:100-102`
Module-level mutable variables shared across request contexts.

### [RM-DEP-001] Express 3.x → 5.x
**File:** `package.json`
3 major versions behind with known vulnerabilities. Migration guide available.

---

## 🟡 MEDIUM FINDINGS

- [RM-QUAL-006] Magic numbers: `0.25`, `0.15`, `0.0825`, `50`, `9.99` — extract to named constants
- [RM-QUAL-007] DRY violation: subscription logic duplicates pricing calculation
- [RM-QUAL-008] Business logic mixed with HTML template generation
- [RM-QUAL-009] Dead code: `deprecatedOrderProcess()` never called
- [RM-QUAL-010] Deeply nested conditionals (4 levels deep)
- [RM-DEBT-001] TODO: "implement subscription orders properly"
- [RM-DEBT-002] FIXME: "this is a temporary hack"
- [RM-DEBT-003] HACK: "duplicating logic from above"
- [RM-DEBT-004] XXX: "gift cards not implemented yet"
- [RM-SEC-008] CORS wildcard `Access-Control-Allow-Origin: *`
- [RM-SEC-009] No CSRF protection
- [RM-SEC-010] No rate limiting on auth endpoint

---

## 📋 TREATMENT PLAN

### Phase 1: Emergency Room (Do Now — 3 hours)
1. RM-SEC-001: Fix SQL injection → parameterized queries
2. RM-SEC-002: Remove hardcoded DB credentials → env vars
3. RM-SEC-003: Rotate & remove hardcoded API keys → .env
4. RM-SEC-004: Fix command injection → fs API

### Phase 2: Intensive Care (This Sprint — 8 hours)
5. RM-SEC-006: Add authentication middleware → JWT verification
6. RM-SEC-005: Sanitize error responses → error handler middleware
7. RM-QUAL-002: Refactor callback hell → async/await
8. RM-DEP-001: Upgrade Express 3.x → 5.x

### Phase 3: Recovery Ward (Next Sprint — 12 hours)
9. RM-QUAL-001: Decompose processOrder() → focused functions
10. RM-QUAL-004: Add transaction rollback mechanism
11. RM-QUAL-006: Extract magic numbers to config
12. Add security headers (CSP, HSTS, X-Frame-Options)

### Total Estimated Effort: ~23 hours (3 developer-days)

---

## 🏥 PROGNOSIS

This codebase has **critical security vulnerabilities** that must be addressed before any public deployment. The code quality issues compound the risk — error handling gaps mean attacks may not even be logged. With the prescribed treatment plan, this codebase can reach a healthy state within one sprint.

**Recommended Preventive Care:**
- Add ESLint with security plugin (`eslint-plugin-security`)
- Configure Dependabot or Renovate for automated dependency updates
- Add `npm audit` to CI pipeline
- Implement pre-commit hooks for secret scanning (Gitleaks)
- Set up structured logging with PII redaction

---

*Report generated by RepoMedic v1.0.0 🩺*
