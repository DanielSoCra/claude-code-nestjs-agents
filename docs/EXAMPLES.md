# Interactive Development Examples

**Real-world examples of using Claude Code agents interactively for autonomous NestJS development.**

---

## Example 1: Building an Authentication Module (45 minutes)

### Step 1: Start Claude Code

```bash
cd your-nestjs-project
claude
```

### Step 2: Switch to Architect Agent

```
/architect
```

### Step 3: Describe the Feature

**You:**
```
Build a user authentication module with:
- Email/password registration
- JWT token-based login
- Password hashing with argon2
- Email verification
- Protected routes with guards
- Refresh token mechanism
```

### Step 4: Review the Plan

**Architect Agent:**
```markdown
## Architecture Plan: Authentication Module

### Phase 1: Core Authentication (25 min)
- User entity (id, email, password, emailVerified, tokens)
- AuthService (register, login, hash, verify)
- AuthController (POST /register, POST /login, POST /verify-email)
- JWT strategy and guards

### Phase 2: Refresh Tokens (10 min)
- RefreshToken entity
- Refresh token generation and validation
- POST /refresh endpoint

### Phase 3: Testing (10 min)
- Unit tests for AuthService
- E2E tests for auth flow
- Security tests

**Total estimated time: 45 minutes**

**Shall I proceed with Phase 1?**
```

**You:**
```
Yes, proceed.
```

### Step 5: Watch the Implementation

**Architect Agent:**
```markdown
## Phase 1: Core Authentication

Delegating to Module Design Agent...
```

**Module Design Agent:**
```markdown
Creating module structure:

src/auth/
├── auth.module.ts
├── auth.controller.ts
├── auth.service.ts
├── entities/
│   └── user.entity.ts
├── dto/
│   ├── register.dto.ts
│   ├── login.dto.ts
│   └── verify-email.dto.ts
├── guards/
│   └── jwt-auth.guard.ts
└── strategies/
    └── jwt.strategy.ts

Delegating to Developer Agent...
```

**Developer Agent:**
```markdown
### Creating User Entity

File: src/auth/entities/user.entity.ts

```typescript
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  emailVerificationToken: string;

  @CreateDateColumn()
  createdAt: Date;
}
```

✅ Created user.entity.ts

### Creating AuthService

File: src/auth/auth.service.ts

```typescript
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as argon2 from 'argon2';
import { User } from './entities/user.entity';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(dto: RegisterDto): Promise<User> {
    const hashedPassword = await argon2.hash(dto.password);
    const verificationToken = this.generateToken();

    const user = this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
      emailVerificationToken: verificationToken,
    });

    await this.userRepository.save(user);
    // TODO: Send verification email
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isValid = await argon2.verify(user.password, password);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    if (!user.emailVerified) {
      throw new UnauthorizedException('Email not verified');
    }

    return this.generateJWT(user);
  }

  private generateToken(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  private async generateJWT(user: User) {
    // JWT generation logic
  }
}
```

✅ Created auth.service.ts

... (continues for all files)

**All files created. Running validation...**

```bash
npm run lint
✅ 0 errors, 0 warnings

npm run build
✅ Build successful

npm test -- auth.service.spec.ts
✅ 12/12 tests passing
```

**Delegating to QA Engineer for comprehensive testing...**
```

### Step 6: Interrupt to Ask a Question

**You:**
```
Wait. Why did you use argon2 instead of bcrypt?
```

**Developer Agent:**
```markdown
## Argon2 vs Bcrypt

I chose **argon2** for the following reasons:

1. **Security**: Argon2 won the Password Hashing Competition (PHC) in 2015
2. **Memory-hard**: Resistant to GPU and ASIC attacks
3. **Modern**: Designed in 2015 vs bcrypt in 1999
4. **Recommended**: OWASP recommends argon2 for new applications

**Comparison:**

| Feature | Argon2 | Bcrypt |
|---|---|---|
| Year | 2015 | 1999 |
| Memory-hard | Yes | No |
| GPU-resistant | Yes | Moderate |
| OWASP recommended | Yes | Acceptable |
| Performance | Configurable | Fixed |

**Would you like me to switch to bcrypt instead?**
```

