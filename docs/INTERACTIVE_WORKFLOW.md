# Interactive Workflow Guide

**How to use Claude Code agents interactively for long-running autonomous development while maintaining full visibility and control.**

---

## 🎯 Philosophy: Interactive Autonomy

This framework is designed for **interactive autonomous development**, not black-box automation. You should:

- ✅ **See everything** Claude is doing in real-time
- ✅ **Maintain control** and intercept at any time
- ✅ **Guide the process** when needed
- ✅ **Let agents work autonomously** for extended periods
- ✅ **Review and approve** before committing

**Think of it as:** Pair programming with an AI team, not running a script in the background.

---

## 🚀 Quick Start: Interactive Development

### Step 1: Open Claude Code

```bash
# In your NestJS project directory
claude
```

This opens the **interactive Claude Code UI** where you can see everything happening.

### Step 2: Switch to Architect Agent

```
/architect
```

This loads the Architect Agent persona, which will orchestrate the entire development process.

### Step 3: Describe Your Feature

```
Build a user authentication module with JWT support, including:
- User registration with email/password
- Login with JWT token generation
- Password hashing with bcrypt
- Protected routes with guards
- Refresh token mechanism
```

### Step 4: Watch the Autonomous Process

The Architect Agent will now:

1. **Plan the architecture** (you see the plan)
2. **Delegate to worker agents** (you see each delegation)
3. **Implement the code** (you see each file being created)
4. **Run tests** (you see test results)
5. **Fix errors** (you see the fixes)
6. **Validate quality** (you see the validation report)

**You can interrupt at any time** by:
- Asking questions: "Why did you choose bcrypt over argon2?"
- Giving guidance: "Use argon2 instead of bcrypt"
- Requesting changes: "Add rate limiting to the login endpoint"
- Stopping the process: Press `Ctrl+C` or close the chat

---

## 📋 Complete Interactive Workflow

### Phase 1: Planning (Architect Agent)

**You:**
```
/architect

Build a blog API with posts, comments, and tags. Include authentication and authorization.
```

**Architect Agent:**
```markdown
## Architecture Plan

I'll build this in phases:

### Phase 1: Authentication Module
- User entity with email/password
- JWT authentication
- Guards for protected routes

### Phase 2: Posts Module
- Post entity with title, content, author
- CRUD operations
- Ownership guards

### Phase 3: Comments Module
- Comment entity with content, author, post
- Nested comments support
- Ownership guards

### Phase 4: Tags Module
- Tag entity with name
- Many-to-many relationship with posts
- Tag search and filtering

**Shall I proceed with Phase 1?**
```

**You:**
```
Yes, proceed. But use argon2 instead of bcrypt for password hashing.
```

**Architect Agent:**
```markdown
✅ Noted: Using argon2 for password hashing.

Delegating to Module Design Agent...
```

---

### Phase 2: Module Design (Module Design Agent)

**Module Design Agent:**
```markdown
## Auth Module Structure

Creating the following structure:

src/auth/
├── auth.module.ts
├── auth.controller.ts
├── auth.service.ts
├── entities/
│   └── user.entity.ts
├── dto/
│   ├── register.dto.ts
│   └── login.dto.ts
├── guards/
│   └── jwt-auth.guard.ts
└── strategies/
    └── jwt.strategy.ts

**Dependencies:**
- @nestjs/jwt
- @nestjs/passport
- passport-jwt
- argon2

Delegating to Developer Agent for implementation...
```

---

### Phase 3: Implementation (Developer Agent)

**Developer Agent:**
```markdown
## Implementing Auth Module

### Step 1: Creating User Entity

File: src/auth/entities/user.entity.ts

```typescript
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string; // Hashed with argon2

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

✅ Created user.entity.ts

### Step 2: Creating DTOs

File: src/auth/dto/register.dto.ts

```typescript
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}
```

✅ Created register.dto.ts

... (continues for all files)

**All files created. Delegating to QA Engineer for testing...**
```

**You can see each file being created in real-time and can interrupt to make changes.**

---

### Phase 4: Testing (QA Engineer)

**QA Engineer:**
```markdown
## Writing Tests for Auth Module

### Unit Tests for AuthService

File: src/auth/auth.service.spec.ts

