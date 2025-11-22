# Product Requirements Prompt (PRP) Template

## Overview

This template is used to generate comprehensive implementation blueprints for NestJS features. PRPs ensure that all context, requirements, patterns, and validation criteria are documented before implementation begins.

**Based on Cole Medin's Context Engineering approach:** "Context Engineering is 10x better than prompt engineering and 100x better than vibe coding."

---

## FEATURE

### Feature Name
[Clear, descriptive name for the feature]

### Description
[Detailed description of what this feature does and why it's needed]

### User Stories
- As a [user type], I want to [action], so that [benefit]
- As a [user type], I want to [action], so that [benefit]

### Acceptance Criteria
- [ ] [Specific, testable criterion]
- [ ] [Specific, testable criterion]
- [ ] [Specific, testable criterion]

---

## CONTEXT

### Project Rules
[Reference CLAUDE.md for project-wide rules]

**Key Rules for This Feature:**
- [Rule 1]
- [Rule 2]
- [Rule 3]

### Existing Patterns
[Patterns found in the codebase that should be followed]

**Authentication Pattern:**
```typescript
// Example from existing code
```

**Ownership Pattern:**
```typescript
// Example from existing code
```

**Pagination Pattern:**
```typescript
// Example from existing code
```

### Related Modules
- **Module Name**: [How it relates to this feature]
- **Module Name**: [How it relates to this feature]

### Dependencies
- **External**: [List external dependencies like libraries]
- **Internal**: [List internal module dependencies]

---

## ARCHITECTURE

### High-Level Design

```
[Diagram or description of architecture]

Example:
Client → Controller → Service → Repository → Database
           ↓
        Guards (Auth, Ownership)
           ↓
        DTOs (Validation)
```

### Module Structure

```
src/[feature-name]/
├── [feature].module.ts
├── [feature].controller.ts
├── [feature].service.ts
├── entities/
│   └── [entity].entity.ts
├── dto/
│   ├── create-[entity].dto.ts
│   ├── update-[entity].dto.ts
│   └── [entity]-response.dto.ts
├── interfaces/
│   └── [feature]-service.interface.ts
├── guards/
│   └── [feature]-ownership.guard.ts
└── repositories/
    └── [entity].repository.ts
```

### Entity Design

**Entity Name:** [EntityName]

**Relationships:**
- [Relationship type] with [OtherEntity]
- [Relationship type] with [OtherEntity]

**Fields:**
- `id`: UUID, primary key
- `[field]`: [type], [description]
- `createdAt`: timestamp
- `updatedAt`: timestamp
- `deletedAt`: timestamp (soft delete)

### Service Design

**Service Name:** [FeatureName]Service

**Responsibilities:**
- [Responsibility 1]
- [Responsibility 2]
- [Responsibility 3]

**Methods:**
- `create(dto)`: Create new entity
- `findAll(query)`: Find all with pagination
- `findOne(id)`: Find by ID
- `update(id, dto)`: Update entity
- `remove(id)`: Soft delete entity

**Design Patterns:**
- [Pattern name]: [Why it's used]
- [Pattern name]: [Why it's used]

### Controller Design

**Controller Name:** [FeatureName]Controller

**Endpoints:**
- `POST /[resource]`: Create
- `GET /[resource]`: List all
- `GET /[resource]/:id`: Get one
- `PATCH /[resource]/:id`: Update
- `DELETE /[resource]/:id`: Delete

**Guards:**
- `JwtAuthGuard`: All endpoints
- `[Feature]OwnershipGuard`: Update, Delete

**Validation:**
- All DTOs validated with class-validator
- Transform pipes enabled

---

## IMPLEMENTATION STEPS

### Phase 1: Setup (Parallel)

**Task 1.1: Module Structure**
- Agent: @module-design-agent
- Action: Create module structure
- Files: [feature].module.ts
- Validation: `npm run build`

**Task 1.2: Entity Creation**
- Agent: @repository-agent
- Action: Create entity with relationships
- Files: entities/[entity].entity.ts
- Validation: `npm run build && npm run typeorm:migration:generate`

### Phase 2: Core Implementation (Sequential)

**Task 2.1: Service Implementation**
- Agent: @service-agent
- Action: Implement business logic with SOLID principles
- Files: [feature].service.ts, interfaces/[feature]-service.interface.ts
- Dependencies: Task 1.1, 1.2 complete
- Validation: `npm run build && npm run lint`

**Task 2.2: Controller Implementation**
- Agent: @controller-agent
- Action: Create RESTful endpoints with Swagger docs
- Files: [feature].controller.ts, dto/*.dto.ts
- Dependencies: Task 2.1 complete
- Validation: `npm run build && npm run lint`

### Phase 3: Security (Parallel with Phase 2)

**Task 3.1: Guards Implementation**
- Agent: @security-agent
- Action: Implement authentication and ownership guards
- Files: guards/[feature]-ownership.guard.ts
- Validation: `npm run build && npm run lint`

### Phase 4: Testing (Sequential)

**Task 4.1: Unit Tests**
- Agent: @testing-agent
- Action: Write unit tests for service and controller
- Files: [feature].service.spec.ts, [feature].controller.spec.ts
- Dependencies: Phase 2, 3 complete
- Validation: `npm run test && npm run test:cov` (must be ≥80%)

**Task 4.2: E2E Tests**
- Agent: @e2e-test-agent
- Action: Write end-to-end tests for user flows
- Files: test/[feature].e2e-spec.ts
- Dependencies: Task 4.1 complete
- Validation: `npm run test:e2e`

### Phase 5: Final Validation

**Task 5.1: Comprehensive Audit**
- Agent: @validation-agent
- Action: Run all quality checks
- Validation: All checks must pass

---

## VALIDATION GATES

### After Each Phase

**Build Validation:**
```bash
npm run build
```

**Linting:**
```bash
npm run lint
npm run format
```

**Circular Dependencies:**
```bash
npx madge --circular src/
```

### Before Completion

**All Tests:**
```bash
npm run test
npm run test:cov  # Must be ≥80%
npm run test:e2e
```

**Type Checking:**
```bash
npm run build
tsc --noEmit
```

**Architecture Validation:**
```bash
# Check file sizes (should be <200 lines)
find src/[feature] -name "*.ts" -exec wc -l {} +

# Check for proper layering
# Controller → Service → Repository
```

---

## SUCCESS CRITERIA

### Functional Requirements
- [ ] All CRUD operations work correctly
- [ ] Authentication is enforced on all endpoints
- [ ] Ownership checks prevent unauthorized access
- [ ] Pagination works correctly
- [ ] Soft deletes work correctly
- [ ] All relationships load correctly

### Non-Functional Requirements
- [ ] Response time <200ms for simple queries
- [ ] Response time <500ms for complex queries
- [ ] Proper error handling with meaningful messages
- [ ] All endpoints documented in Swagger
- [ ] Follows project coding standards

### Quality Requirements
- [ ] Test coverage ≥80%
- [ ] All tests passing
- [ ] No linting errors
- [ ] No circular dependencies
- [ ] SOLID principles followed
- [ ] Clean Architecture maintained
- [ ] TypeScript strict mode enabled
- [ ] No `any` types used

---

## EXAMPLES

### Similar Implementations

**Reference:** `examples/entities/user.entity.ts`
- Shows proper entity structure
- Demonstrates relationship patterns
- Shows soft delete implementation

**Reference:** `examples/services/posts.service.ts`
- Shows business logic separation
- Demonstrates Strategy Pattern
- Shows proper error handling

**Reference:** `examples/controllers/posts.controller.ts`
- Shows RESTful endpoint structure
- Demonstrates Swagger documentation
- Shows DTO validation

**Reference:** `examples/guards/post-ownership.guard.ts`
- Shows ownership check pattern
- Demonstrates guard implementation
- Shows error handling

**Reference:** `examples/tests/posts.service.spec.ts`
- Shows unit test structure
- Demonstrates mocking patterns
- Shows test coverage approach

---

## DOCUMENTATION

### API Documentation

**Swagger:**
- All endpoints must have `@ApiOperation()` decorator
- All DTOs must have `@ApiProperty()` decorators
- All responses must have `@ApiResponse()` decorators

**Example:**
```typescript
@ApiOperation({ summary: 'Create a new post' })
@ApiResponse({ status: 201, description: 'Post created successfully' })
@ApiResponse({ status: 400, description: 'Invalid input' })
@ApiResponse({ status: 401, description: 'Unauthorized' })
@Post()
async create(@Body() dto: CreatePostDto) {
  return this.service.create(dto);
}
```

### External Resources

**NestJS Documentation:**
- [Controllers](https://docs.nestjs.com/controllers)
- [Providers](https://docs.nestjs.com/providers)
- [Guards](https://docs.nestjs.com/guards)
- [Testing](https://docs.nestjs.com/fundamentals/testing)

**TypeORM Documentation:**
- [Entities](https://typeorm.io/entities)
- [Relations](https://typeorm.io/relations)
- [Query Builder](https://typeorm.io/select-query-builder)

**Libraries:**
- class-validator: [Documentation](https://github.com/typestack/class-validator)
- class-transformer: [Documentation](https://github.com/typestack/class-transformer)

---

## ERROR HANDLING

### Common Errors & Solutions

**Error:** "Cannot access X before initialization"
**Cause:** Circular dependency
**Solution:** Use interfaces or forwardRef()

**Error:** "Entity X not found"
**Cause:** Missing TypeORM.forFeature() registration
**Solution:** Add entity to module imports

**Error:** "Validation failed"
**Cause:** Missing DTO decorators
**Solution:** Add class-validator decorators

**Error:** "Test coverage below 80%"
**Cause:** Missing test cases
**Solution:** Add tests for uncovered branches

### Edge Cases

**Edge Case:** User tries to access another user's resource
**Handling:** OwnershipGuard throws ForbiddenException

**Edge Case:** User tries to create duplicate resource
**Handling:** Service checks uniqueness, throws ConflictException

**Edge Case:** User provides invalid pagination parameters
**Handling:** Transform pipe validates and applies defaults

**Edge Case:** Related entity doesn't exist
**Handling:** Service validates existence, throws NotFoundException

---

## TESTING REQUIREMENTS

### Unit Tests

**Service Tests:**
- Test all public methods
- Mock all dependencies
- Test success cases
- Test error cases
- Test edge cases
- Coverage ≥80%

**Controller Tests:**
- Test all endpoints
- Mock service
- Test request validation
- Test response transformation
- Test guard behavior

### Integration Tests

**Module Tests:**
- Test module wiring
- Test dependency injection
- Test database interactions
- Use test database

### E2E Tests

**User Flows:**
- Create resource flow
- Read resource flow
- Update resource flow
- Delete resource flow
- Authentication flow
- Authorization flow
- Pagination flow

---

## ROLLBACK PLAN

### If Implementation Fails

**Step 1:** Document the failure
- What went wrong?
- What was the error?
- What was attempted?

**Step 2:** Assess impact
- What's broken?
- What's working?
- Can we proceed partially?

**Step 3:** Rollback strategy
- Revert to last commit
- Remove partial implementation
- Restore database if needed

**Step 4:** Communicate
- Inform user of situation
- Request guidance
- Propose alternative approach

---

## NOTES

### Assumptions
- [List any assumptions made]

### Constraints
- [List any constraints or limitations]

### Future Enhancements
- [List potential future improvements]

### Technical Debt
- [List any known technical debt being introduced]

---

## CHECKLIST

### Before Starting
- [ ] Read CLAUDE.md
- [ ] Review examples directory
- [ ] Check for similar patterns
- [ ] Estimate context budget
- [ ] Identify dependencies

### During Implementation
- [ ] Follow PRP steps in order
- [ ] Run validation after each phase
- [ ] Track progress
- [ ] Document decisions
- [ ] Handle errors gracefully

### Before Completion
- [ ] All validation gates passed
- [ ] All success criteria met
- [ ] All tests passing
- [ ] Documentation complete
- [ ] Code reviewed

---

**This PRP serves as the single source of truth for implementing this feature. All agents should reference this document throughout the implementation process.**
