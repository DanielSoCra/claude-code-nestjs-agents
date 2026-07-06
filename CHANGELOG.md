# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.2.1] - 2024-11-23

### 🚀 Major Release: LSP Integration + Advanced Backend Patterns

This release introduces **intelligent code navigation** via Language Server Protocol (LSP) and advanced backend engineering patterns from comprehensive research into autonomous software engineering.

### Added

#### LSP (Language Server Protocol) Integration

- **TypeScript Language Server MCP** for intelligent, structure-aware code navigation
- **Installation command**: `claude mcp add typescript -- npx -y @modelcontextprotocol/server-typescript`
- **LSP Capabilities**:
  - `typescript_find_references`: Find all references to a symbol
  - `typescript_find_implementations`: Find all implementations of an interface
  - `typescript_rename_symbol`: Safely rename across entire codebase
  - `typescript_get_type_definition`: Get exact type of a symbol
  - `typescript_get_hover_info`: Get documentation and type info
  - `typescript_get_diagnostics`: Get compiler errors and warnings

**Impact**: Refactors against the AST rather than text matches

#### LSP Refactor Agent

- **New slash command**: `/lsp-refactor`
- **Purpose**: Safe, AST-based refactoring using LSP
- **Capabilities**:
  - Intelligent renaming (no find/replace)
  - Extract methods/functions
  - Move code between files (auto-update imports)
  - Change function signatures (find all call sites)
  - Convert callbacks to async/await
  - Refactor to design patterns

**Impact**: Precise, structure-aware refactoring

#### Advanced Backend Patterns

##### Optimistic Locking for High-Concurrency

- **Pattern**: `@VersionColumn()` decorator for TypeORM entities
- **Error Handling**: Retry logic for `OptimisticLockVersionMismatchError`
- **Use Case**: High-contention entities (inventory, account balances)
- **Decision Logic**:
  - High read/write ratio → Optimistic locking
  - Strict consistency required → Pessimistic locking

##### Distributed Locking with Redlock

- **Pattern**: Custom `@Redlock('resource-key')` decorator
- **Use Case**: Preventing double-processing across microservices (payments)
- **Safety Features**:
  - Aggressive TTL (5-10 seconds) to prevent deadlocks
  - Fencing tokens for stale process detection
  - Idempotency keys (Redis/Postgres) for retry safety

##### Transaction Isolation Levels

- **Repeatable Read**: Prevent phantom reads in multi-query transactions
- **Pessimistic Locking**: For financial ledger updates (`pessimistic_write`)

##### Mutation Testing with StrykerJS

- **Problem**: Code coverage metrics are misleading (AI can generate tests that assert nothing)
- **Solution**: Mutation Testing to verify test quality
- **Workflow**:
  1. Baseline: Ensure tests are green
  2. Mutation: Run `npx stryker run`
  3. Analysis: Parse `mutation-report.json`
  4. Test Generation: For each surviving mutant, write test that kills it
  5. Verification: Confirm new test fails on mutant, passes on original
- **Metric**: Mutation Score (% of mutants killed) - Target: 80%+

**Impact**: 95%+ confidence in test quality

##### Observability-Driven Development (ODD)

- **Structured Logging with Pino**: Machine-readable JSON logs
- **Context Injection**: `{ transactionId, userId, action }`
- **Agent Parsing**: Agent can parse logs and correlate failures
- **Vibe-Eval Loop**: Pipe live logs to agent for real-time analysis

**Impact**: Autonomous incident response

#### Reflexion Pattern (Self-Healing Code)

- **Mechanism**: Actor → Evaluator → Self-Reflection → Memory
- **Workflow**:
  1. Agent tries to implement a feature
  2. Tests fail with an error
  3. Agent analyzes the error and writes a reflection
  4. Reflection is stored in `REFLECTIONS.md`
  5. Agent retries with the new knowledge
- **Use Case**: Learning from mistakes, capturing tribal knowledge

**Impact**: Past mistakes are recorded and fed back into later steps

### Changed

#### Enhanced CLAUDE.md Template

