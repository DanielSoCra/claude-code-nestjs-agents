# Pre-Commit Hook

## Description

Automated quality checks that run before every commit to ensure code quality and prevent common issues from being committed.

## Installation

### Automatic Installation

```bash
# Copy hook to .git/hooks
cp hooks/pre-commit .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

### Using Husky (Recommended)

```bash
# Install husky
npm install --save-dev husky

# Initialize husky
npx husky install

# Add pre-commit hook
npx husky add .git/hooks/pre-commit "npm run pre-commit"
```

## Hook Script

```bash
#!/bin/sh

echo "🔍 Running pre-commit checks..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_error() {
    echo "${RED}❌ $1${NC}"
}

print_success() {
    echo "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo "${YELLOW}⚠️  $1${NC}"
}

# Get list of staged files
STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(ts|js)$')

if [ -z "$STAGED_FILES" ]; then
    print_success "No TypeScript/JavaScript files to check"
    exit 0
fi

echo "Checking ${#STAGED_FILES[@]} files..."

# 1. Run ESLint
echo "\n📋 Running ESLint..."
npm run lint -- --max-warnings 0 $STAGED_FILES

if [ $? -ne 0 ]; then
    print_error "ESLint check failed. Please fix linting errors before committing."
    echo "Run 'npm run lint -- --fix' to auto-fix some issues."
    exit 1
fi
print_success "ESLint check passed"

# 2. Run Prettier
echo "\n✨ Checking code formatting with Prettier..."
npx prettier --check $STAGED_FILES

if [ $? -ne 0 ]; then
    print_error "Prettier check failed. Code is not properly formatted."
    echo "Run 'npx prettier --write $STAGED_FILES' to format the files."
    exit 1
fi
print_success "Prettier check passed"

# 3. Run TypeScript compiler
echo "\n🔧 Running TypeScript compiler..."
npm run build

if [ $? -ne 0 ]; then
    print_error "TypeScript compilation failed. Please fix type errors before committing."
    exit 1
fi
print_success "TypeScript compilation passed"

# 4. Run unit tests for changed files
echo "\n🧪 Running unit tests..."
npm run test -- --bail --findRelatedTests $STAGED_FILES

if [ $? -ne 0 ]; then
    print_error "Unit tests failed. Please fix failing tests before committing."
    exit 1
fi
print_success "Unit tests passed"

# 5. Check for console.log statements
echo "\n🔍 Checking for console.log statements..."
CONSOLE_LOGS=$(echo "$STAGED_FILES" | xargs grep -n "console\.log" || true)

if [ ! -z "$CONSOLE_LOGS" ]; then
    print_warning "Found console.log statements:"
    echo "$CONSOLE_LOGS"
    echo "\nPlease remove console.log statements before committing."
    echo "Use a proper logging service instead."
    
    # Ask user if they want to continue
    read -p "Do you want to commit anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# 6. Check for TODO/FIXME comments
echo "\n📝 Checking for TODO/FIXME comments..."
TODOS=$(echo "$STAGED_FILES" | xargs grep -n "TODO\|FIXME" || true)

if [ ! -z "$TODOS" ]; then
    print_warning "Found TODO/FIXME comments:"
    echo "$TODOS"
    echo "\nConsider addressing these before committing."
fi

# 7. Check for hardcoded secrets
echo "\n🔐 Checking for potential secrets..."
SECRETS=$(echo "$STAGED_FILES" | xargs grep -nE "(password|secret|api_key|apiKey|token).*=.*['\"]" || true)

if [ ! -z "$SECRETS" ]; then
    print_error "Found potential hardcoded secrets:"
    echo "$SECRETS"
    echo "\nNever commit secrets! Use environment variables instead."
    exit 1
fi

# 8. Check file size
echo "\n📦 Checking file sizes..."
LARGE_FILES=$(echo "$STAGED_FILES" | xargs ls -lh | awk '$5 ~ /M$/ && $5+0 > 1 {print $9, $5}')

if [ ! -z "$LARGE_FILES" ]; then
    print_warning "Found large files (>1MB):"
    echo "$LARGE_FILES"
    echo "\nConsider if these files should be committed."
fi

# 9. Check for debugger statements
echo "\n🐛 Checking for debugger statements..."
DEBUGGERS=$(echo "$STAGED_FILES" | xargs grep -n "debugger" || true)