```typescript
describe('AuthService', () => {
  it('should hash password with argon2', async () => {
    const password = 'testpassword';
    const hashed = await service.hashPassword(password);
    expect(hashed).not.toBe(password);
    expect(await argon2.verify(hashed, password)).toBe(true);
  });

  it('should generate JWT token on login', async () => {
    const user = { id: '123', email: 'test@example.com' };
    const token = await service.login(user);
    expect(token.access_token).toBeDefined();
  });
});
```

✅ Created auth.service.spec.ts

Running tests...

```bash
npm test -- auth.service.spec.ts
```

✅ All 12 tests passing

**Delegating to E2E Tester for integration testing...**
```

---

### Phase 5: E2E Testing (E2E Tester)

**E2E Tester:**
```markdown
## E2E Tests for Auth Flow

File: test/auth.e2e-spec.ts

```typescript
describe('Auth (e2e)', () => {
  it('/auth/register (POST) - should register new user', () => {
    return request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'test@example.com', password: 'password123' })
      .expect(201)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.email).toBe('test@example.com');
      });
  });

  it('/auth/login (POST) - should return JWT token', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'password123' })
      .expect(200)
      .expect((res) => {
        expect(res.body.access_token).toBeDefined();
      });
  });
});
```

Running E2E tests...

```bash
npm run test:e2e -- auth.e2e-spec.ts
```

✅ All 8 E2E tests passing

**Delegating to Validation Agent for final review...**
```

---

### Phase 6: Validation (Validation Agent)

**Validation Agent:**
```markdown
## Final Validation Report

### ✅ Code Quality
- ESLint: 0 errors, 0 warnings
- Prettier: All files formatted
- TypeScript: No type errors

### ✅ Testing
- Unit tests: 12/12 passing (100%)
- Integration tests: 8/8 passing (100%)
- Code coverage: 95.3%

### ✅ Architecture
- No circular dependencies
- SOLID principles followed
- Clean Architecture maintained

### ✅ Security
- Passwords hashed with argon2
- JWT tokens properly signed
- No secrets in code

### ✅ Documentation
- All public APIs documented
- README updated
- Swagger annotations added

**Auth module is ready for commit! ✅**
```

---

### Phase 7: Review and Commit (You)

**You:**
```
Great! Show me the generated Swagger documentation.
```

**Architect Agent:**
```markdown
## Swagger Documentation

The Auth module has the following endpoints:

### POST /auth/register
- **Description**: Register a new user
- **Request Body**: { email: string, password: string }
- **Response**: { id: string, email: string, createdAt: string }

### POST /auth/login
- **Description**: Login and get JWT token
- **Request Body**: { email: string, password: string }
- **Response**: { access_token: string, expires_in: number }

### GET /auth/profile
- **Description**: Get current user profile (protected)
- **Headers**: { Authorization: "Bearer <token>" }
- **Response**: { id: string, email: string }

You can view the full Swagger UI at: http://localhost:3000/api
```

**You:**
```
Perfect! Commit this with a semantic commit message.
```

**Architect Agent:**
```bash
git add src/auth test/auth.e2e-spec.ts
git commit -m "feat(auth): implement JWT authentication with argon2

- Add User entity with email/password
- Implement registration and login endpoints
- Use argon2 for password hashing
- Add JWT guards for protected routes
- Add comprehensive unit and E2E tests
- 95.3% code coverage
- All validation gates passed"

✅ Committed successfully!
```

---

## 🎮 Controlling the Autonomous Process

### Interrupt at Any Time

You can interrupt the autonomous process at any point:

**During Planning:**
```
Wait, I want to use PostgreSQL instead of MySQL.
```

**During Implementation:**
```
Stop. Change the password hashing to use a cost factor of 12.
```

**During Testing:**
```
Add a test for rate limiting on the login endpoint.
```

### Ask Questions

```
Why did you choose to use a guard instead of a middleware?
```

```
What's the performance impact of using argon2 vs bcrypt?
```

### Request Changes

```
Refactor the AuthService to use the Strategy pattern for different authentication methods.
```

```
Add support for OAuth2 login with Google.
```

### Review Before Committing

**Always review the code before committing:**

```
Show me the complete AuthService implementation.
```

```
What are the potential security vulnerabilities in this implementation?
```

```
Run a security audit on the auth module.
```

---

## 🔄 Multi-Phase Development

For large features, the Architect Agent will break the work into phases and **ask for approval** before each phase:

**Architect Agent:**
```markdown
## Phase 1 Complete: Authentication ✅