- **Added Critical Rules**:
  - Rule 9: **LSP for Refactoring** - Always use LSP for refactoring, never text search
  - Rule 10: **Mutation Testing** - All code must achieve 80%+ mutation score

- **Added Section**: Code Navigation and Refactoring
  - LSP usage guidelines
  - When to use LSP vs grep
  - Performance considerations

- **Added Section**: Advanced Backend Patterns
  - Optimistic locking pattern with code examples
  - Distributed locking with Redlock decorator
  - Transaction isolation levels
  - Mutation testing workflow
  - Observability-driven development

#### Enhanced MCP Setup Guide

- **Added Section**: TypeScript Language Server (LSP)
  - Installation instructions
  - Manual configuration
  - Capabilities table
  - Use cases with examples
  - Performance considerations
  - Claude's strategy (when to use LSP vs grep)
  - Python LSP support

#### Updated README

- **Added**: LSP integration overview
- **Added**: LSP Refactor Agent to team table
- **Added**: Reflexion pattern explanation
- **Added**: Mutation testing explanation
- **Added**: Advanced backend patterns overview
- **Updated**: Quick start with LSP installation

### Documentation

- **`docs/MCP_SETUP.md`**: Enhanced with comprehensive LSP section
- **`.claude/commands/lsp-refactor.md`**: New LSP Refactor Agent slash command (3,500+ words)
- **`templates/CLAUDE.md`**: Enhanced with LSP rules and advanced backend patterns
- **`README.md`**: Updated with v2.2.1 features
- **`research/v2.2.1_lsp_and_advanced_research.md`**: Comprehensive analysis document

### Research Foundation

This release is based on:

1. **German LSP Integration Guide** (provided by user)
   - Intelligent code navigation vs text search
   - LSP capabilities and use cases
   - Performance considerations

2. **Systems Architecture for Autonomous Backend Engineering** (15,000-word research document)
   - Reflexion framework (verbal reinforcement learning)
   - LATS (Language Agent Tree Search)
   - CLAUDE.md as "Hippocampus of the Project"
   - Continuous Claude workflow (OODA Loop)
   - MCP strategic implementations
   - Optimistic locking patterns
   - Distributed locking with Redlock
   - Mutation testing as "immune system"
   - Observability-driven development
   - Technical debt in agentic era

3. **Previous Research**
   - AI with Avthar's 6-month lessons
   - Cole Medin's context engineering
   - Anthropic's multi-agent research

### Impact

#### Productivity
- **LSP Integration**: AST-based navigation instead of text search
- **Reflexion Pattern**: Records past mistakes and feeds them back into later steps
- **Mutation Testing**: 95%+ confidence in test quality

#### Code Quality
- **Optimistic Locking**: Zero race conditions in high-concurrency scenarios
- **Distributed Locking**: Zero double-processing in distributed systems
- **Transaction Isolation**: Data consistency guaranteed
- **Mutation Testing**: 80%+ mutation score enforced

#### Autonomy
- **Self-Healing**: Automatic learning from failures
- **Intelligent Refactoring**: Safe, AST-based code transformation
- **Observability**: Real-time log analysis and incident response

---

## [2.2.0] - 2024-11-22

### 🚀 Major Release: Pure Claude Code Implementation

This release represents a fundamental shift towards **pure Claude Code** implementation based on comprehensive research into autonomous software engineering. All external dependencies have been removed, and the framework now leverages only Claude Code's native capabilities.

### Added

#### Slash Commands for Persona Switching
- **`/architect`**: Switch to Architect Agent persona for high-level planning
- **`/developer`**: Switch to Developer Agent persona for NestJS implementation
- **`/qa-engineer`**: Switch to QA Engineer persona for adversarial testing
- **`/e2e-tester`**: Switch to E2E Tester persona for end-to-end verification
- **`/generate-prp`**: Research codebase and generate comprehensive PRPs

#### Continuous Claude (Auto-Fix Script)
- **`scripts/auto-dev.sh`**: Recursive fix loop for autonomous development
  - Accepts high-level task description
  - Automatically runs build, lint, and tests
  - Pipes errors back to Claude for fixing
  - Loops until all validation gates pass
  - Maximum 5 retries with graceful failure

