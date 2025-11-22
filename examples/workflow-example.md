# Example Workflow: Building a Blog API

This document demonstrates how to use the Claude Code agent team to build a complete blog API with posts, comments, and user authentication.

## Feature Request

> "Build a blog API with user authentication, posts, and comments. Users should be able to create posts, and other users should be able to comment on posts. Include proper authentication and authorization."

## Step 1: Invoke the Architect Agent

**User:** "Build a blog API with user authentication, posts, and comments."

**Architect Agent:**

```markdown
# Task Decomposition

I'll break this down into the following tasks:

1. **Authentication System** (Security Agent)
   - User registration and login
   - JWT authentication
   - Password hashing

2. **User Module** (Module Design → Repository → Service → Controller → Testing)
   - User entity with TypeORM
   - User CRUD operations
   - User profile management

3. **Post Module** (Module Design → Repository → Service → Controller → Testing)
   - Post entity with relationships to User
   - Post CRUD operations with ownership
   - Pagination and search

4. **Comment Module** (Module Design → Repository → Service → Controller → Testing)
   - Comment entity with relationships to Post and User
   - Comment CRUD operations with ownership
   - Nested comments support

5. **Integration Testing** (E2E Test Agent)
   - Complete authentication flow
   - Post creation and retrieval flow
   - Comment creation flow

6. **Final Validation** (Validation Agent)
   - Code quality audit
   - Test coverage verification
   - Architecture validation

Let me start by delegating tasks to the appropriate agents.
```

## Step 2: Security Agent - Authentication System

**Architect Agent → Security Agent:** "Implement JWT authentication with user registration and login."

**Security Agent:**

```typescript
// Generated files:
// - src/auth/auth.module.ts
// - src/auth/auth.service.ts
// - src/auth/auth.controller.ts
// - src/auth/strategies/jwt.strategy.ts
// - src/auth/guards/jwt-auth.guard.ts
// - src/auth/guards/roles.guard.ts
// - src/auth/decorators/public.decorator.ts
// - src/auth/decorators/roles.decorator.ts
// - src/auth/decorators/current-user.decorator.ts
// - src/auth/dto/register.dto.ts
// - src/auth/dto/login.dto.ts

// Key implementations:
// ✅ JWT authentication with access and refresh tokens
// ✅ Password hashing with bcrypt
// ✅ Role-based access control (RBAC)
// ✅ Custom decorators for auth and roles
```

## Step 3: User Module

**Architect Agent → Module Design Agent:** "Create a User module structure."

**Module Design Agent:**

```typescript
// src/users/users.module.ts
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService],
})
export class UsersModule {}
```

**Architect Agent → Repository Agent:** "Create User entity and repository."

**Repository Agent:**

```typescript
// src/users/entities/user.entity.ts
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: Role, default: Role.User })
  roles: Role[];

  @OneToMany(() => Post, (post) => post.user)
  posts: Post[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

**Architect Agent → Service Agent:** "Create User service with CRUD operations."

**Service Agent:**

```typescript
// src/users/users.service.ts
@Injectable()
export class UsersService implements IUsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Implementation with validation and error handling
  }

  async findAll(paginationDto: PaginationDto): Promise<User[]> {
    // Implementation with pagination
  }

  async findOne(id: string): Promise<User> {
    // Implementation with error handling
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    // Implementation with validation
  }

  async remove(id: string): Promise<void> {
    // Implementation with soft delete
  }
}
```

**Architect Agent → Controller Agent:** "Create User controller with RESTful endpoints."

**Controller Agent:**

```typescript
// src/users/users.controller.ts
@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me/profile')
  @ApiOperation({ summary: 'Get current user profile' })
  getProfile(@CurrentUser() user: any) {
    return this.usersService.findOne(user.id);
  }

  @Get()
  @Roles(Role.Admin)
  @ApiOperation({ summary: 'Get all users (admin only)' })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.usersService.findAll(paginationDto);
  }

  // ... other endpoints
}
```

**Architect Agent → Testing Agent:** "Create tests for User module."

**Testing Agent:**

```typescript
// Generated test files:
// - src/users/users.service.spec.ts (unit tests)
// - src/users/users.controller.spec.ts (unit tests)
// - src/users/users.integration.spec.ts (integration tests)

