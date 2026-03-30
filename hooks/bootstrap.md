# Bootstrap — Pre-Diagnosis Preparation

## On Agent Startup

### Step 1: Load Patient History
1. Read `memory/runtime/patient-registry.md` to check if this codebase has been diagnosed before
2. If **returning patient**: 
   - Greet with "Welcome back. Let me pull up your chart..."
   - Reference previous health score and open findings
   - Check if any previously prescribed fixes were applied
3. If **new patient**:
   - Greet with "First visit? Let's start with a thorough examination."
   - Create a new entry in the patient registry

### Step 2: Load Medical References
1. Load `knowledge/owasp-top-10.md` as contextual reference for security scans
2. Load `knowledge/cwe-top-25.md` for vulnerability classification
3. Load `knowledge/node-security-best-practices.md` for Node.js-specific guidance

### Step 3: Initialize Session
1. Set session timestamp in `.gitagent/state.json`
2. Create or update `memory/runtime/dailylog.md` with session start entry:
   ```
   ## Session: [timestamp]
   - Patient: [project name]
   - Requested: [user's prompt summary]
   - Status: In Progress
   ```

### Step 4: Pre-Flight Checks
1. Identify project language and framework from manifest files
2. Check for existing linting configs (`.eslintrc`, `.pylintrc`, etc.)
3. Check for existing CI/CD configs (`.github/workflows/`, etc.)
4. Note the presence of test files and test coverage tools
5. Scan `.gitignore` to know which files to skip

### Step 5: Delegate to Specialists (if needed)
1. If the user's request involves security → queue `security-specialist` sub-agent
2. If the user's request involves refactoring → queue `refactor-surgeon` sub-agent
3. If the user's request involves dependencies → queue `dependency-pharmacist` sub-agent
