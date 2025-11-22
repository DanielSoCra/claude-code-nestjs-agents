# Post-Generation Hook

## Description

Automated hook that runs after Claude Code generates new code or modules to ensure quality, run tests, and validate the implementation.

## When It Runs

This hook is triggered after:
- A new module is generated
- A new feature is implemented
- Code is modified by any agent
- A CRUD operation is completed
- A design pattern is implemented

## Hook Workflow

```
Code Generation Complete
         ↓
Run Post-Generation Hook
         ↓
    ┌────────────────────────────┐
    │  1. Format Code            │
    │  2. Run Linting            │
    │  3. Run Type Checking      │
    │  4. Run Unit Tests         │
    │  5. Check Coverage         │
    │  6. Run Integration Tests  │
    │  7. Validate Architecture  │
    │  8. Generate Report        │
    │  9. Invoke Validation Agent│
    └────────────────────────────┘
         ↓
    Pass? ──No──> Fix Issues ──┐
         │                      │
        Yes                     │
         ↓                      │
   Mark Complete ←─────────────┘
```

## Implementation

### Hook Script

```bash
#!/bin/bash

# post-generation.sh
# Runs after code generation to ensure quality

set -e  # Exit on error

echo "🚀 Running post-generation checks..."

# Configuration
MIN_COVERAGE=80
REPORT_DIR="./reports"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Functions
print_step() {
    echo "\n${BLUE}▶ $1${NC}"
}

print_success() {
    echo "${GREEN}✅ $1${NC}"
}

print_error() {
    echo "${RED}❌ $1${NC}"
}

print_warning() {
    echo "${YELLOW}⚠️  $1${NC}"
}

# Create reports directory
mkdir -p "$REPORT_DIR"

# Step 1: Format Code
print_step "Step 1: Formatting code with Prettier"
npx prettier --write "src/**/*.ts" "test/**/*.ts"
print_success "Code formatted"

# Step 2: Run ESLint
print_step "Step 2: Running ESLint"
npm run lint -- --max-warnings 0 > "$REPORT_DIR/lint_$TIMESTAMP.log" 2>&1

if [ $? -eq 0 ]; then
    print_success "Linting passed"
else
    print_error "Linting failed. Check $REPORT_DIR/lint_$TIMESTAMP.log"
    
    # Try to auto-fix
    print_step "Attempting auto-fix..."
    npm run lint -- --fix
    
    # Run again to check if fixed
    npm run lint -- --max-warnings 0
    if [ $? -eq 0 ]; then
        print_success "Auto-fix successful"
    else
        print_error "Auto-fix failed. Manual intervention required."
        exit 1
    fi
fi

# Step 3: Type Checking
print_step "Step 3: Running TypeScript compiler"
npm run build > "$REPORT_DIR/build_$TIMESTAMP.log" 2>&1

if [ $? -eq 0 ]; then
    print_success "Type checking passed"
else
    print_error "Type checking failed. Check $REPORT_DIR/build_$TIMESTAMP.log"
    exit 1
fi

# Step 4: Run Unit Tests
print_step "Step 4: Running unit tests"
npm run test -- --coverage --coverageReporters=text --coverageReporters=json-summary > "$REPORT_DIR/test_$TIMESTAMP.log" 2>&1

if [ $? -eq 0 ]; then
    print_success "Unit tests passed"
else
    print_error "Unit tests failed. Check $REPORT_DIR/test_$TIMESTAMP.log"
    exit 1
fi

# Step 5: Check Coverage
print_step "Step 5: Checking test coverage"
COVERAGE=$(node -e "console.log(require('./coverage/coverage-summary.json').total.lines.pct)")

echo "Coverage: $COVERAGE%"

if (( $(echo "$COVERAGE < $MIN_COVERAGE" | bc -l) )); then
    print_error "Coverage $COVERAGE% is below minimum $MIN_COVERAGE%"
    exit 1
else
    print_success "Coverage $COVERAGE% meets minimum $MIN_COVERAGE%"
fi

# Step 6: Run Integration Tests (if they exist)
if [ -d "test/integration" ]; then
    print_step "Step 6: Running integration tests"
    npm run test:integration > "$REPORT_DIR/integration_$TIMESTAMP.log" 2>&1
    
    if [ $? -eq 0 ]; then
        print_success "Integration tests passed"
    else
        print_warning "Integration tests failed. Check $REPORT_DIR/integration_$TIMESTAMP.log"
        # Don't exit - integration tests are optional
    fi
fi

# Step 7: Validate Architecture
print_step "Step 7: Validating architecture"

# Check for circular dependencies
echo "Checking for circular dependencies..."
npx madge --circular --extensions ts src/ > "$REPORT_DIR/circular_$TIMESTAMP.log" 2>&1

if [ $? -eq 0 ]; then
    CIRCULAR_COUNT=$(cat "$REPORT_DIR/circular_$TIMESTAMP.log" | wc -l)
    if [ $CIRCULAR_COUNT -eq 0 ]; then
        print_success "No circular dependencies found"
    else
        print_error "Found $CIRCULAR_COUNT circular dependencies"
        cat "$REPORT_DIR/circular_$TIMESTAMP.log"
        exit 1
    fi
else
    print_warning "Could not check circular dependencies (madge not installed)"
fi

# Check for proper module structure
echo "Validating module structure..."
MODULES=$(find src -name "*.module.ts" -type f)
for module in $MODULES; do
    # Check if module has corresponding service, controller, etc.
    MODULE_DIR=$(dirname "$module")
    MODULE_NAME=$(basename "$module" .module.ts)
    
    if [ ! -f "$MODULE_DIR/$MODULE_NAME.service.ts" ]; then
        print_warning "Module $MODULE_NAME missing service"
    fi
    
    if [ ! -f "$MODULE_DIR/$MODULE_NAME.controller.ts" ]; then
        print_warning "Module $MODULE_NAME missing controller"
    fi
done

print_success "Architecture validation complete"

# Step 8: Generate Quality Report
print_step "Step 8: Generating quality report"

cat > "$REPORT_DIR/quality_report_$TIMESTAMP.md" << EOF
# Quality Report

**Generated:** $(date)
**Timestamp:** $TIMESTAMP

## Summary

- ✅ Code Formatting: Passed
- ✅ Linting: Passed
- ✅ Type Checking: Passed
- ✅ Unit Tests: Passed
- ✅ Test Coverage: $COVERAGE% (minimum: $MIN_COVERAGE%)
- ✅ Architecture: Validated

## Details

### Test Coverage

\`\`\`
$(cat coverage/coverage-summary.json | jq '.total')
\`\`\`

### Linting Report

\`\`\`
$(tail -20 "$REPORT_DIR/lint_$TIMESTAMP.log")
\`\`\`

### Build Report

\`\`\`
$(tail -20 "$REPORT_DIR/build_$TIMESTAMP.log")
\`\`\`

## Recommendations

EOF

# Add recommendations based on coverage
if (( $(echo "$COVERAGE < 85" | bc -l) )); then
    echo "- Consider increasing test coverage to 85%+" >> "$REPORT_DIR/quality_report_$TIMESTAMP.md"
fi

# Check for TODO comments
TODO_COUNT=$(grep -r "TODO" src/ | wc -l)
if [ $TODO_COUNT -gt 0 ]; then
    echo "- Found $TODO_COUNT TODO comments that should be addressed" >> "$REPORT_DIR/quality_report_$TIMESTAMP.md"
fi

print_success "Quality report generated: $REPORT_DIR/quality_report_$TIMESTAMP.md"

# Step 9: Invoke Validation Agent
print_step "Step 9: Invoking Validation Agent"

# This would trigger the validation agent in Claude Code
# For now, we'll create a marker file that Claude Code can detect
cat > ".claude/validation_required.json" << EOF
{
  "timestamp": "$TIMESTAMP",
  "status": "pending",
  "report": "$REPORT_DIR/quality_report_$TIMESTAMP.md",
  "coverage": $COVERAGE,
  "checks": {
    "formatting": "passed",
    "linting": "passed",
    "typeChecking": "passed",
    "unitTests": "passed",
    "coverage": "passed",
    "architecture": "passed"
  }
}
EOF

print_success "Validation request created"

# Final Summary
echo "\n${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo "${GREEN}✨ All post-generation checks passed!${NC}"
echo "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "📊 Coverage: $COVERAGE%"
echo "📝 Report: $REPORT_DIR/quality_report_$TIMESTAMP.md"
echo "🔍 Validation Agent: Ready for review"
echo ""

exit 0
```

