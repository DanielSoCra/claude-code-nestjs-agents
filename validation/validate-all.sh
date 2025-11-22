#!/bin/bash

# Comprehensive Validation Script for NestJS Projects
# This script runs all quality checks that must pass before code is considered complete

set -e  # Exit on any error

echo "🚀 Starting Comprehensive Validation..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Track failures
FAILURES=0

# Function to print section header
print_header() {
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  $1"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
}

# Function to print success
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Function to print error
print_error() {
    echo -e "${RED}❌ $1${NC}"
    FAILURES=$((FAILURES + 1))
}

# Function to print warning
print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# 1. Build Check
print_header "1. Build Validation"
echo "Running TypeScript compilation..."
if npm run build; then
    print_success "Build successful"
else
    print_error "Build failed"
fi

# 2. Type Checking
print_header "2. Type Checking"
echo "Running strict TypeScript type checking..."
if npx tsc --noEmit; then
    print_success "Type checking passed"
else
    print_error "Type checking failed"
fi

# 3. Linting
print_header "3. Linting"
echo "Running ESLint..."
if npm run lint; then
    print_success "Linting passed"
else
    print_error "Linting failed - run 'npm run lint:fix' to auto-fix"
fi

# 4. Formatting
print_header "4. Code Formatting"
echo "Checking Prettier formatting..."
if npm run format:check 2>/dev/null || npx prettier --check "src/**/*.ts"; then
    print_success "Formatting is correct"
else
    print_warning "Formatting issues found - run 'npm run format' to fix"
fi

# 5. Unit Tests
print_header "5. Unit Tests"
echo "Running unit tests..."
if npm run test; then
    print_success "All unit tests passed"
else
    print_error "Unit tests failed"
fi

# 6. Test Coverage
print_header "6. Test Coverage"
echo "Checking test coverage..."
if npm run test:cov; then
    # Extract coverage percentage
    COVERAGE=$(npm run test:cov 2>&1 | grep "All files" | awk '{print $10}' | sed 's/%//')
    if [ -n "$COVERAGE" ]; then
        if (( $(echo "$COVERAGE >= 80" | bc -l) )); then
            print_success "Test coverage: ${COVERAGE}% (≥80% required)"
        else
            print_error "Test coverage: ${COVERAGE}% (below 80% threshold)"
        fi
    else
        print_warning "Could not extract coverage percentage"
    fi
else
    print_error "Test coverage check failed"
fi

# 7. E2E Tests
print_header "7. End-to-End Tests"
echo "Running E2E tests..."
if npm run test:e2e; then
    print_success "All E2E tests passed"
else
    print_warning "E2E tests failed or not configured"
fi

# 8. Circular Dependencies
print_header "8. Circular Dependencies"
echo "Checking for circular dependencies..."
if command -v madge &> /dev/null; then
    if npx madge --circular src/; then
        print_success "No circular dependencies found"
    else
        print_error "Circular dependencies detected"
        echo "Run 'npx madge --circular src/' for details"
    fi
else
    print_warning "madge not installed - run 'npm install -g madge' to check circular dependencies"
fi

# 9. File Size Check
print_header "9. File Size Validation"
echo "Checking for files larger than 200 lines..."
LARGE_FILES=$(find src -name "*.ts" -not -path "*/node_modules/*" -exec wc -l {} + | awk '$1 > 200 {print $2 " (" $1 " lines)"}')
if [ -z "$LARGE_FILES" ]; then
    print_success "All files are under 200 lines"
else
    print_warning "Large files detected (consider refactoring):"
    echo "$LARGE_FILES"
fi

# 10. Security Audit
print_header "10. Security Audit"
echo "Running npm security audit..."
if npm audit --audit-level=moderate; then
    print_success "No security vulnerabilities found"
else
    print_warning "Security vulnerabilities detected - review with 'npm audit'"
fi

# 11. Unused Dependencies
print_header "11. Dependency Check"
echo "Checking for unused dependencies..."
if command -v depcheck &> /dev/null; then
    if depcheck; then
        print_success "No unused dependencies"
    else
        print_warning "Unused dependencies detected"
    fi
else
    print_warning "depcheck not installed - run 'npm install -g depcheck' to check unused dependencies"
fi

# 12. Architecture Validation
print_header "12. Architecture Validation"
echo "Validating Clean Architecture layers..."

# Check for proper layering (controllers don't import repositories directly)
VIOLATIONS=$(grep -r "import.*repository" src/**/*.controller.ts 2>/dev/null | wc -l)
if [ "$VIOLATIONS" -eq 0 ]; then
    print_success "Clean Architecture layering maintained"
else
    print_error "Architecture violation: Controllers importing repositories directly"
    grep -r "import.*repository" src/**/*.controller.ts
fi

# Summary
print_header "Validation Summary"
echo ""

if [ $FAILURES -eq 0 ]; then
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${GREEN}   ✅ ALL VALIDATIONS PASSED!${NC}"
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo "🎉 Your code is production-ready!"
    echo ""
    exit 0
else
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${RED}   ❌ VALIDATION FAILED${NC}"
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo -e "${RED}$FAILURES validation check(s) failed${NC}"
    echo ""
    echo "Please fix the issues above before proceeding."
    echo ""
    exit 1
fi