**You:**
```
No, argon2 is fine. Continue.
```

### Step 7: Review Phase Completion

**Architect Agent:**
```markdown
## Phase 1 Complete: Core Authentication ✅

**Summary:**
- ✅ User entity with email verification
- ✅ AuthService with register/login
- ✅ AuthController with 3 endpoints
- ✅ JWT strategy and guards
- ✅ 12 unit tests (100% passing)
- ✅ 8 E2E tests (100% passing)
- ✅ 94.7% code coverage

**Files created:** 9
**Lines of code:** 542
**Time taken:** 23 minutes

**Next Phase: Refresh Tokens**

This will add:
- RefreshToken entity
- Token rotation mechanism
- POST /auth/refresh endpoint

**Estimated time: 10 minutes**

**Shall I proceed with Phase 2?**
```

**You:**
```
Yes, proceed.
```

### Step 8: Final Review

**Architect Agent:**
```markdown
## All Phases Complete: Authentication Module ✅

**Final Summary:**

### Phase 1: Core Authentication ✅
- User entity, AuthService, AuthController
- JWT authentication
- Email verification
- Time: 23 minutes

### Phase 2: Refresh Tokens ✅
- RefreshToken entity
- Token rotation
- Refresh endpoint
- Time: 9 minutes

### Phase 3: Testing ✅
- 18 unit tests
- 12 E2E tests
- Security tests
- Time: 8 minutes

**Total Stats:**
- **Files created:** 14
- **Lines of code:** 847
- **Tests:** 30 (100% passing)
- **Coverage:** 96.2%
- **Time taken:** 40 minutes

**Quality Gates:**
- ✅ ESLint: 0 errors
- ✅ TypeScript: No type errors
- ✅ Build: Success
- ✅ Tests: 30/30 passing
- ✅ Coverage: 96.2% (target: 80%)
- ✅ Security: No vulnerabilities

**Ready to commit! ✅**

**Shall I create a commit with a semantic message?**
```

**You:**
```
Yes, commit it.
```

**Architect Agent:**
```bash
git add src/auth test/auth.e2e-spec.ts
git commit -m "feat(auth): implement JWT authentication with email verification

- Add User entity with email verification
- Implement registration and login endpoints
- Use argon2 for password hashing
- Add JWT guards for protected routes
- Add refresh token mechanism
- Add comprehensive unit and E2E tests
- 96.2% code coverage
- All validation gates passed"

✅ Committed successfully!
```

---

## Example 2: Adding a Feature to Existing Module (20 minutes)

### Scenario: Add Password Reset to Auth Module

**You:**
```
/architect

Add password reset functionality to the existing auth module:
- POST /auth/forgot-password (sends reset email)
- POST /auth/reset-password (resets password with token)
- Token expires after 1 hour
```

**Architect Agent:**
```markdown
## Architecture Plan: Password Reset

### Research Phase

Analyzing existing auth module...

Found:
- User entity in src/auth/entities/user.entity.ts
- AuthService in src/auth/auth.service.ts
- AuthController in src/auth/auth.controller.ts
- Email service available

### Implementation Plan

**Phase 1: Database Changes (5 min)**
- Add passwordResetToken and passwordResetExpires to User entity
- Create migration

**Phase 2: Service Logic (10 min)**
- Add forgotPassword() method to AuthService
- Add resetPassword() method to AuthService
- Add token generation and validation

**Phase 3: Controller Endpoints (5 min)**
- Add POST /auth/forgot-password endpoint
- Add POST /auth/reset-password endpoint

**Total estimated time: 20 minutes**

**Shall I proceed?**
```

**You:**
```
Yes, proceed.
```

**Architect Agent:**
```markdown
## Phase 1: Database Changes

Updating User entity...

```typescript
@Entity('users')
export class User {
  // ... existing fields

  @Column({ nullable: true })
  passwordResetToken: string;