**Next Phase: Posts Module**

This will include:
- Post entity with title, content, author
- CRUD operations with pagination
- Ownership guards (only author can edit/delete)
- Soft delete support
- Full-text search

**Estimated time: 30-45 minutes**

**Shall I proceed with Phase 2?**
```

**You can:**
- ✅ Approve: "Yes, proceed"
- ⏸️ Pause: "Wait, let me review Phase 1 first"
- 🔄 Change: "Yes, but add support for draft posts"
- ❌ Stop: "No, I'll handle the Posts module myself"

---

## 🧪 Testing During Development

### Continuous Testing

The agents will run tests **continuously** during development:

```markdown
✅ Step 1: Created UserService
   Running tests... ✅ 4/4 passing

✅ Step 2: Created AuthController
   Running tests... ✅ 8/8 passing

✅ Step 3: Added JWT guards
   Running tests... ❌ 1/9 failing

🔧 Fixing test failure...
   Issue: Missing JWT secret in test environment
   Fix: Added JWT_SECRET to test config
   Running tests... ✅ 9/9 passing
```

### Manual Test Runs

You can request tests at any time:

```
Run all tests for the auth module.
```

```
Run only the unit tests.
```

```
Run the E2E tests with coverage report.
```

---

## 📊 Progress Tracking

### Real-Time Progress

The Architect Agent provides real-time progress updates:

```markdown
## Progress: Auth Module

✅ Phase 1: Planning (5 min)
✅ Phase 2: Module Design (3 min)
🔄 Phase 3: Implementation (15 min elapsed, ~10 min remaining)
   ✅ User Entity
   ✅ DTOs
   ✅ AuthService
   🔄 AuthController (in progress)
   ⏳ Guards
   ⏳ Strategies
⏳ Phase 4: Testing
⏳ Phase 5: Validation

**Overall: 40% complete**
```

### Estimated Time

```markdown
**Estimated time remaining: 25 minutes**

Based on:
- 6 files remaining
- Average 3 minutes per file
- 10 minutes for testing
- 5 minutes for validation
```

---

## 🛠️ Advanced Workflows

### Parallel Development (Git Worktrees)

For working on multiple features simultaneously:

```bash
# Create worktree for feature branch
git worktree add ../auth-feature feature/auth

# Open Claude Code in the worktree
cd ../auth-feature
claude
```

**In the first Claude instance:**
```
/architect

Build the authentication module.
```

**In the second Claude instance (different worktree):**
```
/architect

Build the posts module.
```

Both agents work **independently** on different features, and you can see both in separate terminal windows.

### Incremental Development

For large features, develop incrementally:

**Step 1: Minimal Implementation**
```
/architect

Build a minimal authentication module with just email/password login. No refresh tokens, no OAuth, no password reset yet.
```

**Step 2: Add Features**
```
/architect

Add refresh token support to the existing auth module.
```

**Step 3: Enhance**
```
/architect

Add OAuth2 login with Google to the auth module.
```

---

## 🎯 Best Practices

### 1. Start with Planning

Always start with the Architect Agent for planning:

```
/architect

I want to build [feature]. What's the best approach?
```

### 2. Review Before Proceeding

Review each phase before proceeding to the next:

```
Show me the complete implementation before moving to testing.
```

### 3. Ask for Explanations

Don't hesitate to ask why decisions were made:

```
Why did you use a repository pattern here instead of directly using TypeORM?
```

### 4. Provide Context

Give the agent context about your project:

```
/architect

Build a payment module. We're using Stripe for payments, and we already have a User and Order module. The payment should be linked to orders.
```

### 5. Set Constraints

Be explicit about constraints:

```
/architect

Build a notification module. Constraints:
- Must support email and SMS
- Use a queue (Bull) for async processing
- Must be extensible for future channels (push notifications)
- Must have retry logic for failures
```

---

## 🚫 What NOT to Do

### ❌ Don't Use auto-dev.sh for Interactive Development

The `auto-dev.sh` script is for **headless, automated** scenarios (CI/CD), not interactive development.

**Wrong:**
```bash
./scripts/auto-dev.sh "Build auth module"
# You can't see what's happening or control it
```

**Right:**
```bash
claude
# Then use /architect in the interactive UI
```

### ❌ Don't Let Agents Run Unsupervised

Always monitor the autonomous process:

**Wrong:**
```
/architect Build the entire application.
# Walk away for an hour
```

**Right:**
```
/architect Build the auth module.
# Watch the process, review each phase, approve before proceeding
```

### ❌ Don't Skip Reviews

Always review code before committing:

**Wrong:**
```
Commit everything without showing me.
```

**Right:**
```
Show me the complete implementation. I'll review it before we commit.
```

---

## 📖 Example: Full Feature Development

### Scenario: Build a Blog API

**You:**
```
/architect