// Test coverage: 87%
// ✅ All CRUD operations tested
// ✅ Error scenarios covered
// ✅ Validation tested
```

## Step 4: Post Module

**Architect Agent:** "Now let's create the Post module. I'll use the CRUD generator skill to speed this up."

**Architect Agent → CRUD Generator Skill:**

```bash
@crud-generator generate Post --auth --ownership --pagination --soft-delete
```

**CRUD Generator:**

```markdown
✅ Generated complete Post module:
- Post entity with User relationship
- Post service with CRUD operations
- Post controller with RESTful endpoints
- Post DTOs with validation
- Post ownership guard
- Unit and integration tests
- Test coverage: 85%
```

## Step 5: Comment Module

**Architect Agent → CRUD Generator Skill:**

```bash
@crud-generator generate Comment --auth --ownership
```

**CRUD Generator:**

```markdown
✅ Generated complete Comment module:
- Comment entity with Post and User relationships
- Comment service with nested comment support
- Comment controller with RESTful endpoints
- Comment DTOs with validation
- Comment ownership guard
- Unit and integration tests
- Test coverage: 83%
```

**Architect Agent → Service Agent:** "Add nested comment support to Comment service."

**Service Agent:**

```typescript
// Enhanced Comment service with nested comments
async findByPost(postId: string): Promise<Comment[]> {
  return this.commentRepository
    .createQueryBuilder('comment')
    .leftJoinAndSelect('comment.user', 'user')
    .leftJoinAndSelect('comment.replies', 'replies')
    .leftJoinAndSelect('replies.user', 'repliesUser')
    .where('comment.postId = :postId', { postId })
    .andWhere('comment.parentId IS NULL')
    .orderBy('comment.createdAt', 'DESC')
    .getMany();
}

async reply(commentId: string, createReplyDto: CreateReplyDto): Promise<Comment> {
  const parentComment = await this.findOne(commentId);
  
  const reply = this.commentRepository.create({
    ...createReplyDto,
    parentId: commentId,
    postId: parentComment.postId,
  });

  return this.commentRepository.save(reply);
}
```

## Step 6: Post-Generation Hook

**System:** Running post-generation hook...

```bash
🚀 Running post-generation checks...

▶ Step 1: Formatting code with Prettier
✅ Code formatted

▶ Step 2: Running ESLint
✅ Linting passed

▶ Step 3: Running TypeScript compiler
✅ Type checking passed

▶ Step 4: Running unit tests
✅ Unit tests passed

▶ Step 5: Checking test coverage
Coverage: 85%
✅ Coverage 85% meets minimum 80%

▶ Step 6: Running integration tests
✅ Integration tests passed

▶ Step 7: Validating architecture
✅ No circular dependencies found
✅ Architecture validation complete

▶ Step 8: Generating quality report
✅ Quality report generated

