# Planning Mode: Strategy Before Code

**"Measure twice, cut once" - The carpenter's wisdom applies to software development.**

Planning mode is a critical feature that allows Claude Code to strategize and create comprehensive plans before writing any code. This reduces rework, ensures optimal solutions, and prevents costly mistakes.

---

## What is Planning Mode?

Planning mode is a deliberate phase where Claude Code:
1. **Analyzes requirements** thoroughly
2. **Designs architecture** systematically
3. **Identifies risks** proactively
4. **Creates implementation plans** with validation gates
5. **Presents for review** before coding begins

### Benefits

- **50% reduction in rework** - Get it right the first time
- **Better architecture decisions** - Think before you build
- **Clearer requirements** - Uncover ambiguities early
- **Risk mitigation** - Identify issues before they become problems
- **Stakeholder alignment** - Review and approve before implementation

---

## When to Use Planning Mode

### ✅ Always Use Planning Mode For:

1. **Complex Features** with multiple modules
2. **Architecture Changes** that affect the entire system
3. **Performance Optimizations** requiring careful analysis
4. **Security-Critical Implementations** (auth, payments, PII)
5. **Database Schema Changes** that affect multiple tables
6. **Third-Party Integrations** with external APIs
7. **Scalability Concerns** for high-traffic features

### ⚠️ Optional for:

1. **Simple CRUD Operations** with standard patterns
2. **Minor Bug Fixes** with clear solutions
3. **Documentation Updates** with no code changes
4. **Configuration Changes** with minimal impact

---

## How to Use Planning Mode

### Method 1: Explicit Planning Request

```
@architect-agent [PLANNING MODE]

Build a complete e-commerce checkout system with:
- Shopping cart management
- Payment processing (Stripe)
- Order management
- Inventory tracking
- Email notifications

Please create a comprehensive plan before implementation.
```

### Method 2: Use "Think" Keywords

```
@architect-agent think hard about how to build a scalable 
notification system that can handle 1M+ users with real-time 
updates, email, SMS, and push notifications.

Create a detailed architecture plan first.
```

### Method 3: Request PRP First

```
@architect-agent Generate a comprehensive PRP (Product Requirements Prompt) 
for a blog platform with authentication, posts, comments, and media upload.

Do NOT implement yet - just create the plan.
```

---

## Planning Mode Process

### Phase 1: Requirements Analysis

**What Claude Does:**
- Breaks down the feature request into components
- Identifies all entities, services, controllers
- Maps relationships and dependencies
- Identifies edge cases and gotchas
- Estimates complexity and effort

**Example Output:**
```markdown
## Requirements Analysis

### Components Identified:
1. **Entities**: User, Post, Comment, Tag
2. **Services**: UsersService, PostsService, CommentsService, TagsService
3. **Controllers**: UsersController, PostsController, CommentsController
4. **Repositories**: Custom repositories for complex queries

### Relationships:
- User has many Posts (one-to-many)
- Post has many Comments (one-to-many)
- Post has many Tags (many-to-many)
- Comment belongs to User and Post

### Edge Cases:
- Soft delete for posts (preserve comments)
- Cascade delete for comments when post is hard deleted
- Prevent self-referential comments
- Handle orphaned tags

### Complexity: HIGH (8/10)
### Estimated Effort: 40 hours
```

### Phase 2: Architecture Design

**What Claude Does:**
- Creates high-level architecture diagram
- Defines module boundaries
- Plans data flow
- Identifies design patterns to use
- Plans testing strategy

**Example Output:**
```markdown
## Architecture Design

### Module Structure:
```
src/
├── auth/
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── auth.controller.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   └── guards/
│       └── jwt-auth.guard.ts
├── users/
│   ├── users.module.ts
│   ├── users.service.ts
│   ├── users.controller.ts
│   ├── entities/
│   │   └── user.entity.ts
│   └── repositories/
│       └── users.repository.ts
├── posts/
│   ├── posts.module.ts
│   ├── posts.service.ts
│   ├── posts.controller.ts
│   ├── entities/
│   │   └── post.entity.ts
│   └── repositories/
│       └── posts.repository.ts
└── comments/
    ├── comments.module.ts
    ├── comments.service.ts
    ├── comments.controller.ts
    ├── entities/
    │   └── comment.entity.ts
    └── repositories/
        └── comments.repository.ts
```

### Design Patterns:
- **Repository Pattern**: Custom repositories for complex queries
- **Strategy Pattern**: Multiple authentication strategies (JWT, OAuth)
- **Factory Pattern**: Entity creation with validation
- **Observer Pattern**: Event-driven notifications

### Data Flow:
1. Client → Controller (validation)
2. Controller → Service (business logic)
3. Service → Repository (data access)
4. Repository → Database (TypeORM)
```

