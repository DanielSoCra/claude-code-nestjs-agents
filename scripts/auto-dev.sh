#!/bin/bash
# Continuous Claude - Recursive Fix Loop for Autonomous Development
# This script implements the "Continuous Claude" pattern for autonomous software engineering

set -e

# Configuration
MAX_RETRIES=5
COUNT=0
TASK="$1"
SHARED_NOTES="SHARED_TASK_NOTES.md"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if task is provided
if [ -z "$TASK" ]; then
  echo -e "${RED}❌ Error: No task provided${NC}"
  echo "Usage: ./auto-dev.sh \"Your task description\""
  echo "Example: ./auto-dev.sh \"Build a user authentication module with JWT support\""
  exit 1
fi

# Check if claude is installed
if ! command -v claude &> /dev/null; then
  echo -e "${RED}❌ Error: Claude Code is not installed${NC}"
  echo "Install with: npm install -g @anthropic-ai/claude-code"
  exit 1
fi

# Initialize shared task notes
echo "# Shared Task Notes" > "$SHARED_NOTES"
echo "" >> "$SHARED_NOTES"
echo "**Task**: $TASK" >> "$SHARED_NOTES"
echo "**Started**: $(date)" >> "$SHARED_NOTES"
echo "" >> "$SHARED_NOTES"
echo "## Progress" >> "$SHARED_NOTES"
echo "" >> "$SHARED_NOTES"

echo -e "${BLUE}🤖 Starting Continuous Claude...${NC}"
echo -e "${BLUE}📋 Task: $TASK${NC}"
echo ""

# Initial task assignment
echo -e "${BLUE}🎯 Assigning task to Architect Agent...${NC}"
claude -p "Read CLAUDE.md for project rules. Then, plan and implement the following task:

$TASK

After planning, delegate implementation to the Developer Agent using /developer.
Update $SHARED_NOTES with your plan and progress." --dangerously-skip-permissions

# Recursive fix loop
while [ $COUNT -lt $MAX_RETRIES ]; do
  echo ""
  echo -e "${BLUE}🧪 Running validation checks (Attempt $((COUNT+1))/$MAX_RETRIES)...${NC}"
  
  # Run build
  echo -e "${BLUE}🔨 Building...${NC}"
  npm run build > build_output.txt 2>&1
  BUILD_EXIT_CODE=$?
  
  # Run linting
  echo -e "${BLUE}🔍 Linting...${NC}"
  npm run lint > lint_output.txt 2>&1
  LINT_EXIT_CODE=$?
  
  # Run tests
  echo -e "${BLUE}🧪 Testing...${NC}"
  npm test > test_output.txt 2>&1
  TEST_EXIT_CODE=$?
  
  # Check if all passed
  if [ $BUILD_EXIT_CODE -eq 0 ] && [ $LINT_EXIT_CODE -eq 0 ] && [ $TEST_EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed!${NC}"
    echo ""
    echo -e "${BLUE}📝 Finalizing task notes...${NC}"
    
    # Ask Claude to summarize
    claude -p "All tests and checks have passed! Summarize what was accomplished in $SHARED_NOTES and mark the task as complete." --dangerously-skip-permissions
    
    echo ""
    echo -e "${GREEN}🎉 Task completed successfully!${NC}"
    echo -e "${GREEN}📄 See $SHARED_NOTES for details${NC}"
    exit 0
  fi
  
  # Determine what failed
  FAILURES=""
  if [ $BUILD_EXIT_CODE -ne 0 ]; then
    FAILURES="${FAILURES}Build "
  fi
  if [ $LINT_EXIT_CODE -ne 0 ]; then
    FAILURES="${FAILURES}Lint "
  fi
  if [ $TEST_EXIT_CODE -ne 0 ]; then
    FAILURES="${FAILURES}Tests "
  fi
  
  echo -e "${RED}❌ Checks failed: $FAILURES${NC}"
  echo -e "${YELLOW}🔧 Asking Claude to fix (Attempt $((COUNT+1))/$MAX_RETRIES)...${NC}"
  
  # Prepare error context
  ERROR_CONTEXT="The following checks failed: $FAILURES

Read $SHARED_NOTES for context on what has been done so far.

## Build Output
$(cat build_output.txt)

## Lint Output
$(cat lint_output.txt)

## Test Output
$(cat test_output.txt)

## Instructions
1. Analyze the errors carefully
2. Fix the code in src/ to resolve the issues
3. DO NOT modify test files (*.spec.ts, test/*) - tests define the requirements
4. Update $SHARED_NOTES with:
   - What errors you found
   - What you fixed
   - What remains to be done
5. Run the fixes

Use /developer to switch to Developer Agent persona for implementation fixes."
  
  # Invoke Claude with error context
  claude -p "$ERROR_CONTEXT" --dangerously-skip-permissions
  
  let COUNT=COUNT+1
  
  # Small delay to avoid overwhelming the system
  sleep 2
done

# Max retries reached
echo ""
echo -e "${RED}⚠️  Maximum retries ($MAX_RETRIES) reached.${NC}"
echo -e "${YELLOW}📄 Check $SHARED_NOTES for the agent's progress.${NC}"
echo -e "${YELLOW}💡 You may need to:${NC}"
echo -e "${YELLOW}   1. Review the errors manually${NC}"
echo -e "${YELLOW}   2. Provide more specific instructions${NC}"
echo -e "${YELLOW}   3. Fix blocking issues manually${NC}"
echo -e "${YELLOW}   4. Re-run with: ./auto-dev.sh \"Continue from where you left off\"${NC}"

exit 1
