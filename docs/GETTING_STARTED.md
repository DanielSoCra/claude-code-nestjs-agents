# Getting Started with Claude Code for NestJS

This guide will walk you through setting up and using the Claude Code agent team for autonomous NestJS development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher): [Download](https://nodejs.org/)
- **NestJS CLI**: Install with `npm install -g @nestjs/cli`
- **Docker**: [Download](https://www.docker.com/) (for running PostgreSQL)
- **Claude Code**: [Sign up](https://code.claude.com/)
- **Git**: [Download](https://git-scm.com/)

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/claude-code-nestjs-agents.git
cd claude-code-nestjs-agents
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Set Up Claude Code

### 3.1 Install Agents

Copy the agent configurations to your Claude Code agents directory:

```bash
# On macOS/Linux
mkdir -p ~/.claude/agents
cp -r agents/* ~/.claude/agents/

# On Windows
mkdir %USERPROFILE%\.claude\agents
xcopy /E /I agents %USERPROFILE%\.claude\agents
```

### 3.2 Install Skills

Copy the custom skills to your Claude Code skills directory:

```bash
# On macOS/Linux
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/

# On Windows
mkdir %USERPROFILE%\.claude\skills
xcopy /E /I skills %USERPROFILE%\.claude\skills
```

### 3.3 Configure Hooks

Set up the automation hooks:

```bash
# On macOS/Linux
mkdir -p ~/.claude/hooks
cp hooks/pre-commit.md ~/.claude/hooks/
cp hooks/post-generation.md ~/.claude/hooks/

# On Windows
mkdir %USERPROFILE%\.claude\hooks
copy hooks\pre-commit.md %USERPROFILE%\.claude\hooks\
copy hooks\post-generation.md %USERPROFILE%\.claude\hooks\
```

## Step 4: Create a New NestJS Project

### 4.1 Generate Project

```bash
nest new my-project
cd my-project
```

### 4.2 Install Required Dependencies

```bash
npm install @nestjs/typeorm typeorm pg @nestjs/config @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer @nestjs/swagger
npm install -D @types/passport-jwt @types/bcrypt
```

### 4.3 Copy Project Constitution

Copy the `CLAUDE.md` template to your project root:

```bash
cp ../templates/CLAUDE.md ./CLAUDE.md
```

Edit the `CLAUDE.md` file to customize it for your project.

## Step 5: Set Up the Database

### 5.1 Create Environment File

Create a `.env` file in your project root:

```bash
cp ../templates/.env.example ./.env
```

Edit the `.env` file with your database credentials.

### 5.2 Start PostgreSQL with Docker

```bash
docker-compose up -d
```

### 5.3 Configure TypeORM

Create a `ormconfig.ts` file in your project root:

```typescript
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const getTypeOrmConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get('DATABASE_HOST'),
  port: configService.get('DATABASE_PORT'),
  username: configService.get('DATABASE_USER'),
  password: configService.get('DATABASE_PASSWORD'),
  database: configService.get('DATABASE_NAME'),
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: false,
  migrations: [__dirname + '/database/migrations/**/*{.ts,.js}'],
  migrationsRun: true,
});
```

Update your `app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getTypeOrmConfig } from './ormconfig';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getTypeOrmConfig(configService),
    }),
  ],
})
export class AppModule {}
```

## Step 6: Start Using Claude Code

### 6.1 Open Claude Code

Open Claude Code and navigate to your project directory.

### 6.2 Invoke the Architect Agent

In Claude Code, type:

```
@architect-agent I want to build a blog API with user authentication, posts, and comments.
```

### 6.3 Follow the Workflow

The Architect Agent will:

1. **Decompose the task** into smaller subtasks
2. **Delegate tasks** to specialized worker agents
3. **Monitor progress** and integrate results
4. **Run quality checks** via the post-generation hook
5. **Invoke the Validation Agent** for final review
6. **Report completion** with a summary

### 6.4 Review the Generated Code

After the agents complete their work, review the generated code:

```bash
# Check the generated modules
ls -la src/

# Run tests
npm run test

# Check test coverage
npm run test:cov

# Start the application
npm run start:dev
```

### 6.5 Access API Documentation

Once the application is running, access the Swagger documentation:

```
http://localhost:3000/api/docs
```

## Step 7: Using Custom Skills

### 7.1 CRUD Generator

To quickly generate a CRUD module:

```
@crud-generator generate Product --auth --ownership --pagination --soft-delete
```

This will generate:
- Product entity
- Product service with CRUD operations
- Product controller with RESTful endpoints
- Product DTOs with validation
- Ownership guard
- Unit and integration tests

### 7.2 Design Pattern Implementer

To implement a design pattern:

```
@design-pattern implement strategy payment-processing
```

This will generate:
- Strategy interface
- Concrete strategy implementations
- Context class
- Usage examples
- Tests

## Step 8: Understanding the Workflow

### Task Decomposition

When you give a high-level request to the Architect Agent, it decomposes the task into smaller, manageable subtasks:

```
Feature: Blog API
├── Authentication System (Security Agent)
├── User Module
│   ├── Module Structure (Module Design Agent)
│   ├── Entity & Repository (Repository Agent)
│   ├── Service (Service Agent)
│   ├── Controller (Controller Agent)
│   └── Tests (Testing Agent)
├── Post Module (similar structure)
├── Comment Module (similar structure)
├── E2E Tests (E2E Test Agent)
└── Final Validation (Validation Agent)
```

### Agent Delegation

The Architect Agent delegates tasks to specialized agents based on their expertise:

- **Module Design Agent**: Creates the module structure
- **Repository Agent**: Creates entities and repositories
- **Service Agent**: Implements business logic with SOLID principles
- **Controller Agent**: Creates RESTful endpoints
- **Testing Agent**: Writes unit and integration tests
- **E2E Test Agent**: Writes end-to-end tests
- **Security Agent**: Implements authentication and authorization
- **Validation Agent**: Performs final quality audit

### Parallel Execution

Worker agents execute their tasks in parallel, significantly reducing development time.

### Quality Assurance

After code generation, the post-generation hook automatically runs:

1. Code formatting (Prettier)
2. Linting (ESLint)
3. Type checking (TypeScript)
4. Unit tests
5. Integration tests
6. Test coverage check (minimum 80%)
7. Architecture validation (circular dependencies)
8. Quality report generation

### Final Validation

The Validation Agent performs a comprehensive audit:

- Code quality
- SOLID principles adherence
- NestJS best practices
- Testing coverage
- Security best practices
- Performance considerations

## Step 9: Common Workflows

### Creating a New Feature

```
@architect-agent Create a notification system with email and SMS support using the Strategy pattern.
```

### Adding Authentication to a Module

```
@security-agent Add JWT authentication and role-based access control to the Products module.
```

### Implementing a Design Pattern

```
@design-pattern implement factory notification-service
```

### Generating Tests

```
@testing-agent Generate comprehensive unit and integration tests for the Orders module.
```

### Running E2E Tests

```
@e2e-test-agent Create E2E tests for the checkout flow: add to cart → apply coupon → complete payment.
```

## Step 10: Best Practices

### 1. Start with the Architect

Always start with the `@architect-agent` for new features. It will orchestrate the entire workflow.

### 2. Use Skills for Common Patterns

Leverage the `crud-generator` and `design-pattern-implementer` skills to accelerate development.

### 3. Trust the Automation

The post-generation hook and validation agent are designed to maintain high quality. Don't bypass them.

### 4. Review Before Committing

Always review the generated code before committing. The agents are highly capable, but human oversight is valuable.

### 5. Iterate Incrementally

Start with a simple feature and gradually add complexity. The agents work best with clear, incremental requests.

### 6. Provide Context

The more context you provide in your requests, the better the results. Reference the `CLAUDE.md` file for project-specific guidelines.

### 7. Use Descriptive Names

When generating modules, use descriptive names that reflect the domain (e.g., `Order`, `Product`, `Customer`).

### 8. Follow the Testing Pyramid

Maintain the testing pyramid: 70% unit tests, 20% integration tests, 10% E2E tests.

### 9. Keep CLAUDE.md Updated

As your project evolves, update the `CLAUDE.md` file with new conventions and patterns.

### 10. Monitor Test Coverage

Ensure test coverage stays above 80%. The validation agent will flag coverage issues.

## Step 11: Troubleshooting

### Issue: Agents Not Found

**Solution:** Ensure agents are installed in the correct directory (`~/.claude/agents`).

### Issue: Post-Generation Hook Not Running

**Solution:** Check that the hook is installed in `~/.claude/hooks/post-generation.md` and has the correct permissions.

### Issue: Tests Failing

**Solution:** Run `npm run test:cov` to see detailed test results and coverage. Fix failing tests before proceeding.

### Issue: Linting Errors

**Solution:** Run `npm run lint -- --fix` to auto-fix linting issues.

### Issue: Database Connection Errors

**Solution:** Ensure PostgreSQL is running (`docker-compose up -d`) and `.env` file has correct credentials.

### Issue: Type Errors

**Solution:** Run `npm run build` to see TypeScript errors. Fix type issues before proceeding.

## Step 12: Advanced Usage

### Custom Agent Configuration

You can customize agent behavior by editing the agent configuration files in the `agents` directory.

### Creating Custom Skills

Create custom skills by adding new skill files to the `skills` directory. Follow the format of existing skills.

### Extending the Workflow

Add custom steps to the post-generation hook by editing `hooks/post-generation.md`.

### Integrating with CI/CD

Set up GitHub Actions or GitLab CI to run the same quality checks as the post-generation hook.

## Step 13: Next Steps

- **Explore Examples**: Check the `examples` directory for complete workflow examples.
- **Read Agent Documentation**: Review the `agents` directory to understand each agent's capabilities.
- **Experiment with Skills**: Try the `crud-generator` and `design-pattern-implementer` skills.
- **Join the Community**: Share your experiences and learn from others.

## Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Claude Code Documentation](https://code.claude.com/docs)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

## Support

If you encounter issues or have questions:

1. Check the [Troubleshooting](#step-11-troubleshooting) section
2. Review the [examples](../examples) directory
3. Open an issue on GitHub
4. Join the community Discord

---

**Happy Coding with Claude Code!** 🚀
