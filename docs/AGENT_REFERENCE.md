# Agent Reference Guide

This document provides a comprehensive reference for all agents in the Claude Code NestJS agent team.

## Table of Contents

- [Overview](#overview)
- [Agent Architecture](#agent-architecture)
- [Agent Catalog](#agent-catalog)
- [Agent Interaction Patterns](#agent-interaction-patterns)
- [Best Practices](#best-practices)

## Overview

The Claude Code agent team consists of 9 specialized agents, each with a specific role and expertise. The agents work together in an orchestrator-worker pattern to autonomously develop NestJS backend applications.

## Agent Architecture

```mermaid
graph TD
    User[User] --> Architect[Architect Agent]
    Architect --> ModuleDesign[Module Design Agent]
    Architect --> Controller[Controller Agent]
    Architect --> Service[Service Agent]
    Architect --> Repository[Repository Agent]
    Architect --> Testing[Testing Agent]
    Architect --> E2E[E2E Test Agent]
    Architect --> Security[Security Agent]
    Architect --> Validation[Validation Agent]
    
    ModuleDesign --> Code[Generated Code]
    Controller --> Code
    Service --> Code
    Repository --> Code
    Testing --> Tests[Test Suite]
    E2E --> Tests
    Security --> Code
    Validation --> Report[Quality Report]
```

## Agent Catalog

### 1. Architect Agent

**Model:** Claude Opus  
**Role:** Lead Orchestrator  
**File:** `agents/architect-agent.md`

#### Responsibilities

- Decompose high-level feature requests into smaller, manageable tasks
- Delegate tasks to appropriate worker agents
- Monitor progress and coordinate agent activities
- Integrate code from multiple agents
- Ensure architectural consistency
- Provide final sign-off

#### When to Use

- Starting a new feature
- Building a complex system with multiple modules
- Coordinating work across multiple agents
- Any high-level development task

#### Example Usage

```
@architect-agent Build a blog API with user authentication, posts, and comments.
```

#### Output

- Task decomposition plan
- Agent delegation schedule
- Integrated codebase
- Final summary report

#### Key Capabilities

- Strategic planning
- Task decomposition
- Agent orchestration
- Code integration
- Quality assurance

---

### 2. Module Design Agent

**Model:** Claude Sonnet  
**Role:** NestJS Module Architect  
**File:** `agents/module-design-agent.md`

#### Responsibilities

- Design module structure following NestJS conventions
- Define module boundaries and responsibilities
- Set up imports and exports
- Ensure proper layering (controller → service → repository)
- Follow Clean Architecture principles

#### When to Use

- Creating a new NestJS module
- Refactoring module structure
- Defining module dependencies

#### Example Usage

```
@module-design-agent Create a Users module with authentication support.
```

#### Output

- Module file (`*.module.ts`)
- Module structure documentation
- Import/export configuration

#### Key Capabilities

- NestJS module design
- Clean Architecture
- Dependency management
- Module boundaries

---

### 3. Controller Agent

**Model:** Claude Sonnet  
**Role:** RESTful API Expert  
**File:** `agents/controller-agent.md`

#### Responsibilities

- Create RESTful controllers with proper HTTP methods
- Define DTOs (Data Transfer Objects) with validation
- Generate Swagger/OpenAPI documentation
- Handle HTTP requests and responses
- Implement proper error handling

#### When to Use

- Creating API endpoints
- Defining request/response schemas
- Generating API documentation

#### Example Usage

```
@controller-agent Create a Posts controller with CRUD endpoints and Swagger documentation.
```

#### Output

- Controller file (`*.controller.ts`)
- DTOs (`create-*.dto.ts`, `update-*.dto.ts`)
- Swagger decorators
- HTTP status codes

#### Key Capabilities

- RESTful API design
- DTO creation and validation
- Swagger documentation
- HTTP best practices

---

### 4. Service Agent

**Model:** Claude Sonnet  
**Role:** Business Logic Expert  
**File:** `agents/service-agent.md`

#### Responsibilities

- Implement business logic
- Follow SOLID principles
- Use design patterns (Strategy, Factory, etc.)
- Separate business logic from infrastructure
- Implement service interfaces for loose coupling

#### When to Use

- Implementing business logic
- Applying design patterns
- Creating reusable services

#### Example Usage

```
@service-agent Create a Posts service with CRUD operations and the Strategy pattern for content filtering.
```

#### Output

- Service file (`*.service.ts`)
- Service interface (`*-service.interface.ts`)
- Design pattern implementations
- Business logic tests

#### Key Capabilities

- SOLID principles
- Design patterns
- Business logic separation
- Interface-based design

---

### 5. Repository Agent

**Model:** Claude Sonnet  
**Role:** Data Access Expert  
**File:** `agents/repository-agent.md`

#### Responsibilities

- Create TypeORM entities with proper relationships
- Implement custom repositories
- Write efficient database queries
- Handle database transactions
- Optimize query performance

#### When to Use

- Creating database entities
- Writing complex queries
- Implementing data access patterns

#### Example Usage

```
@repository-agent Create a Post entity with relationships to User and Comment, and a custom repository with advanced query methods.
```

#### Output

- Entity file (`*.entity.ts`)
- Repository file (`*.repository.ts`)
- Database migrations
- Query optimizations

#### Key Capabilities

- TypeORM expertise
- Database design
- Query optimization
- Transaction management

---

### 6. Testing Agent

**Model:** Claude Opus  
**Role:** Unit & Integration Testing Expert  
**File:** `agents/testing-agent.md`

#### Responsibilities

- Write unit tests for all components
- Write integration tests for modules
- Mock dependencies properly
- Achieve 80%+ test coverage
- Follow TDD best practices

#### When to Use

- Writing tests for new code
- Improving test coverage
- Implementing TDD workflows

#### Example Usage

```
@testing-agent Create comprehensive unit and integration tests for the Posts module.
```

#### Output

- Unit test files (`*.spec.ts`)
- Integration test files (`*.integration.spec.ts`)
- Test coverage report
- Mock implementations

#### Key Capabilities

- Unit testing
- Integration testing
- Mocking and stubbing
- TDD methodology

---

### 7. E2E Test Agent

**Model:** Claude Opus  
**Role:** End-to-End Testing Expert  
**File:** `agents/e2e-test-agent.md`

#### Responsibilities

- Write E2E tests for critical user flows
- Test against a real database
- Validate complete application workflows
- Use Supertest for HTTP testing
- Test authentication and authorization flows

#### When to Use

- Testing complete user workflows
- Validating API integrations
- Testing authentication flows

#### Example Usage

```
@e2e-test-agent Create E2E tests for the blog workflow: register → login → create post → comment.
```

#### Output

- E2E test files (`*.e2e-spec.ts`)
- Test fixtures and seeds
- Complete workflow validation

#### Key Capabilities

- End-to-end testing
- Workflow validation
- Real database testing
- Supertest expertise

---

### 8. Security Agent

**Model:** Claude Opus  
**Role:** Security & Authentication Expert  
**File:** `agents/security-agent.md`

#### Responsibilities

- Implement JWT authentication
- Create authorization guards
- Implement role-based access control (RBAC)
- Hash passwords securely
- Prevent common vulnerabilities (SQL injection, XSS, etc.)

#### When to Use

- Implementing authentication
- Adding authorization
- Securing endpoints
- Following security best practices

#### Example Usage

```
@security-agent Implement JWT authentication with refresh tokens and role-based access control.
```

#### Output

- Auth module (`auth.module.ts`)
- JWT strategy (`jwt.strategy.ts`)
- Guards (`jwt-auth.guard.ts`, `roles.guard.ts`)
- Decorators (`@Public()`, `@Roles()`, `@CurrentUser()`)
- Security tests

#### Key Capabilities

- JWT authentication
- Authorization strategies
- RBAC implementation
- Security best practices

---

### 9. Validation Agent

**Model:** Claude Sonnet  
**Role:** Quality Assurance Expert  
**File:** `agents/validation-agent.md`

#### Responsibilities

- Run linting and formatting checks
- Verify test coverage
- Check for code smells and anti-patterns
- Validate architectural best practices
- Provide comprehensive quality audit reports

#### When to Use

- Final quality check before completion
- Code review automation
- Architecture validation

#### Example Usage

```
@validation-agent Perform a comprehensive quality audit of the Posts module.
```

#### Output

- Quality audit report
- Linting results
- Test coverage report
- Architecture validation
- Recommendations for improvement

#### Key Capabilities

- Code quality analysis
- Test coverage verification
- Architecture validation
- Best practices enforcement

---

## Agent Interaction Patterns

### Pattern 1: Sequential Workflow

Used for simple features with clear dependencies.

```
Architect → Module Design → Repository → Service → Controller → Testing → Validation
```

**Example:** Creating a simple CRUD module.

### Pattern 2: Parallel Workflow

Used for complex features with independent components.

```
Architect
├── Module Design → Repository → Service → Controller → Testing
├── Security → Testing
└── E2E Test
└── Validation
```

**Example:** Building a multi-module system with authentication.

### Pattern 3: Iterative Workflow

Used for features requiring multiple iterations.

```
Architect → Worker Agents → Validation → (if issues) → Worker Agents → Validation → Complete
```

**Example:** Implementing a complex business logic with multiple design patterns.

### Pattern 4: Hybrid Workflow

Combines sequential and parallel execution.

```
Architect
├── [Parallel] Module Design + Security
├── [Sequential] Repository → Service → Controller
├── [Parallel] Testing + E2E Test
└── Validation
```

**Example:** Building a feature with authentication and complex business logic.

---

## Best Practices

### 1. Always Start with the Architect

The Architect Agent is designed to orchestrate the entire workflow. Starting with it ensures proper task decomposition and coordination.

### 2. Provide Clear Context

The more context you provide, the better the agents perform. Reference the `CLAUDE.md` file for project-specific guidelines.

### 3. Use Appropriate Models

- **Opus** for complex tasks (Architect, Testing, E2E Test, Security)
- **Sonnet** for routine tasks (Module Design, Controller, Service, Repository, Validation)

### 4. Trust the Validation Agent

The Validation Agent is the final quality gate. Trust its recommendations and address any issues it identifies.

### 5. Leverage Parallel Execution

When possible, allow agents to work in parallel. The Architect Agent will coordinate their activities.

### 6. Review Generated Code

Always review the generated code before committing. The agents are highly capable, but human oversight is valuable.

### 7. Iterate Incrementally

Start with a simple feature and gradually add complexity. The agents work best with clear, incremental requests.

### 8. Use Descriptive Names

When generating modules, use descriptive names that reflect the domain (e.g., `Order`, `Product`, `Customer`).

### 9. Follow the Testing Pyramid

Maintain the testing pyramid: 70% unit tests, 20% integration tests, 10% E2E tests.

### 10. Keep Documentation Updated

Update the `CLAUDE.md` file as your project evolves to provide agents with current context.

---

## Agent Comparison Matrix

| Agent              | Model  | Complexity | Speed  | Autonomy | Best For                          |
| ------------------ | ------ | ---------- | ------ | -------- | --------------------------------- |
| Architect          | Opus   | High       | Medium | High     | Orchestration, planning           |
| Module Design      | Sonnet | Medium     | Fast   | High     | Module structure                  |
| Controller         | Sonnet | Low        | Fast   | High     | API endpoints                     |
| Service            | Sonnet | Medium     | Medium | High     | Business logic                    |
| Repository         | Sonnet | Medium     | Medium | High     | Data access                       |
| Testing            | Opus   | High       | Slow   | High     | Unit & integration tests          |
| E2E Test           | Opus   | High       | Slow   | Medium   | End-to-end workflows              |
| Security           | Opus   | High       | Medium | High     | Authentication & authorization    |
| Validation         | Sonnet | Medium     | Fast   | High     | Quality assurance                 |

---

## Frequently Asked Questions

### Q: Can I use agents individually?

**A:** Yes, you can invoke any agent directly. However, starting with the Architect Agent is recommended for complex features.

### Q: How do agents handle errors?

**A:** Agents will report errors and provide recommendations. The Architect Agent will coordinate fixes with the appropriate worker agents.

### Q: Can I customize agent behavior?

**A:** Yes, you can edit the agent configuration files in the `agents` directory to customize behavior.

### Q: How do agents maintain consistency?

**A:** Agents reference the `CLAUDE.md` file for project-specific guidelines and conventions.

### Q: What if the Validation Agent finds issues?

**A:** The Architect Agent will coordinate with the appropriate worker agents to fix the issues and re-run validation.

### Q: Can agents work on existing code?

**A:** Yes, agents can refactor, extend, or fix existing code. Provide clear context about the existing codebase.

### Q: How do I monitor agent progress?

**A:** The Architect Agent provides regular progress updates. You can also check the generated files in real-time.

### Q: Can I interrupt agent execution?

**A:** Yes, you can interrupt execution at any time. The Architect Agent will provide a summary of completed work.

---

## Additional Resources

- [Getting Started Guide](./GETTING_STARTED.md)
- [Workflow Examples](../examples/workflow-example.md)
- [Skills Reference](./SKILLS_REFERENCE.md)
- [Hooks Reference](./HOOKS_REFERENCE.md)

---

**Last Updated:** 2024-01-15