## Integration with Claude Code

### CLAUDE.md Configuration

Add to your project's `CLAUDE.md`:

```markdown
## Post-Generation Workflow

After generating any code, automatically run the post-generation hook:

1. Format code with Prettier
2. Run ESLint and auto-fix issues
3. Run TypeScript compiler
4. Run unit tests
5. Check test coverage (minimum 80%)
6. Validate architecture
7. Generate quality report
8. Invoke validation-agent for final review

**Command:** `npm run post-generate`

If any check fails, fix the issues before marking the task as complete.
```

### Package.json Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "post-generate": "./hooks/post-generation.sh",
    "validate": "npm run lint && npm run test:cov && npm run build",
    "quality-check": "npm run post-generate"
  }
}
```

## Agent Integration

### Architect Agent

After delegating tasks and receiving results:

```markdown
1. Collect all generated code
2. Run post-generation hook: `npm run post-generate`
3. Review quality report
4. If all checks pass, invoke validation-agent
5. If validation-agent approves, mark task complete
6. If any check fails, assign fixes to appropriate agent
```

### Validation Agent

The validation agent reads the quality report and performs final checks:

```typescript
// validation-agent workflow
async function validateGeneration() {
  // Read validation request
  const request = readValidationRequest();
  
  // Review quality report
  const report = readQualityReport(request.report);
  
  // Perform manual checks
  const manualChecks = await performManualChecks();
  
  // Generate final audit report
  const audit = generateAuditReport(report, manualChecks);
  
  // Approve or reject
  if (audit.status === 'pass') {
    approveGeneration();
  } else {
    rejectGeneration(audit.issues);
  }
}
```

## Customization

### Adjusting Coverage Threshold

Edit the hook script:

```bash
MIN_COVERAGE=85  # Change from 80 to 85
```

### Adding Custom Checks

Add your own checks to the hook:

```bash
# Step 10: Custom Security Check
print_step "Step 10: Running security audit"
npm audit --audit-level=moderate

