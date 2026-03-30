// 🚨 INTENTIONALLY VULNERABLE CODE — For RepoMedic Demo Only 🚨
// This file contains security anti-patterns for the agent to diagnose.
// DO NOT use this code in production!

const express = require("express");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// 🔴 CRITICAL: Hardcoded database credentials
const db = mysql.createConnection({
  host: "prod-db.company.com",
  user: "admin",
  password: "SuperSecret123!",
  database: "users_prod",
});

// 🔴 CRITICAL: Hardcoded API key
const STRIPE_API_KEY = "sk_live_4eC39HqLyjWDarjtT1zdp7dc";
const JWT_SECRET = "my-super-secret-jwt-key-12345";

// 🔴 CRITICAL: SQL Injection vulnerability
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  // Direct string concatenation in SQL query!
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  db.query(query, (err, results) => {
    if (err) {
      // 🟠 HIGH: Exposing internal error details to client
      res.status(500).json({ error: err.message, stack: err.stack });
      return;
    }
    if (results.length > 0) {
      // 🟠 HIGH: JWT with no expiration
      const token = jwt.sign({ userId: results[0].id, role: results[0].role }, JWT_SECRET);
      res.json({ token });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });
});

// 🔴 CRITICAL: Command injection
app.get("/api/files", (req, res) => {
  const { path } = req.query;
  // Direct user input in shell command!
  const exec = require("child_process").exec;
  exec(`ls -la ${path}`, (err, stdout) => {
    if (err) {
      res.status(500).json({ error: "Failed to list files" });
      return;
    }
    res.json({ files: stdout });
  });
});

// 🟠 HIGH: No authentication or authorization check
app.delete("/api/users/:id", (req, res) => {
  const query = `DELETE FROM users WHERE id = ${req.params.id}`;
  db.query(query, (err) => {
    if (err) {
      res.status(500).send("Error");
      return;
    }
    res.json({ message: "User deleted" });
  });
});

// 🟠 HIGH: Sensitive data in logs
app.post("/api/payment", (req, res) => {
  const { cardNumber, cvv, expiry, amount } = req.body;
  console.log(`Processing payment: Card ${cardNumber}, CVV ${cvv}, Amount ${amount}`);

  // 🟡 MEDIUM: No input validation
  fetch(`https://api.stripe.com/v1/charges`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${STRIPE_API_KEY}`,
    },
    body: JSON.stringify({ amount, currency: "usd" }),
  })
    .then((r) => r.json())
    .then((data) => res.json(data))
    .catch((e) => res.status(500).json({ error: e })); // 🟠 HIGH: Raw error object sent to client
});

// 🟡 MEDIUM: CORS wildcard
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

// 🟡 MEDIUM: No rate limiting on auth endpoint
// 🟡 MEDIUM: No CSRF protection
// 🟡 MEDIUM: No security headers (CSP, HSTS, etc.)

app.listen(3000, () => console.log("Server running on port 3000"));