if [ ! -z "$DEBUGGERS" ]; then
    print_error "Found debugger statements:"
    echo "$DEBUGGERS"
    echo "\nPlease remove debugger statements before committing."
    exit 1
fi

# 10. Validate commit message (if using commitlint)
if command -v commitlint &> /dev/null; then
    echo "\n📝 Validating commit message format..."
    # This will be run by commit-msg hook
    print_success "Commit message will be validated"
fi

echo "\n${GREEN}✨ All pre-commit checks passed!${NC}"
echo "Ready to commit.\n"

exit 0
```

## Package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "pre-commit": "npm run lint && npm run test && npm run build",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\"",
    "lint:fix": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
    "format:check": "prettier --check \"src/**/*.ts\" \"test/**/*.ts\"",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "build": "nest build"
  }
}
```

## Configuration

### ESLint Configuration

Create or update `.eslintrc.js`:

```javascript
module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint/eslint-plugin'],
  extends: [
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': ['error', { allow: ['warn', 'error'] }],
  },
};
```

### Prettier Configuration

Create `.prettierrc`:

```json
{
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "semi": true,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

## Bypassing the Hook

In rare cases where you need to bypass the pre-commit hook:

```bash
git commit --no-verify -m "Your commit message"
```

**⚠️ Warning:** Only use `--no-verify` in exceptional circumstances. The hooks are there to protect code quality.

## Troubleshooting

### Hook Not Running

```bash
# Check if hook is executable
ls -la .git/hooks/pre-commit

# Make it executable
chmod +x .git/hooks/pre-commit
```

### Hook Running Slowly

If the hook is taking too long:

1. Only run tests for changed files (already implemented)
2. Use `--bail` flag to stop on first test failure
3. Consider moving some checks to CI/CD pipeline
4. Use `lint-staged` for faster linting

### Using lint-staged (Recommended)

Install lint-staged for better performance:

```bash
npm install --save-dev lint-staged
```

Add to `package.json`:

```json
{
  "lint-staged": {
    "*.ts": [
      "eslint --fix",
      "prettier --write",
      "jest --bail --findRelatedTests"
    ]
  }
}
```

Update husky pre-commit hook:

```bash
npx husky add .git/hooks/pre-commit "npx lint-staged"
```

## Best Practices

1. **Keep It Fast**: Pre-commit hooks should run quickly (< 30 seconds)
2. **Auto-Fix When Possible**: Use `--fix` flags to automatically fix issues
3. **Fail Fast**: Stop on first error to save time
4. **Clear Messages**: Provide clear error messages and solutions
5. **Consistent**: Ensure all team members use the same hooks

## What Gets Checked

✅ **Code Quality**
- ESLint rules
- Prettier formatting
- TypeScript compilation

✅ **Testing**
- Unit tests for changed files
- Test coverage

✅ **Security**
- No hardcoded secrets
- No sensitive data

✅ **Code Hygiene**
- No console.log statements
- No debugger statements
- No large files
- TODO/FIXME warnings

## Integration with CI/CD

The pre-commit hook complements CI/CD pipelines:

- **Pre-commit**: Fast checks on changed files
- **CI/CD**: Comprehensive checks on entire codebase

Both should have similar checks to ensure consistency.

## Customization

You can customize the hook by:

1. Adding/removing checks
2. Adjusting severity (error vs warning)
3. Configuring auto-fix behavior
4. Setting custom thresholds

## Example Output

```
🔍 Running pre-commit checks...
Checking 5 files...

📋 Running ESLint...
✅ ESLint check passed

✨ Checking code formatting with Prettier...
✅ Prettier check passed

🔧 Running TypeScript compiler...
✅ TypeScript compilation passed

🧪 Running unit tests...
✅ Unit tests passed

🔍 Checking for console.log statements...
✅ No console.log statements found

📝 Checking for TODO/FIXME comments...
⚠️  Found TODO/FIXME comments:
src/users/users.service.ts:45: // TODO: Implement caching

🔐 Checking for potential secrets...
✅ No hardcoded secrets found

📦 Checking file sizes...
✅ All files are reasonable size

🐛 Checking for debugger statements...
✅ No debugger statements found

✨ All pre-commit checks passed!
Ready to commit.
```

## See Also

- [commit-msg Hook](./commit-msg.md) - Validate commit messages
- [pre-push Hook](./pre-push.md) - Run before pushing to remote
- [post-commit Hook](./post-commit.md) - Run after successful commit