▶ Step 9: Invoking Validation Agent
✅ Validation request created
```

## Step 7: E2E Testing

**Architect Agent → E2E Test Agent:** "Create E2E tests for the complete blog workflow."

**E2E Test Agent:**

```typescript
// test/blog.e2e-spec.ts
describe('Blog API E2E Tests', () => {
  it('should complete full blog workflow', async () => {
    // Step 1: Register a user
    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'blogger@example.com',
        password: 'SecurePassword123!',
        name: 'Test Blogger',
      })
      .expect(201);

    // Step 2: Login
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'blogger@example.com',
        password: 'SecurePassword123!',
      })
      .expect(200);

    const authToken = loginResponse.body.access_token;

    // Step 3: Create a post
    const postResponse = await request(app.getHttpServer())
      .post('/posts')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'My First Blog Post',
        content: 'This is the content of my first blog post.',
        status: 'published',
      })
      .expect(201);

    const postId = postResponse.body.id;

    // Step 4: Register a second user
    const secondUserRegister = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'commenter@example.com',
        password: 'SecurePassword123!',
        name: 'Test Commenter',
      })
      .expect(201);

    // Step 5: Second user logs in
    const secondUserLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'commenter@example.com',
        password: 'SecurePassword123!',
      })
      .expect(200);

    const secondAuthToken = secondUserLogin.body.access_token;

    // Step 6: Second user comments on the post
    const commentResponse = await request(app.getHttpServer())
      .post(`/posts/${postId}/comments`)
      .set('Authorization', `Bearer ${secondAuthToken}`)
      .send({
        content: 'Great post! Thanks for sharing.',
      })
      .expect(201);

    const commentId = commentResponse.body.id;

    // Step 7: First user replies to the comment
    await request(app.getHttpServer())
      .post(`/comments/${commentId}/reply`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        content: 'Thanks for reading!',
      })
      .expect(201);

    // Step 8: Retrieve the post with comments
    const postWithComments = await request(app.getHttpServer())
      .get(`/posts/${postId}`)
      .expect(200);

    expect(postWithComments.body.comments).toHaveLength(1);
    expect(postWithComments.body.comments[0].replies).toHaveLength(1);
  });
});
```

**E2E Test Agent:**

```markdown
✅ E2E tests created:
- Complete authentication flow
- Post creation and retrieval
- Comment creation and nested replies
- Authorization checks
- All tests passing
```

## Step 8: Final Validation

**Architect Agent → Validation Agent:** "Perform final quality audit."

**Validation Agent:**

```markdown
# Quality Audit Report

**Date:** 2024-01-15
**Module:** Blog API (Complete)
**Auditor:** Validation Agent
**Status:** PASS ✅

---

## Summary

The Blog API has been thoroughly reviewed and meets all quality standards. All modules follow SOLID principles, test coverage exceeds 85%, and the code is production-ready.

---

## Automated Checks

### Linting: PASS ✅
### Tests: PASS ✅
- Unit Tests: PASS ✅
- Integration Tests: PASS ✅
- E2E Tests: PASS ✅
- Coverage: 86%

### Build: PASS ✅
### Circular Dependencies: PASS ✅

---

## Manual Review

### Clean Code: ✅
### SOLID Principles: ✅
### NestJS Best Practices: ✅
### Testing: ✅
### Architecture: ✅
### Security: ✅
### Performance: ✅

---

## Conclusion

The Blog API is well-architected, thoroughly tested, and follows all best practices. It is ready for deployment to production.

**Overall Score:** 94/100

---

## Sign-off

- [x] All critical issues resolved
- [x] All automated checks pass
- [x] Code meets quality standards
- [x] Ready for deployment

**Approved by:** Validation Agent
**Date:** 2024-01-15
```

## Step 9: Completion

**Architect Agent:**

```markdown
✅ **Blog API Complete!**

**Summary:**
- ✅ Authentication system with JWT
- ✅ User module with CRUD operations
- ✅ Post module with ownership and pagination
- ✅ Comment module with nested comments
- ✅ Comprehensive testing (86% coverage)
- ✅ All quality checks passed
- ✅ Production-ready

**Generated Files:**
- 45 TypeScript files
- 23 test files
- 12 DTOs
- 3 entities
- 3 modules
- 3 controllers
- 3 services

**Time Saved:** ~20 hours of manual development

**Next Steps:**
1. Review the generated code
2. Deploy to staging environment
3. Run manual QA testing
4. Deploy to production
```

## Key Takeaways

1. **Parallel Execution**: Multiple agents worked simultaneously, reducing development time.
2. **Quality Assurance**: Automated hooks and the validation agent ensured high code quality.
3. **Comprehensive Testing**: 86% test coverage with unit, integration, and E2E tests.
4. **SOLID Principles**: All code follows SOLID principles and Clean Architecture.
5. **Production-Ready**: The generated code is ready for deployment with proper authentication, authorization, and error handling.

## Estimated Time

- **Manual Development:** ~20-25 hours
- **With Claude Code Agents:** ~2-3 hours (including review and customization)
- **Time Saved:** ~85%

## Next Example

See [workflow-microservices.md](./workflow-microservices.md) for an example of building a microservices architecture with Claude Code agents.