  @Column({ nullable: true })
  passwordResetExpires: Date;
}
```

✅ Updated user.entity.ts

Creating migration...

```bash
npm run migration:generate -- -n AddPasswordReset
```

✅ Migration created

Running migration...

```bash
npm run migration:run
```

✅ Migration applied

**Phase 1 complete! ✅**

Proceeding to Phase 2...
```

*[Continues autonomously through all phases]*

**Architect Agent:**
```markdown
## All Phases Complete: Password Reset ✅

**Summary:**
- ✅ Updated User entity with reset fields
- ✅ Added forgotPassword() and resetPassword() methods
- ✅ Added 2 new endpoints
- ✅ 8 new unit tests (100% passing)
- ✅ 4 new E2E tests (100% passing)

**Files modified:** 3
**Files created:** 2
**Lines added:** 187
**Time taken:** 18 minutes

**Ready to commit! ✅**
```

---

## Example 3: Refactoring with LSP (15 minutes)

### Scenario: Extract Email Service from AuthService

**You:**
```
/lsp-refactor

The AuthService is doing too much. Extract all email-related logic into a separate EmailService.
```

**LSP Refactor Agent:**
```markdown
## Refactoring Plan: Extract EmailService

### Analysis (using LSP)

Analyzing AuthService with `typescript_get_type_definition`...

Found email-related methods:
- sendVerificationEmail()
- sendPasswordResetEmail()
- sendWelcomeEmail()

Total: 87 lines of email logic

### Refactoring Steps

**Step 1: Create EmailService**
- Create src/common/email/email.service.ts
- Move email methods
- Add proper dependency injection

**Step 2: Update AuthService**
- Inject EmailService
- Replace email logic with service calls
- Update tests

**Step 3: Verify**
- Run tests
- Check for type errors
- Verify no broken imports

**Estimated time: 15 minutes**

**Shall I proceed?**
```

**You:**
```
Yes, proceed.
```

**LSP Refactor Agent:**
```markdown
## Step 1: Creating EmailService

Using `typescript_find_references` to understand dependencies...

Found dependencies:
- nodemailer
- User entity
- EmailTemplate interface

Creating EmailService...

File: src/common/email/email.service.ts

```typescript
import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { User } from '../../auth/entities/user.entity';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      // ... config
    });
  }

  async sendVerificationEmail(user: User, token: string): Promise<void> {
    // Moved from AuthService
  }

  async sendPasswordResetEmail(user: User, token: string): Promise<void> {
    // Moved from AuthService
  }

  async sendWelcomeEmail(user: User): Promise<void> {
    // Moved from AuthService
  }
}
```

✅ Created email.service.ts

## Step 2: Updating AuthService

Using `typescript_rename_symbol` to safely refactor...

```typescript
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly emailService: EmailService, // Added
  ) {}

  async register(dto: RegisterDto): Promise<User> {
    // ... user creation logic

    // Before: await this.sendVerificationEmail(user, token);
    // After:
    await this.emailService.sendVerificationEmail(user, token);

    return user;
  }
}
```

Using `typescript_find_references` to find all email method calls...

Found 7 references. Updating all...

✅ Updated all references

## Step 3: Verification

Running TypeScript diagnostics...

```bash
typescript_get_diagnostics()
```

✅ No type errors

Running tests...

```bash
npm test -- auth.service.spec.ts
```

✅ 12/12 tests passing

Running build...

```bash
npm run build
```

✅ Build successful

## Refactoring Complete! ✅

**Summary:**
- ✅ Created EmailService (87 lines)
- ✅ Updated AuthService (removed 87 lines, added 3 lines)
- ✅ Updated 7 method calls
- ✅ Updated imports automatically
- ✅ All tests passing
- ✅ No type errors

**Net change:** +3 lines (better separation of concerns)

**Shall I commit this refactoring?**
```

**You:**
```
Yes, commit it.
```

**LSP Refactor Agent:**
```bash
git add src/auth/auth.service.ts src/common/email/
git commit -m "refactor(auth): extract email logic into EmailService

- Create EmailService for email operations
- Move email methods from AuthService
- Update all references using LSP
- Improve separation of concerns
- All tests passing
- No breaking changes"

✅ Committed successfully!
```

---

## Example 4: Debugging and Fixing (10 minutes)

