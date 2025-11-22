# Quick Reference - Claude Code NestJS Agents

## Installation Commands

### Install Agents (macOS/Linux)
```bash
mkdir -p ~/.claude/agents
cp -r agents/* ~/.claude/agents/
```

### Install Agents (Windows)
```bash
mkdir %USERPROFILE%\.claude\agents
xcopy /E /I agents %USERPROFILE%\.claude\agents
```

### Install Skills (macOS/Linux)
```bash
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/
```

### Install Skills (Windows)
```bash
mkdir %USERPROFILE%\.claude\skills
xcopy /E /I skills %USERPROFILE%\.claude\skills
```

### Install Hooks (macOS/Linux)
```bash
mkdir -p ~/.claude/hooks
cp hooks/* ~/.claude/hooks/
```

### Install Hooks (Windows)
```bash
mkdir %USERPROFILE%\.claude\hooks
copy hooks\* %USERPROFILE%\.claude\hooks\
```

## Agent Invocation

### Architect Agent (Start Here!)
```
@architect-agent Build a [feature description]
```

**Example:**
```
@architect-agent Build a blog API with user authentication, posts, and comments.
```

### Module Design Agent
```
@module-design-agent Create a [ModuleName] module with [requirements]
```

**Example:**
```
@module-design-agent Create a Users module with authentication support.
```

### Controller Agent
```
@controller-agent Create a [EntityName] controller with [endpoints]
```

**Example:**
```
@controller-agent Create a Posts controller with CRUD endpoints and Swagger documentation.
```

### Service Agent
```
@service-agent Create a [EntityName] service with [business logic]
```

**Example:**
```
@service-agent Create a Posts service with CRUD operations and the Strategy pattern for content filtering.
```

### Repository Agent
```
@repository-agent Create a [EntityName] entity with [relationships]
```

**Example:**
```
@repository-agent Create a Post entity with relationships to User and Comment.
```

### Testing Agent
```
@testing-agent Create tests for [module/component]
```

**Example:**
```
@testing-agent Create comprehensive unit and integration tests for the Posts module.
```

### E2E Test Agent
```
@e2e-test-agent Create E2E tests for [workflow]
```

**Example:**
```
@e2e-test-agent Create E2E tests for the blog workflow: register → login → create post → comment.
```

### Security Agent
```
@security-agent Implement [security feature]
```

**Example:**
```
@security-agent Implement JWT authentication with refresh tokens and role-based access control.
```

### Validation Agent
```
@validation-agent Perform quality audit on [module/component]
```

**Example:**
```
@validation-agent Perform a comprehensive quality audit of the Posts module.
```

## Skill Invocation

### CRUD Generator
```
@crud-generator generate [EntityName] [options]
```

**Options:**
- `--auth`: Add authentication
- `--ownership`: Add ownership checks
- `--pagination`: Add pagination support
- `--soft-delete`: Add soft delete support

**Example:**
```
@crud-generator generate Product --auth --ownership --pagination --soft-delete
```

### Design Pattern Implementer
```
@design-pattern implement [pattern-name] [context]
```

**Patterns:**
- `strategy`: Strategy pattern
- `factory`: Factory pattern
- `repository`: Repository pattern
- `observer`: Observer pattern
- `decorator`: Decorator pattern

**Example:**
```
@design-pattern implement strategy payment-processing
```

## Common Workflows

### 1. New Feature (Recommended)
```
@architect-agent Build a [feature description]
```
The Architect will handle everything!

### 2. Quick CRUD Module
```
@crud-generator generate [EntityName] --auth --ownership --pagination
```

### 3. Add Authentication
```
@security-agent Implement JWT authentication with role-based access control
```

### 4. Add Tests
```
@testing-agent Create comprehensive tests for [module]
```

### 5. Quality Check
```
@validation-agent Perform quality audit on [module]
```

## Project Setup

### 1. Create NestJS Project
```bash
nest new my-project
cd my-project
```

### 2. Install Dependencies
```bash
npm install @nestjs/typeorm typeorm pg @nestjs/config @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer @nestjs/swagger
npm install -D @types/passport-jwt @types/bcrypt
```