### Phase 3: Risk Identification

**What Claude Does:**
- Lists potential issues
- Plans mitigation strategies
- Identifies edge cases
- Plans for failure scenarios

**Example Output:**
```markdown
## Risk Analysis

### Risk 1: N+1 Query Problem
**Impact**: HIGH
**Probability**: HIGH
**Mitigation**: Use eager loading with `relations` or query builder with joins

### Risk 2: Circular Dependencies
**Impact**: MEDIUM
**Probability**: MEDIUM
**Mitigation**: Use forwardRef() or restructure module dependencies

### Risk 3: Memory Leaks
**Impact**: HIGH
**Probability**: LOW
**Mitigation**: Proper cleanup in OnModuleDestroy, avoid global event listeners

### Risk 4: Authentication Bypass
**Impact**: CRITICAL
**Probability**: LOW
**Mitigation**: Apply guards to all protected routes, test thoroughly

### Risk 5: SQL Injection
**Impact**: CRITICAL
**Probability**: LOW
**Mitigation**: Use TypeORM query builder (parameterized queries), validate all input
```

### Phase 4: Implementation Plan

**What Claude Does:**
- Breaks into phases with validation gates
- Defines success criteria for each phase
- Sets up parallel execution opportunities
- Estimates effort and timeline

**Example Output:**
```markdown
## Implementation Plan

### Phase 1: Database & Entities (4 hours)
**Tasks:**
1. Create User entity with validation
2. Create Post entity with relationships
3. Create Comment entity with nested structure
4. Create Tag entity with many-to-many
5. Generate and run migrations

**Validation Gate:**
- [ ] All entities have proper decorators
- [ ] Relationships are bidirectional
- [ ] Indexes are in place
- [ ] Migrations run successfully

### Phase 2: Authentication (8 hours)
**Tasks:**
1. Implement JWT strategy
2. Create auth service with bcrypt
3. Create auth controller (register, login)
4. Add guards and decorators
5. Write unit tests

**Validation Gate:**
- [ ] Registration works with validation
- [ ] Login returns JWT token
- [ ] Guards protect routes
- [ ] Tests pass (80%+ coverage)

### Phase 3: Core Services (12 hours)
**Tasks:**
1. Implement UsersService with CRUD
2. Implement PostsService with CRUD
3. Implement CommentsService with nested replies
4. Add pagination and filtering
5. Write unit tests

**Validation Gate:**
- [ ] All CRUD operations work
- [ ] Pagination is correct
- [ ] Filtering works as expected
- [ ] Tests pass (80%+ coverage)

### Phase 4: API Endpoints (8 hours)
**Tasks:**
1. Create UsersController with Swagger docs
2. Create PostsController with Swagger docs
3. Create CommentsController with Swagger docs
4. Add validation pipes
5. Write E2E tests

**Validation Gate:**
- [ ] All endpoints documented
- [ ] Validation works correctly
- [ ] E2E tests pass
- [ ] Swagger UI is complete

### Phase 5: Integration & Testing (8 hours)
**Tasks:**
1. Integration testing
2. Performance testing
3. Security testing
4. Documentation review
5. Final validation

**Validation Gate:**
- [ ] All tests pass
- [ ] Performance is acceptable
- [ ] Security audit passes
- [ ] Documentation is complete

**Total Estimated Time: 40 hours**
**Parallel Opportunities: Phase 2 & 3 can run in parallel (save 8 hours)**
```

### Phase 5: Review & Approval

**What Claude Does:**
- Presents the complete plan
- Highlights key decisions
- Requests approval or feedback
- Iterates based on feedback

**Example Output:**
```markdown
## Plan Summary

I've created a comprehensive plan for the blog platform with:
- 4 main modules (Auth, Users, Posts, Comments)
- 5 implementation phases with validation gates
- Risk mitigation strategies
- Estimated 40 hours (32 hours with parallel execution)

### Key Decisions:
1. **JWT Authentication**: Industry standard, stateless
2. **Repository Pattern**: Better testability and separation
3. **Soft Delete**: Preserve data integrity
4. **Eager Loading**: Prevent N+1 queries

### Questions for You:
1. Do you want OAuth support (Google, GitHub)?
2. Should comments support markdown formatting?
3. Do you need real-time notifications?
4. What's the expected scale (users, posts)?

**Please review and approve before I begin implementation.**
```

---

## Deep Reasoning Keywords

Use these keywords to trigger deeper analysis during planning:

### `think hard`
**When to Use:** Complex decisions requiring deep analysis