Build a complete blog API with:
- Posts (CRUD, pagination, search)
- Comments (nested, moderation)
- Tags (many-to-many with posts)
- Authentication (JWT)
- Authorization (role-based)
```

**Architect Agent:**
```markdown
## Architecture Plan

I'll build this in 5 phases:

1. **Authentication** (~45 min)
2. **Posts** (~60 min)
3. **Comments** (~45 min)
4. **Tags** (~30 min)
5. **Integration & E2E Testing** (~30 min)

**Total estimated time: ~3.5 hours**

**Phase 1: Authentication**

Modules:
- User entity (id, email, password, role)
- Auth service (register, login, JWT)
- Guards (JWT, Role-based)

**Shall I proceed with Phase 1?**
```

**You:**
```
Yes, proceed. But add support for email verification.
```

**Architect Agent:**
```markdown
✅ Updated plan: Adding email verification to Phase 1

This will add:
- Email verification token to User entity
- Send verification email on registration
- Verify email endpoint

**Proceeding with Phase 1...**

Delegating to Module Design Agent...
```

*[30 minutes of autonomous work with real-time updates]*

**Architect Agent:**
```markdown
## Phase 1 Complete: Authentication ✅

**Summary:**
- ✅ User entity with email verification
- ✅ Registration with email sending
- ✅ Login with JWT
- ✅ Email verification endpoint
- ✅ JWT and Role guards
- ✅ 18 unit tests (100% passing)
- ✅ 12 E2E tests (100% passing)
- ✅ 96.2% code coverage

**Files created:** 12
**Lines of code:** 847
**Time taken:** 32 minutes

**Shall I proceed with Phase 2: Posts?**
```

**You:**
```
Let me review the email verification implementation first.
```

**Architect Agent:**
```markdown
## Email Verification Implementation

### User Entity

```typescript
@Entity()
export class User {
  // ... other fields

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  emailVerificationToken: string;
}
```

### AuthService.register()

```typescript
async register(dto: RegisterDto): Promise<User> {
  // Hash password
  const hashedPassword = await argon2.hash(dto.password);

  // Generate verification token
  const verificationToken = crypto.randomBytes(32).toString('hex');

  // Create user
  const user = this.userRepository.create({
    email: dto.email,
    password: hashedPassword,
    emailVerificationToken: verificationToken,
    emailVerified: false,
  });

  await this.userRepository.save(user);

  // Send verification email
  await this.emailService.sendVerificationEmail(
    user.email,
    verificationToken
  );

  return user;
}
```

### AuthController.verifyEmail()

```typescript
@Post('verify-email')
async verifyEmail(@Body() dto: VerifyEmailDto) {
  return this.authService.verifyEmail(dto.token);
}
```

**Would you like to see the email service implementation?**
```

**You:**
```
Yes, show me the email service.
```

*[Agent shows email service implementation]*

**You:**
```
Looks good! Proceed with Phase 2.
```

*[Process continues for all 5 phases with full visibility and control]*

---

## 🎓 Summary

**Interactive autonomous development means:**

1. ✅ **You're in control** - Start, stop, guide at any time
2. ✅ **Full visibility** - See everything happening in real-time
3. ✅ **Long-running autonomy** - Agents work for hours if needed
4. ✅ **Review points** - Approve before each phase
5. ✅ **Quality assurance** - Continuous testing and validation
6. ✅ **Learning opportunity** - Ask questions, understand decisions

**This is NOT:**
- ❌ A black-box script that runs without your knowledge
- ❌ Fully automated without human oversight
- ❌ A replacement for code review

**This IS:**
- ✅ Pair programming with an AI team
- ✅ Autonomous execution with human guidance
- ✅ Accelerated development with maintained quality

---

**Use the agents interactively in Claude Code UI, not the auto-dev.sh script, for the best developer experience!**
