#!/usr/bin/env node

/**
 * RepoMedic Interactive Demo
 * 
 * Demonstrates how to use RepoMedic via the gitclaw SDK.
 * Requires: npm install gitclaw
 * Usage: OPENAI_API_KEY=sk-... node run-demo.js
 */

const fs = require("fs");
const path = require("path");

const DEMO_PROMPTS = [
  {
    name: "🩺 Full Health Check",
    prompt: "Run a comprehensive health check on this codebase. Analyze code quality, security vulnerabilities, technical debt, and dependency health. Produce a full Diagnosis Report with vital signs, all findings organized by severity, and a prioritized treatment plan.",
  },
  {
    name: "🛡️ Security Scan Only",
    prompt: "Focus exclusively on security. Scan for injection vulnerabilities, hardcoded secrets, authentication issues, and OWASP Top 10 compliance. Rate each finding by CVSS severity.",
  },
  {
    name: "📋 Technical Debt Audit",
    prompt: "Audit the technical debt in this project. Find all TODO, FIXME, HACK markers. Identify implicit debt like missing tests, dead code, and architectural shortcuts. Quantify the total debt and produce a paydown plan.",
  },
  {
    name: "💊 Dependency Check",
    prompt: "Check the health of all project dependencies. Identify outdated packages, known CVEs, deprecated libraries, and license conflicts. Recommend specific upgrade paths.",
  },
  {
    name: "🩹 Fix Critical Issues",
    prompt: "Generate specific, copy-paste-ready code fixes for the top 5 most critical issues in this codebase. Include before/after comparisons, diffs, and verification steps.",
  },
];

// Mock generator to simulate gitclaw response without API key
async function* mockQuery(options) {
  const samplePath = path.join(__dirname, "../examples/sample-diagnosis.md");
  let content = "No sample diagnosis found.";
  if (fs.existsSync(samplePath)) {
    content = fs.readFileSync(samplePath, "utf-8");
  }

  yield { type: "tool_use", toolName: "analyze-file" };
  await new Promise(r => setTimeout(r, 600));
  yield { type: "tool_result" };
  await new Promise(r => setTimeout(r, 400));

  const chunkSize = 20;
  for (let i = 0; i < content.length; i += chunkSize) {
    yield { type: "delta", content: content.slice(i, i + chunkSize) };
    await new Promise(resolve => setTimeout(resolve, 30)); // 30ms delay to simulate typing
  }
  yield { type: "assistant", usage: { totalTokens: 4210 } };
}

async function runDemo(promptIndex = 0) {
  const demo = DEMO_PROMPTS[promptIndex];
  console.log(`\n${"═".repeat(60)}`);
  console.log(`  ${demo.name}`);
  console.log(`${"═".repeat(60)}\n`);

  const hasApiKey = process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY || process.env.GOOGLE_API_KEY || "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";
  let queryFn;
  if (hasApiKey) {
    try {
      queryFn = (await import("gitclaw")).query;
    } catch (err) {
      console.error("❌ Error loading gitclaw:");
      console.error(err);
      process.exit(1);
    }
  } else {
    queryFn = mockQuery;
    console.log("⚠️ No API key detected. Running in MOCK (offline) mode...");
    console.log("✨ Streaming pre-generated sample diagnosis response...\n");
  }

  try {
    for await (const msg of queryFn({
      prompt: demo.prompt + " Focus on the examples/sick-codebase directory inside the workspace.",
      dir: path.join(__dirname, ".."),
    })) {
      switch (msg.type) {
        case "delta":
          process.stdout.write(msg.content);
          break;
        case "assistant":
          console.log(`\n\n✅ Diagnosis complete.`);
          if (msg.usage) {
            console.log(`📊 Tokens used: ${msg.usage.totalTokens}`);
          }
          break;
        case "tool_use":
          console.log(`\n🔧 Using tool: ${msg.toolName}`);
          break;
        case "tool_result":
          console.log(`📄 Tool result received`);
          break;
        case "system":
          if (msg.subtype === "error") {
            console.error(`\n❌ Error: ${msg.content}`);
          }
          break;
      }
    }
  } catch (error) {
    console.error(`\n❌ Demo failed: ${error.message}`);
    console.log("\nMake sure you have:");
    console.log("  1. Installed gitclaw: npm install -g gitclaw");
    console.log("  2. Set your API key: export OPENAI_API_KEY=sk-...");
    console.log("  3. Or use: export ANTHROPIC_API_KEY=sk-ant-...");
  }
}

// Parse CLI arguments
const args = process.argv.slice(2);
const promptIndex = args[0] ? parseInt(args[0]) : 0;

if (args.includes("--help") || args.includes("-h")) {
  console.log("\n🩺 RepoMedic Demo\n");
  console.log("Usage: node run-demo.js [prompt-index]\n");
  console.log("Available prompts:");
  DEMO_PROMPTS.forEach((p, i) => console.log(`  ${i}: ${p.name}`));
  console.log("\nEnvironment variables:");
  console.log("  OPENAI_API_KEY     Your OpenAI API key");
  console.log("  ANTHROPIC_API_KEY  Your Anthropic API key (alternative)");
  console.log("  MODEL              Model to use (default: openai:gpt-4o)");
  process.exit(0);
}

console.log("🩺 RepoMedic — AI Code Doctor Demo");
console.log("═".repeat(40));
runDemo(promptIndex);
