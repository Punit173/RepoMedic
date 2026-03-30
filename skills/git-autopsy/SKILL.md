---
name: git-autopsy
description: "Traces the origin and evolution of code issues through git history — uses git blame, git log, and commit analysis to determine when vulnerabilities were introduced, how long they've existed, and whether code health is trending up or down."
license: MIT
allowed-tools: Bash Read
metadata:
  author: repo-medic
  version: "1.0.0"
  category: code-forensics
  risk_tier: low
---

# Git Autopsy — Code Forensics & History Analysis

## Purpose
This skill performs forensic analysis on a codebase's git history. While other skills diagnose the *current* state of the code, Git Autopsy traces the *origin story* of each issue — when it was introduced, how it evolved, and whether the codebase is getting healthier or sicker over time. Think of it as reviewing the patient's complete medical history before treatment.

## When to Use
- After other skills have identified findings — to trace their origins
- User asks "when was this bug introduced?" or "who introduced this vulnerability?"
- User wants to understand code health trends over time
- When evaluating whether a codebase is improving or deteriorating
- Before major refactoring to understand historical context

## Instructions

### Step 1: Identify the Crime Scene
For each finding from other skills (RM-SEC-XXX, RM-QUAL-XXX, etc.):
1. Note the file path and line numbers of the finding
2. Use `git blame` to identify the commit that last touched those lines
3. Use `git log --follow` to trace the file's complete history
4. Identify the original commit that introduced the problematic pattern

### Step 2: Build the Timeline
For each traced finding, construct a timeline:
```
🧬 PATIENT HISTORY — [RM-XXX-XXX] Finding Title
├── First Introduced: [date] (commit [hash])
├── Introduced In: [branch name or PR]
├── Age of Issue: [X days/months/years]
├── Author Context: [feature work / bug fix / refactor]
├── Times File Modified Since: [count]
├── Issue Acknowledged: [Yes/No — any TODO/FIXME near it?]
└── Spreading: [Yes/No — has the pattern been copied elsewhere?]
```

### Step 3: Analyze Health Trends
Examine the repository's overall health trajectory:

**Commit Velocity Analysis:**
- Average commits per week/month
- Ratio of feature commits vs fix/maintenance commits
- Frequency of "fix" or "hotfix" commits (symptom of poor health)

**Churn Hotspots:**
- Files with the highest change frequency (most churned)
- Correlation between high churn and high issue density
- Files that are frequently changed but rarely tested

**Debt Accumulation Rate:**
- When were TODO/FIXME markers added? Are they growing?
- Are old issues being fixed or are new ones accumulating faster?
- Compare issue count at different points in history

### Step 4: Generate Forensic Report
```
🧬 GIT AUTOPSY REPORT
├── Repository Age: [X years, X months]
├── Total Commits Analyzed: [count]
├── Contributors: [count]
├── Health Trend: 📈 Improving / 📉 Declining / ➡️ Stable
├── Oldest Unresolved Issue: [RM-XXX-XXX] — [age]
├── Most Infected File: [path] — [count] issues, [count] changes
├── Churn-to-Issue Ratio: [X.X] (lower is healthier)
└── Debt Growth Rate: [X issues/month]
```

### Step 5: Provide Historical Prognosis
Based on the trajectory analysis:
1. **If improving:** "This codebase is on the mend. The team has been addressing issues at a rate of X per sprint. At this pace, the current backlog will be cleared in approximately X weeks."
2. **If stable:** "Health has plateaued. New issues are being introduced at roughly the same rate they're being fixed. Consider dedicating 20% of sprint capacity to debt reduction."
3. **If declining:** "⚠️ This codebase is deteriorating. Issues are accumulating X% faster than they're being resolved. Without intervention, the health score will drop to X within Y months."

## Output Format
Structure as a Forensic Report:
1. **Case Summary** — repository age, size, contributor count
2. **Evidence Timeline** — when each finding was introduced
3. **Hotspot Map** — files with highest churn × issue density
4. **Health Trajectory** — trend analysis with projected future state
5. **Forensic Recommendations** — which historical patterns need breaking

## Important Notes
- Never attribute blame to individual developers — focus on patterns, not people
- Frame findings as systemic issues, not individual failures
- "This area of code has high churn" NOT "Developer X keeps introducing bugs"
- If the repository has fewer than 10 commits, skip trend analysis and note insufficient history