### Scenario: Tests Failing After Deployment

**You:**
```
/qa-engineer

The auth E2E tests are failing in CI but passing locally. Investigate and fix.
```

**QA Engineer:**
```markdown
## Investigation: E2E Test Failures

### Step 1: Analyzing CI Logs

Reading CI logs...

Found error:
```
Error: connect ECONNREFUSED 127.0.0.1:5432
    at TCPConnectWrap.afterConnect [as oncomplete]
```

**Diagnosis:** Database connection issue in CI environment

### Step 2: Comparing Environments

**Local:**
- PostgreSQL running on localhost:5432
- .env file with DATABASE_URL

**CI:**
- PostgreSQL running in Docker service
- Environment variables set differently

**Root cause:** Test configuration not using CI database URL

### Step 3: Fix

Updating test configuration...

File: test/setup.ts

```typescript
// Before
const databaseUrl = 'postgresql://localhost:5432/test';

// After
const databaseUrl = process.env.CI
  ? process.env.DATABASE_URL
  : 'postgresql://localhost:5432/test';
```

✅ Updated test/setup.ts

### Step 4: Verification

Running tests locally...

```bash
npm run test:e2e
```

✅ 12/12 tests passing

Simulating CI environment...

```bash
CI=true DATABASE_URL=postgresql://ci-db:5432/test npm run test:e2e
```

✅ 12/12 tests passing

## Fix Complete! ✅

**Summary:**
- ✅ Identified root cause (database connection)
- ✅ Fixed test configuration
- ✅ Verified in both environments
- ✅ All tests passing

**Shall I commit the fix?**
```

**You:**
```
Yes, commit and push.
```

**QA Engineer:**
```bash
git add test/setup.ts
git commit -m "fix(test): use CI database URL in E2E tests

- Check for CI environment variable
- Use DATABASE_URL from environment in CI
- Fixes ECONNREFUSED error in CI
- Tests passing in both local and CI"

git push

✅ Committed and pushed!
```

---

## Example 5: Multi-Phase Feature (2 hours)

### Scenario: Build a Complete Blog API

**You:**
```
/architect

Build a complete blog API with:
- Posts (CRUD, pagination, search, drafts)
- Comments (nested, moderation)
- Tags (many-to-many with posts)
- Categories (hierarchical)
- Authentication (already exists)
- Authorization (role-based: admin, author, reader)
```

**Architect Agent:**
```markdown
## Architecture Plan: Blog API

### Research Phase

Analyzing existing codebase...

Found:
- Auth module (User, JWT, guards)
- Database: PostgreSQL with TypeORM
- Testing: Jest + Supertest

### Implementation Plan

**Phase 1: Authorization (20 min)**
- Add role field to User entity
- Create role-based guards
- Update auth module

**Phase 2: Posts (45 min)**
- Post entity (title, content, status, author)
- PostService (CRUD, pagination, search)
- PostController (REST endpoints)
- Ownership guards

**Phase 3: Categories (25 min)**
- Category entity (hierarchical)
- CategoryService
- CategoryController

**Phase 4: Tags (20 min)**
- Tag entity
- Many-to-many with posts
- TagService and TagController

**Phase 5: Comments (35 min)**
- Comment entity (nested)
- CommentService (with moderation)
- CommentController

**Phase 6: Integration & Testing (15 min)**
- Integration tests
- E2E tests for complete flows
- Performance testing

**Total estimated time: 2 hours 40 minutes**

**Shall I proceed with Phase 1?**
```

**You:**
```
Yes, proceed. But let's do this incrementally - ask for approval after each phase.
```

**Architect Agent:**
```markdown
✅ Understood: Will ask for approval after each phase.

## Phase 1: Authorization

Delegating to Module Design Agent...
```

*[20 minutes of autonomous work]*

**Architect Agent:**
```markdown
## Phase 1 Complete: Authorization ✅

**Summary:**
- ✅ Added role enum (ADMIN, AUTHOR, READER)
- ✅ Updated User entity with role field
- ✅ Created RolesGuard
- ✅ Created @Roles() decorator
- ✅ Migration applied
- ✅ 8 unit tests (100% passing)
- ✅ 6 E2E tests (100% passing)

**Files created:** 4
**Files modified:** 2
**Time taken:** 18 minutes

**Next Phase: Posts**

**Shall I proceed with Phase 2?**
```

