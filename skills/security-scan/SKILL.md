---
name: security-scan
description: "Scans code for security vulnerabilities — injection flaws, authentication weaknesses, data exposure, hardcoded secrets, and OWASP Top 10 compliance."
license: MIT
allowed-tools: Bash Read Write
metadata:
  author: repo-medic
  version: "1.0.0"
  category: security
  risk_tier: high
---

# Security Scan

## Purpose
This skill acts as a security-focused examination, scanning the codebase for vulnerabilities that could be exploited by malicious actors. It maps findings to industry standards (OWASP Top 10, CWE) and provides remediation guidance.

## When to Use
- User asks about "security," "vulnerabilities," "CVE," or "OWASP"
- As part of a full codebase health check
- Before deploying to production
- After adding new authentication, authorization, or data handling features
- When reviewing code that handles user input, API calls, or sensitive data

## Instructions

### Step 1: Identify Attack Surface
1. Map all entry points: HTTP endpoints, CLI inputs, WebSocket handlers, file uploads
2. Identify data flows: where user input enters, transforms, and exits the system
3. Catalog authentication and authorization mechanisms
4. Note all external service integrations (APIs, databases, message queues)

### Step 2: Scan for Vulnerability Categories

**🔴 CRITICAL — Hardcoded Secrets:**
- API keys, tokens, passwords in source code
- Private keys or certificates committed to repo
- Database connection strings with credentials
- .env files committed to version control
- Pattern: look for strings matching `sk-`, `ghp_`, `AKIA`, `password=`, `secret=`, `token=`, `apikey=`

**🔴 CRITICAL — Injection Flaws (OWASP A03):**
- SQL injection: string concatenation in queries
- NoSQL injection: unvalidated object queries
- Command injection: `exec()`, `eval()`, `system()` with user input
- XSS: unescaped user input in HTML/templates
- Template injection: user input in template engines
- Path traversal: user input in file paths without sanitization

**🟠 HIGH — Broken Authentication (OWASP A07):**
- Weak password policies
- Missing rate limiting on login endpoints
- Session tokens in URLs
- Missing CSRF protection
- JWT without expiration or with weak signing keys
- Hardcoded admin credentials

**🟠 HIGH — Sensitive Data Exposure (OWASP A02):**
- PII logged to console or files
- Sensitive data in error messages
- Missing encryption for data at rest
- HTTP instead of HTTPS for API calls
- Verbose error messages exposing internals

**🟡 MEDIUM — Broken Access Control (OWASP A01):**
- Missing authorization checks on endpoints
- Insecure direct object references (IDOR)
- Missing role-based access control
- CORS misconfiguration (wildcard origins)

**🟡 MEDIUM — Security Misconfiguration (OWASP A05):**
- Debug mode enabled in production configs
- Default credentials in configuration files
- Unnecessary features or services enabled
- Missing security headers (CSP, HSTS, X-Frame-Options)

### Step 3: Generate Security Report
```
🛡️ SECURITY SCAN RESULTS
├── Attack Surface: XX entry points
├── 🔴 Critical Vulnerabilities: X
├── 🟠 High Vulnerabilities: X
├── 🟡 Medium Vulnerabilities: X
├── 🟢 Low Vulnerabilities: X
├── OWASP Coverage: X/10 categories checked
└── Security Score: XX/100
```

### Step 4: Detail Each Vulnerability
For each finding:
```
### [RM-SEC-XXX] Vulnerability Title
**Severity:** 🔴 CRITICAL
**OWASP:** A03:2021 — Injection
**CWE:** CWE-89 (SQL Injection)
**File:** src/api/users.js:34
**CVSS Estimate:** 9.8

**Vulnerability:**
[What the vulnerability is and how it could be exploited]

**Proof of Concept:**
[Code showing the vulnerable pattern]

**Remediation:**
[Specific fix with corrected code]

**References:**
- [OWASP link]
- [CWE link]
```

### Step 5: Security Posture Assessment
Provide an overall security posture rating:
- **Immune System Strength:** assessment of existing security patterns
- **Exposure Risk:** likelihood of exploitation given the vulnerability profile
- **Recommended Vaccinations:** security tooling and practices to adopt (Snyk, Dependabot, CSP headers, etc.)

## Important Safety Rule
If live secrets (API keys, passwords, tokens) are found:
1. Flag as 🔴 CRITICAL immediately
2. Reference by file path and line number ONLY
3. NEVER include the actual secret value in any output
4. Recommend immediate rotation of the compromised credential
5. Suggest `.gitignore` and `.env` patterns to prevent recurrence