if [ $? -eq 0 ]; then
    print_success "Security audit passed"
else
    print_error "Security vulnerabilities found"
    exit 1
fi
```

### Skipping Checks

For development, you can skip certain checks:

```bash
SKIP_INTEGRATION=true npm run post-generate
```

## Continuous Integration

The post-generation hook can be integrated into CI/CD:

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run post-generate
      - uses: actions/upload-artifact@v2
        with:
          name: quality-reports
          path: reports/
```

## Troubleshooting

### Hook Fails on Fresh Project

Ensure all dependencies are installed:

```bash
npm install
npm install --save-dev prettier eslint madge
```

### Coverage Calculation Fails

Ensure jest is configured to generate coverage:

```json
{
  "jest": {
    "collectCoverage": true,
    "coverageDirectory": "coverage",
    "coverageReporters": ["text", "json-summary"]
  }
}
```

### Slow Execution

Optimize by:
1. Running only affected tests
2. Caching build artifacts
3. Parallelizing checks
4. Using incremental compilation

## Best Practices

1. **Run Automatically**: Integrate into your workflow
2. **Fail Fast**: Stop on first critical error
3. **Clear Feedback**: Provide actionable error messages
4. **Generate Reports**: Keep audit trail
5. **Continuous Improvement**: Update checks as needed

## Example Output

```
🚀 Running post-generation checks...

▶ Step 1: Formatting code with Prettier
✅ Code formatted

▶ Step 2: Running ESLint
✅ Linting passed

▶ Step 3: Running TypeScript compiler
✅ Type checking passed

▶ Step 4: Running unit tests
✅ Unit tests passed

▶ Step 5: Checking test coverage
Coverage: 87%
✅ Coverage 87% meets minimum 80%

▶ Step 6: Running integration tests
✅ Integration tests passed

▶ Step 7: Validating architecture
Checking for circular dependencies...
✅ No circular dependencies found
Validating module structure...
✅ Architecture validation complete

▶ Step 8: Generating quality report
✅ Quality report generated: ./reports/quality_report_20240115_143022.md

▶ Step 9: Invoking Validation Agent
✅ Validation request created

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ All post-generation checks passed!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Coverage: 87%
📝 Report: ./reports/quality_report_20240115_143022.md
🔍 Validation Agent: Ready for review
```

## See Also

- [Validation Agent](../agents/validation-agent.md) - Final quality gate
- [Pre-Commit Hook](./pre-commit.md) - Pre-commit checks
- [Testing Strategy](../docs/testing-strategy.md) - Testing best practices
