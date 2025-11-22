# Claude Code NestJS Framework - v2.2.0

**A production-ready, pure Claude Code framework for autonomous NestJS backend development.**

This framework provides a comprehensive set of agents, skills, and workflows to enable Claude Code to build, test, and maintain NestJS applications with minimal human intervention. It is designed for a **Human-on-the-Loop** methodology, where developers set goals and the AI handles the implementation.

---

## 🚀 What's New in v2.2.0

This release is a major enhancement based on comprehensive research into autonomous software engineering. It introduces critical features for true autonomy and is now **100% pure Claude Code** (no external dependencies like Archon).

### Key Features

| Feature | Description | Impact |
|---|---|---|
| **Slash Commands** | Lightweight agent persona switching | ✅ Enables multi-agent orchestration |
| **Auto-Fix Script** | Recursive autonomous fix loop | ✅ Enables "Continuous Claude" |
| **MCP Integration** | Sensory capabilities (mocking, browser) | ✅ Solves 3rd party API integration |
| **Enhanced CLAUDE.md** | Critical rules and DI mocking patterns | ✅ Enforces best practices |
| **Shared Task Notes** | Context persistence across iterations | ✅ Prevents context saturation |
| **Pure Claude Code** | No external dependencies | ✅ Simpler, more portable, easier to maintain |

---

## 🤖 The Autonomous Engineering Team

This framework provides a team of specialized agents that work together to build software. You can switch between them using slash commands.

### The Team

| Agent | Slash Command | Role | Responsibilities |
|---|---|---|---|
| **Architect** | `/architect` | High-level Planner | System design, architecture, planning |
| **Developer** | `/developer` | NestJS Implementer | Writes services, controllers, entities |
| **QA Engineer** | `/qa-engineer` | Adversarial Tester | Writes unit and integration tests |
| **E2E Tester** | `/e2e-tester` | End-User Simulator | Tests complete user flows |
| **PRP Generator** | `/generate-prp` | Automated Planner | Researches codebase and generates PRPs |
| **Security Auditor** | `/security-auditor` | Security Reviewer | Audits for vulnerabilities |
| **Performance** | `/performance` | Optimization Expert | Identifies and fixes performance bottlenecks |
| **API Design** | `/api-design` | API Design Specialist | Designs RESTful API contracts |
| **DevEx Agent** | `/developer-experience` | DX Advocate | Focuses on API usability and ergonomics |

### How It Works

1. **You** provide a high-level task to the `auto-dev.sh` script.
2. **Architect** creates a plan (PRP).
3. **Developer** implements the code.
4. **QA Engineer** writes tests.
5. **E2E Tester** verifies user flows.
6. If tests fail, the **auto-dev.sh** script loops back to the Developer to fix the code.
7. This continues until all tests pass.

---

## 🚀 Quick Start

### 1. Installation

```bash
# Install Claude Code CLI
npm install -g @anthropic-ai/claude-code

# Authenticate
claude auth
```

### 2. Setup

```bash
# Clone this repository
git clone <this-repo-url>
cd claude-code-nestjs-agents

# Install slash commands
mkdir -p ~/.claude/commands
cp .claude/commands/* ~/.claude/commands/

# Make auto-dev script executable
chmod +x scripts/auto-dev.sh
```

### 3. Autonomous Development

**Start an autonomous development session:**

```bash
./scripts/auto-dev.sh "Build a user authentication module with JWT support"
```

This will kick off the recursive fix loop, where Claude will plan, implement, test, and fix until the task is complete.

### 4. Manual Persona Switching

You can also switch personas manually in your terminal:

```bash
# Switch to Architect persona
/architect

# Switch to Developer persona
/developer
```

---

## 📚 Key Concepts

### Human-on-the-Loop

- **Human-in-the-Loop**: You review every action (VS Code extension).
- **Human-on-the-Loop**: You set goals, AI executes autonomously (CLI).

**This framework is designed for Human-on-the-Loop.**

### Context Engineering

> "Context Engineering is 10x better than prompt engineering and 100x better than vibe coding." - Cole Medin

We use `CLAUDE.md` to provide a rigorous specification for the project, creating a "railroad" for the AI to follow.

### Continuous Claude

The `auto-dev.sh` script implements a recursive fix loop:

1. **Plan → Execute → Verify**
2. If tests FAIL: Pipe error log back to agent
3. If tests PASS: Commit and move to next task

This enables true autonomous development.

### Model Context Protocol (MCP)

MCP gives Claude "sensory" capabilities:

- **WireMock MCP**: Mock external APIs
- **Playwright MCP**: Automate browser testing
- **NestJS MCP**: Introspect runtime state

See `docs/MCP_SETUP.md` for a complete guide.

---

## 📂 Repository Structure

```
.
├── .claude/                # Claude Code configuration
│   └── commands/           # Slash commands for personas
├── docs/                   # Documentation
│   ├── MCP_SETUP.md        # MCP configuration guide
│   ├── PLANNING_MODE.md    # Planning mode guide
│   └── PARALLEL_DEVELOPMENT.md # Git worktree guide
├── examples/               # Best practice code examples
├── PRPs/                   # Product Requirements Prompts
├── scripts/                # Automation scripts
│   └── auto-dev.sh         # Continuous Claude loop
├── src/                    # NestJS source code
├── templates/              # Templates for agents
│   └── CLAUDE.md           # Project constitution
├── test/                   # E2E tests
├── .gitignore
├── CHANGELOG.md
├── docker-compose.yml
├── LICENSE
├── package.json
└── README.md
```

---

## 📖 Documentation

- **[MCP Setup Guide](docs/MCP_SETUP.md)**: How to configure MCP servers.
- **[Parallel Development Guide](docs/PARALLEL_DEVELOPMENT.md)**: How to use Git worktrees for 10x productivity.
- **[Planning Mode Guide](docs/PLANNING_MODE.md)**: How to use planning mode for deep reasoning.
- **[Agent Reference](docs/AGENT_REFERENCE.md)**: Detailed reference for all agents.
- **[Getting Started](docs/GETTING_STARTED.md)**: Comprehensive setup guide.

---

## 🙏 Acknowledgments

This framework is built on the shoulders of giants:

- **AI with Avthar**: For sharing 6 months of Claude Code lessons.
- **Cole Medin**: For pioneering context engineering.
- **Anthropic**: For creating Claude Code.

---

## 📞 Next Steps

1. **Explore the repository** and read the documentation.
2. **Try the `auto-dev.sh` script** with a simple task.
3. **Experiment with slash commands** to switch personas.
4. **Customize the agents** to fit your project needs.
5. **Share feedback** and contribute to the framework.

**Happy autonomous building! 🚀**