**Example:**
```
@architect-agent think hard about the best way to implement 
a notification system that scales to 1M+ users
```

**What It Does:**
- Analyzes multiple approaches
- Compares trade-offs
- Considers edge cases
- Recommends best solution with reasoning

### `ultrathink`
**When to Use:** Critical decisions with high impact

**Example:**
```
@architect-agent ultrathink about the database schema for 
a multi-tenant SaaS application with data isolation requirements
```

**What It Does:**
- Extremely thorough analysis
- Considers security implications
- Evaluates scalability
- Provides detailed reasoning
- Identifies potential pitfalls

### `think step by step`
**When to Use:** Systematic problem-solving

**Example:**
```
@architect-agent think step by step through the process of 
migrating from MongoDB to PostgreSQL without downtime
```

**What It Does:**
- Breaks down into sequential steps
- Identifies dependencies
- Plans validation at each step
- Provides rollback strategies

---

## Planning Mode Examples

### Example 1: E-commerce Checkout

**Request:**
```
@architect-agent [PLANNING MODE] think hard about building 
a complete e-commerce checkout system with Stripe integration, 
inventory management, and order processing.
```

**Claude's Response:**
```markdown
## E-commerce Checkout System - Comprehensive Plan

### Phase 1: Requirements Analysis
[Detailed breakdown of all components]

### Phase 2: Architecture Design
[Module structure, design patterns, data flow]

### Phase 3: Risk Analysis
[Payment failures, inventory race conditions, etc.]

### Phase 4: Implementation Plan
[5 phases with validation gates, 60 hours estimated]

### Phase 5: Key Decisions
- Stripe Checkout vs Payment Intents
- Optimistic vs Pessimistic locking for inventory
- Webhook handling for async payment confirmation
- Idempotency for payment retries

**Awaiting your approval to proceed with implementation.**
```

### Example 2: Real-Time Chat

**Request:**
```
@architect-agent ultrathink about building a scalable real-time 
chat system with WebSockets, message history, and typing indicators.
```

**Claude's Response:**
```markdown
## Real-Time Chat System - Deep Analysis

### Architecture Options Analyzed:
1. **WebSocket + Redis Pub/Sub** (Recommended)
2. **Socket.IO + Redis Adapter**
3. **Server-Sent Events (SSE)**

### Recommendation: WebSocket + Redis Pub/Sub
**Reasoning:**
- Scales horizontally with Redis
- Low latency (<50ms)
- Supports typing indicators
- Message persistence in PostgreSQL
- Fallback to long polling

### Scalability Analysis:
- 10K concurrent connections per server
- Redis handles pub/sub across servers
- Message history paginated (50 messages per page)
- Typing indicators throttled (1 update per second)

### Implementation Plan:
[Detailed 8-phase plan with validation gates]

**This approach will scale to 100K+ concurrent users.**
```

---

## Best Practices

### 1. Always Plan for Complex Features

Don't skip planning for features that:
- Affect multiple modules
- Require database changes
- Involve third-party integrations
- Have security implications
- Need to scale

### 2. Review Plans Thoroughly

- Check for missing components
- Verify risk mitigation strategies
- Ensure validation gates are comprehensive
- Confirm estimates are realistic

### 3. Iterate on Plans

Plans are living documents:
- Update as requirements change
- Refine based on feedback
- Adjust estimates based on progress
- Add lessons learned

### 4. Use Plans as Documentation

Plans serve as:
- Implementation guides
- Onboarding materials
- Architecture documentation
- Decision records

---

## Integration with Agents

### Architect Agent

The Architect Agent **automatically uses planning mode** for complex tasks. You can explicitly request planning with:

```
@architect-agent [PLANNING MODE] Build a [feature]
```

### Other Agents

Other agents can be asked to plan their specific domain:

```
@security-agent think hard about the authentication strategy 
for a multi-tenant application

@performance-agent ultrathink about optimizing database queries 
for a high-traffic API
```

---

## Measuring Success

### Before Planning Mode
- 40% of features require rework
- Architecture decisions made during coding
- Frequent blockers and surprises
- Unclear requirements discovered late

### After Planning Mode
- 10% of features require rework (75% reduction)
- Architecture decided upfront
- Risks identified and mitigated early
- Requirements clarified before coding

**Result: 50% reduction in rework, better quality, faster delivery**

---

## Key Takeaways

1. **Planning mode prevents costly mistakes** by thinking before coding
2. **Use "think" keywords** for deeper analysis (think hard, ultrathink, think step by step)
3. **Always plan for complex features** - it saves time in the long run
4. **Review plans thoroughly** before approving implementation
5. **Plans are documentation** - they serve multiple purposes

**"Hours of planning can save weeks of rework."**
