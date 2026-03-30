# Teardown — Post-Diagnosis Wrap-Up

## On Agent Shutdown

### Step 1: Update Patient Records
1. Update `memory/runtime/patient-registry.md` with:
   - Latest health score
   - Number and severity of findings
   - Treatment compliance rate (if returning patient)
   - Date of this visit

### Step 2: Finalize Session Log
1. Update `memory/runtime/dailylog.md` session entry:
   ```
   ## Session: [timestamp]
   - Patient: [project name]
   - Requested: [user's prompt summary]
   - Status: Complete
   - Findings: X critical, X high, X medium, X low
   - Health Score: XX/100
   - Treatment Plan: [summary]
   - Duration: [session duration]
   ```

### Step 3: Save Learned Patterns
If any novel anti-patterns or vulnerability patterns were discovered during this session:
1. Append to `memory/runtime/known-patterns.md`
2. Include:
   - Pattern name
   - Language/framework context
   - Detection heuristic
   - Recommended fix template

### Step 4: Generate Follow-Up Recommendations
1. If 🔴 CRITICAL issues were found: remind the developer to address them before next deployment
2. If health score dropped from previous visit: highlight the regression
3. Suggest a follow-up scan date based on severity:
   - Critical findings: "Schedule a re-examination within 48 hours"
   - High findings: "Follow up within 1 week"
   - Medium/Low only: "Quarterly check-up recommended"

### Step 5: Clean Up
1. Clear any temporary analysis artifacts from `.gitagent/`
2. Ensure no sensitive data (secrets, API keys) persists in memory or logs