**You:**
```
Yes, proceed.
```

*[45 minutes of autonomous work]*

**Architect Agent:**
```markdown
## Phase 2 Complete: Posts ✅

**Summary:**
- ✅ Post entity with status (DRAFT, PUBLISHED)
- ✅ PostService with pagination and search
- ✅ PostController with 7 endpoints
- ✅ Ownership guards (only author can edit)
- ✅ 24 unit tests (100% passing)
- ✅ 18 E2E tests (100% passing)

**Files created:** 12
**Time taken:** 42 minutes

**Next Phase: Categories**

**Shall I proceed with Phase 3?**
```

**You:**
```
Wait, show me the search implementation for posts.
```

**Architect Agent:**
```markdown
## Post Search Implementation

File: src/posts/posts.service.ts

```typescript
async search(query: string, page = 1, limit = 10): Promise<PaginatedResult<Post>> {
  const qb = this.postRepository
    .createQueryBuilder('post')
    .where('post.status = :status', { status: PostStatus.PUBLISHED })
    .andWhere(
      new Brackets((qb) => {
        qb.where('post.title ILIKE :query', { query: `%${query}%` })
          .orWhere('post.content ILIKE :query', { query: `%${query}%` });
      })
    )
    .orderBy('post.createdAt', 'DESC')
    .skip((page - 1) * limit)
    .take(limit);

  const [items, total] = await qb.getManyAndCount();

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
```

**Features:**
- Full-text search on title and content
- Case-insensitive (ILIKE)
- Only searches published posts
- Pagination support
- Returns total count for UI

**Would you like me to add full-text search with PostgreSQL's tsvector instead?**
```

**You:**
```
No, this is fine for now. We can optimize later. Continue with Phase 3.
```

*[Process continues for all 6 phases]*

**Architect Agent:**
```markdown
## All Phases Complete: Blog API ✅

**Final Summary:**

### Completed Phases
1. ✅ Authorization (18 min)
2. ✅ Posts (42 min)
3. ✅ Categories (23 min)
4. ✅ Tags (19 min)
5. ✅ Comments (33 min)
6. ✅ Integration & Testing (12 min)

**Total Stats:**
- **Files created:** 47
- **Lines of code:** 3,284
- **Unit tests:** 87 (100% passing)
- **E2E tests:** 64 (100% passing)
- **Coverage:** 94.8%
- **Time taken:** 2 hours 27 minutes

**Quality Gates:**
- ✅ ESLint: 0 errors
- ✅ TypeScript: No type errors
- ✅ Build: Success
- ✅ Tests: 151/151 passing
- ✅ Coverage: 94.8% (target: 80%)
- ✅ Security: No vulnerabilities
- ✅ Performance: All endpoints < 100ms

**API Endpoints:** 32
**Database Tables:** 7
**Migrations:** 6

**Ready to commit! ✅**

**Shall I create a commit?**
```

**You:**
```
Yes, commit it.
```

---

## Key Takeaways

### 1. Interactive Control

You maintain full control throughout:
- ✅ See everything in real-time
- ✅ Interrupt at any time
- ✅ Ask questions
- ✅ Request changes
- ✅ Review before committing

### 2. Autonomous Execution

Agents work autonomously for extended periods:
- ✅ 45 minutes for auth module
- ✅ 2+ hours for blog API
- ✅ Continuous testing and validation
- ✅ Self-correction on errors

### 3. Quality Assurance

Built-in quality gates:
- ✅ Linting
- ✅ Type checking
- ✅ Testing (unit, integration, E2E)
- ✅ Code coverage
- ✅ Security scanning

### 4. Transparency

Always know what's happening:
- ✅ Progress updates
- ✅ Time estimates
- ✅ File creation notifications
- ✅ Test results
- ✅ Validation reports

---

**Use these examples as templates for your own interactive development workflows!**