### 3. Copy Project Constitution
```bash
cp path/to/templates/CLAUDE.md ./CLAUDE.md
```

### 4. Set Up Database
```bash
cp path/to/.env.example ./.env
docker-compose up -d
```

### 5. Start Development
```bash
npm run start:dev
```

## Testing Commands

### Run All Tests
```bash
npm run test
```

### Run Tests with Coverage
```bash
npm run test:cov
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

## Code Quality Commands

### Lint Code
```bash
npm run lint
```

### Fix Linting Issues
```bash
npm run lint -- --fix
```

### Format Code
```bash
npm run format
```

### Type Check
```bash
npm run build
```

## Database Commands

### Run Migrations
```bash
npm run typeorm:migration:run
```

### Revert Migration
```bash
npm run typeorm:migration:revert
```

### Generate Migration
```bash
npm run typeorm:migration:generate -- -n MigrationName
```

### Create Migration
```bash
npm run typeorm:migration:create -- -n MigrationName
```

## Docker Commands

### Start Database
```bash
docker-compose up -d
```

### Stop Database
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f
```

### Reset Database
```bash
docker-compose down -v
docker-compose up -d
```

## Git Workflow

### Create Feature Branch
```bash
git checkout -b feature/your-feature
```

### Commit Changes
```bash
git add .
git commit -m "Your commit message"
```

### Push to Remote
```bash
git push origin feature/your-feature
```

### Create Pull Request
Use GitHub/GitLab UI

## Environment Variables

### Required Variables
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=user
DATABASE_PASSWORD=password
DATABASE_NAME=dbname
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
ALLOWED_ORIGINS=http://localhost:3000
```

## Troubleshooting

### Tests Failing
```bash
npm run test:cov
```
Review coverage and fix failing tests.

### Linting Errors
```bash
npm run lint -- --fix
```

### Type Errors
```bash
npm run build
```
Fix TypeScript errors.

### Database Connection Issues
1. Check `.env` file
2. Ensure database is running: `docker-compose up -d`
3. Check database credentials

### Agent Not Found
Ensure agents are installed in `~/.claude/agents/`

### Hook Not Running
Ensure hooks are installed in `~/.claude/hooks/`

## Best Practices

1. **Always start with Architect Agent** for new features
2. **Use CRUD generator** for simple CRUD operations
3. **Review generated code** before committing
4. **Run tests** after generation
5. **Check test coverage** (minimum 80%)
6. **Follow SOLID principles**
7. **Use descriptive names**
8. **Keep CLAUDE.md updated**
9. **Trust the validation agent**
10. **Iterate incrementally**

## File Locations

- **Agents**: `~/.claude/agents/`
- **Skills**: `~/.claude/skills/`
- **Hooks**: `~/.claude/hooks/`
- **Project Constitution**: `./CLAUDE.md`
- **Environment Variables**: `./.env`

## Documentation

- **Getting Started**: `docs/GETTING_STARTED.md`
- **Agent Reference**: `docs/AGENT_REFERENCE.md`
- **Workflow Example**: `examples/workflow-example.md`
- **Project Summary**: `PROJECT_SUMMARY.md`
- **README**: `README.md`

## Support

- **GitHub Issues**: [Repository Issues](https://github.com/your-username/claude-code-nestjs-agents/issues)
- **Documentation**: See `docs/` directory
- **Examples**: See `examples/` directory

## Quick Tips

💡 **Tip 1**: Start with the Architect Agent for best results  
💡 **Tip 2**: Use the CRUD generator for rapid prototyping  
💡 **Tip 3**: Trust the post-generation hook for quality assurance  
💡 **Tip 4**: Review the validation agent's report carefully  
💡 **Tip 5**: Keep your CLAUDE.md file updated with project-specific conventions  

## Version

**Current Version**: 1.0.0  
**Last Updated**: 2024-01-15

---

**Need more help?** Check the [Getting Started Guide](docs/GETTING_STARTED.md) or [Agent Reference](docs/AGENT_REFERENCE.md).