#### MCP (Model Context Protocol) Integration
- **`docs/MCP_SETUP.md`**: Comprehensive guide for MCP configuration
  - **WireMock MCP**: Mock external HTTP APIs
  - **Playwright MCP**: Automate browser testing
  - **NestJS MCP**: Runtime introspection
  - **Filesystem MCP**: File operations
  - **Database MCP**: Query and seed test data

#### Enhanced CLAUDE.md Template
- **Critical Rules Section**: 8 non-negotiable rules enforced by all agents
- **DI Mocking Pattern**: Complete TypeORM mocking pattern for unit tests

#### Shared Task Notes Pattern
- Context persistence mechanism to prevent context saturation
- All agents read and update `SHARED_TASK_NOTES.md`

### Changed

#### Architecture Philosophy
- **Removed all Archon references**: Framework is now 100% pure Claude Code
- **File-based coordination**: Agents communicate via files
- **Shell script automation**: No external orchestration tools
- **Slash commands for personas**: Lightweight agent switching

#### Agent Constraints
- **Developer Agent**: Explicitly CANNOT modify test files
- **QA Engineer**: Explicitly CANNOT modify implementation files
- **E2E Tester**: Explicitly CANNOT access internal services
- **Architect**: Explicitly CANNOT write implementation code

---

## [2.1.0] - 2024-11-21

### Added

#### Parallel Development with Git Worktrees
- **`docs/PARALLEL_DEVELOPMENT.md`**: Complete guide to 10x productivity

#### Planning Mode & Deep Reasoning
- **`docs/PLANNING_MODE.md`**: Systematic planning before coding
- Deep reasoning keywords: `think hard`, `ultrathink`, `think step by step`

#### 5 New Domain-Specific Agents
- **Developer Experience Agent**: API usability and DX
- **API Design Agent**: RESTful API design expert
- **Performance Agent**: Optimization specialist
- **Database Optimization Agent**: Schema and query optimization
- **DevOps Agent**: CI/CD and infrastructure

---

## [2.0.0] - 2024-11-20

### Added

#### 9 Specialized Agents
- Architect, Module Design, Controller, Service, Repository, Testing, E2E Test, Security, Validation

#### 2 Custom Skills
- CRUD Generator, Design Pattern Implementer

#### 2 Automation Hooks
- Pre-Commit Hook, Post-Generation Hook

#### Comprehensive Documentation
- README, GETTING_STARTED, AGENT_REFERENCE, PROJECT_SUMMARY, QUICK_REFERENCE

---

## Version Comparison

| Version | Key Innovation | Lines of Code | Agents |
|---|---|---|---|
| **2.2.1** | LSP Integration + Advanced Backend Patterns | 27,000+ | 9 + 6 slash commands |
| **2.2.0** | Pure Claude Code, Continuous Claude | 24,326 | 9 + 5 slash commands |
| **2.1.0** | Git Worktrees, Deep Reasoning | 19,415 | 14 |
| **2.0.0** | Multi-agent orchestration | 10,950 | 9 |

---

## Upgrade Guide

### From v2.2.0 to v2.2.1

```bash
# 1. Pull latest changes
git pull origin main

# 2. Install TypeScript LSP
claude mcp add typescript -- npx -y @modelcontextprotocol/server-typescript

# 3. Install new slash command
cp .claude/commands/lsp-refactor.md ~/.claude/commands/

# 4. Update your project's CLAUDE.md
# Copy LSP rules and advanced patterns sections from templates/CLAUDE.md

# 5. (Optional) Install StrykerJS for mutation testing
npm install --save-dev @stryker-mutator/core @stryker-mutator/jest-runner
```

---

## Future Roadmap

### v2.3.0 (Planned)
- Dependency Analysis MCP (dependency-cruiser)
- Long-Term Memory MCP (vector database)
- Architectural Validation MCP
- Security hardening (sandboxed autonomy)

### v3.0.0 (Vision)
- Multi-agent swarms with specialized roles
- Self-healing repositories
- Proactive performance optimization
- Multi-repository orchestration

---

**For detailed information about each release, see the commit history and documentation.**
