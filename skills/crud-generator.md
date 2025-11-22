# CRUD Generator Skill

## Description

A custom skill for rapidly generating complete CRUD (Create, Read, Update, Delete) modules in NestJS with all necessary components following best practices.

## Usage

```
@crud-generator generate [entity-name] [options]
```

## Options

- `--auth` - Include authentication guards
- `--ownership` - Include ownership guards
- `--soft-delete` - Implement soft deletes
- `--pagination` - Add pagination support
- `--search` - Add search functionality
- `--swagger` - Include Swagger documentation (default: true)

## Example

```bash
@crud-generator generate Post --auth --ownership --soft-delete --pagination
```

## Generated Structure

```
src/posts/
├── posts.module.ts
├── posts.controller.ts
├── posts.service.ts
├── posts.controller.spec.ts
├── posts.service.spec.ts
├── entities/
│   └── post.entity.ts
├── dto/
│   ├── create-post.dto.ts
│   ├── update-post.dto.ts
│   └── post-response.dto.ts
├── interfaces/
│   └── posts-service.interface.ts
├── repositories/
│   └── posts.repository.ts
└── guards/
    └── post-ownership.guard.ts
```

## Implementation

This skill orchestrates multiple agents:

1. **module-design-agent**: Creates module structure
2. **repository-agent**: Creates entity and repository
3. **service-agent**: Creates service with interface
4. **controller-agent**: Creates controller with DTOs
5. **security-agent**: Creates guards (if --auth or --ownership)
6. **testing-agent**: Creates unit tests
7. **validation-agent**: Validates the generated code

## Template Variables

The skill uses the following variables that can be customized:

- `{{EntityName}}` - PascalCase entity name (e.g., Post)
- `{{entityName}}` - camelCase entity name (e.g., post)
- `{{entity-name}}` - kebab-case entity name (e.g., post)
- `{{ENTITY_NAME}}` - UPPER_SNAKE_CASE entity name (e.g., POST)

## Configuration

Create a `.claude/skills/crud-config.json` file to customize defaults:

```json
{
  "defaultAuth": true,
  "defaultPagination": true,
  "defaultSoftDelete": true,
  "testCoverage": 80,
  "includeSwagger": true,
  "includeInterfaces": true
}
```

## Workflow

### Step 1: Validate Input

```typescript
// Validate entity name
if (!isValidEntityName(entityName)) {
  throw new Error('Invalid entity name. Use PascalCase (e.g., BlogPost)');
}

// Check if module already exists
if (moduleExists(entityName)) {
  throw new Error(`Module ${entityName} already exists`);
}
```

### Step 2: Generate Entity

```typescript
// Invoke repository-agent
const entity = await generateEntity({
  name: entityName,
  softDelete: options.softDelete,
  timestamps: true,
  fields: [
    { name: 'title', type: 'string', required: true },
    { name: 'content', type: 'text', required: true },
    { name: 'status', type: 'enum', values: ['draft', 'published'], default: 'draft' },
  ],
});
```

### Step 3: Generate Service

```typescript
// Invoke service-agent
const service = await generateService({
  name: `${entityName}Service`,
  interface: `I${entityName}Service`,
  methods: [
    'create',
    'findAll',
    'findOne',
    'update',
    'remove',
  ],
  pagination: options.pagination,
});
```

### Step 4: Generate Controller

```typescript
// Invoke controller-agent
const controller = await generateController({
  name: `${entityName}Controller`,
  routes: [
    { method: 'POST', path: '/', handler: 'create' },
    { method: 'GET', path: '/', handler: 'findAll' },
    { method: 'GET', path: ':id', handler: 'findOne' },
    { method: 'PUT', path: ':id', handler: 'update' },
    { method: 'DELETE', path: ':id', handler: 'remove' },
  ],
  auth: options.auth,
  swagger: options.swagger,
});
```

### Step 5: Generate Tests

```typescript
// Invoke testing-agent
const tests = await generateTests({
  service: `${entityName}Service`,
  controller: `${entityName}Controller`,
  coverage: 80,
});
```

### Step 6: Validate

```typescript
// Invoke validation-agent
const validation = await validateModule({
  module: entityName,
  checkLinting: true,
  checkTests: true,
  checkCoverage: true,
});

if (!validation.passed) {
  throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
}
```

## Best Practices

The CRUD generator follows these best practices:

1. **Separation of Concerns**: Each component has a single responsibility
2. **Dependency Injection**: All dependencies are injected via constructor
3. **Interface-Based Design**: Services implement interfaces for loose coupling
4. **Comprehensive Testing**: Unit tests for all components
5. **Proper Validation**: DTOs with class-validator decorators
6. **Security**: Authentication and authorization guards
7. **Documentation**: Swagger/OpenAPI documentation
8. **Error Handling**: Proper exceptions and error responses

## Customization

You can customize the generated code by creating templates in `.claude/skills/templates/`:

- `entity.template.ts`
- `service.template.ts`
- `controller.template.ts`
- `dto.template.ts`

## Example Output

After running:
```bash
@crud-generator generate Post --auth --ownership --pagination
```

The skill generates a complete, production-ready CRUD module with:

- ✅ TypeORM entity with proper decorators
- ✅ Service with interface and business logic
- ✅ Controller with RESTful endpoints
- ✅ DTOs with validation
- ✅ Authentication and ownership guards
- ✅ Pagination support
- ✅ Swagger documentation
- ✅ Unit tests with 85%+ coverage
- ✅ Passing validation checks

## Integration with Architect Agent

The CRUD generator can be invoked by the architect-agent:

```
Architect: "Generate a complete CRUD module for BlogPost with authentication, ownership guards, and pagination."

Architect invokes: @crud-generator generate BlogPost --auth --ownership --pagination

Result: Complete BlogPost module created and validated.
```

## Future Enhancements

- [ ] Support for custom fields via interactive prompts
- [ ] Support for relationships (ManyToOne, OneToMany, ManyToMany)
- [ ] GraphQL resolver generation
- [ ] Automatic migration generation
- [ ] Support for multiple databases (MongoDB, PostgreSQL, MySQL)
- [ ] Custom validation rules
- [ ] Automatic API client generation
