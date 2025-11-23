# Model Context Protocol (MCP) Setup Guide

**Give Claude Code "sensory" capabilities to interact with external systems, mock APIs, and automate browser testing.**

The Model Context Protocol (MCP) is an open standard that allows Large Language Models to connect to external data sources and tools. For autonomous NestJS development, MCP servers provide critical capabilities that transform Claude Code from a text generator into a functional engineer with "hands" and "eyes."

---

## Why MCP for NestJS Development?

Autonomous agents often stall when they need to:
- **Integrate with 3rd party APIs** (Stripe, Twilio, Auth0) without real API keys
- **Test browser interactions** for full-stack applications
- **Introspect runtime state** of the NestJS application
- **Access databases** for seeding or querying test data

MCP servers solve these problems by providing tool interfaces that Claude Code can invoke programmatically.

---

## Essential MCP Servers for NestJS

### 0. TypeScript Language Server (LSP) - **CRITICAL FOR INTELLIGENT CODE NAVIGATION**

**Purpose:** Enable intelligent, structure-aware code navigation instead of "dumb" text search.

**Why:** This is the difference between grep (finds text in comments, strings) and true code understanding (finds only actual symbols, understands relationships).

**Installation:**

```bash
claude mcp add typescript -- npx -y @modelcontextprotocol/server-typescript
```

**Manual Configuration:**

Edit `~/.claude/config.json`:

```json
{
  "mcpServers": {
    "typescript": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-typescript"
      ]
    }
  }
}
```

**Capabilities:**

| LSP Function | Purpose | Example |
|---|---|---|
| `typescript_get_type_definition` | Get exact type of a symbol | Type of `user.id` |
| `typescript_find_references` | Find all references to class/function | All uses of `AuthService` |
| `typescript_find_implementations` | Find all implementations of interface | All classes implementing `IRepository` |
| `typescript_get_hover_info` | Get documentation and type info | JSDoc + signature |
| `typescript_get_diagnostics` | Get compiler errors and warnings | Type errors before running |
| `typescript_rename_symbol` | Safely rename across codebase | Rename `calculateTotal` everywhere |

**Use Cases:**

**❌ Old Way (Regex/Grep):**
```bash
grep -r "AuthService"  # Finds in comments, strings, variable names
```

**✅ New Way (LSP):**
```typescript
typescript_find_references("AuthService")  // Only actual code references
```

**Performance:**
- **Regex**: Milliseconds (but dumb)
- **LSP**: 1-2 seconds for large projects (but smart)

**Claude's Strategy:**
- Simple string search → Use grep
- Architectural understanding → Use LSP
- Refactoring → Use LSP
- Type checking → Use LSP

**For Python Projects:**
```bash
claude mcp add python -- uvx mcp-server-python
```

---

### 1. Filesystem MCP (Built-in)

**Purpose:** Read and write files in the project directory.

**Why:** Enables Claude to manage code, configuration, and documentation files.

**Configuration:**

Edit `~/.claude/config.json`:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/path/to/your/nestjs-project"
      ]
    }
  }
}
```

**Usage:**
- Read files: `file_read(path="src/users/users.service.ts")`
- Write files: `file_write(path="src/posts/posts.service.ts", content="...")`
- List directory: `file_list(path="src/")`

### 2. WireMock MCP

**Purpose:** Mock external HTTP APIs locally.

**Why:** Autonomous agents cannot sign up for real API accounts, manage 2FA, or handle rate limits. WireMock allows testing integrations without real services.

**Installation:**

```json
{
  "mcpServers": {
    "wiremock": {
      "command": "npx",
      "args": ["-y", "@wiremock/mcp-server"]
    }
  }
}
```

**Use Case: Mocking Stripe API**

**Scenario:** Implementing a PaymentService that integrates with Stripe.

**Autonomous Workflow:**

1. **Agent Action:** Start WireMock server
   ```
   wiremock_start(port=8080)
   ```

2. **Agent Action:** Configure mock for Stripe charge endpoint
   ```
   wiremock_stub({
     "request": {
       "method": "POST",
       "url": "/v1/charges"
     },
     "response": {
       "status": 200,
       "jsonBody": {
         "id": "ch_mock_123",
         "amount": 2000,
         "currency": "usd",
         "status": "succeeded"
       }
     }
   })
   ```

3. **Agent Action:** Implement PaymentService pointing to mock
   ```typescript
   // payment.service.ts
   @Injectable()
   export class PaymentService {
     constructor(private configService: ConfigService) {}

     async createCharge(amount: number, currency: string) {
       const stripeUrl = this.configService.get('STRIPE_URL'); 
       // In .env.test: STRIPE_URL=http://localhost:8080
       // In .env.production: STRIPE_URL=https://api.stripe.com
       
       const response = await fetch(`${stripeUrl}/v1/charges`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ amount, currency }),
       });
       
       return response.json();
     }
   }
   ```

4. **Agent Action:** Write tests that verify integration logic
   ```typescript
   it('should create a charge successfully', async () => {
     const result = await service.createCharge(2000, 'usd');
     expect(result.status).toBe('succeeded');
   });
   ```

**Benefits:**
- No real API keys needed
- No rate limits
- Deterministic responses
- Fast tests (no network latency)
- Can simulate errors (500, 429, timeouts)

**Advanced: Simulating Errors**

```
wiremock_stub({
  "request": {
    "method": "POST",
    "url": "/v1/charges"
  },
  "response": {
    "status": 402,
    "jsonBody": {
      "error": {
        "type": "card_error",
        "code": "card_declined",
        "message": "Your card was declined"
      }
    }
  }
})
```

Then test error handling:
```typescript
it('should handle card declined error', async () => {
  await expect(service.createCharge(2000, 'usd'))
    .rejects.toThrow('Your card was declined');
});
```

### 3. Playwright MCP

**Purpose:** Automate browser interactions for end-to-end testing.

**Why:** While Supertest tests the HTTP layer, Playwright tests the full network stack including CORS, headers, and real-world latency. Essential for full-stack NestJS applications serving frontend content.

**Installation:**

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-playwright"]
    }
  }
}
```

**Use Case: Testing Authentication Flow**

**Scenario:** Verify that the login page → API → dashboard flow works correctly.

**Autonomous Workflow:**

1. **Navigate to login page**
   ```
   playwright_navigate(url="http://localhost:3000/login")
   ```

2. **Fill in credentials**
   ```
   playwright_fill(selector="#email", value="test@example.com")
   playwright_fill(selector="#password", value="SecurePass123!")
   ```

3. **Click login button**
   ```
   playwright_click(selector="button[type='submit']")
   ```

4. **Verify redirect to dashboard**
   ```
   playwright_wait_for_url(url="http://localhost:3000/dashboard")
   ```

5. **Verify API token is stored**
   ```
   playwright_evaluate(expression="localStorage.getItem('access_token')")
   ```

**Benefits:**
- Tests real browser behavior
- Catches CORS issues
- Verifies frontend-backend integration
- Tests JavaScript execution
- Screenshots for debugging

### 4. NestJS MCP (`@rekog/mcp-nest`)

**Purpose:** Turn your NestJS application into an MCP server for runtime introspection.

**Why:** Instead of reading code as static text files, the agent can query the runtime state of the application - list modules, inspect dependency graphs, and trigger events.

**Installation:**

```bash
npm install @rekog/mcp-nest
```

**Configuration:**

```typescript
// app.module.ts
import { McpModule } from '@rekog/mcp-nest';

@Module({
  imports: [
    McpModule.forRoot({
      transport: 'stdio', // Agent communicates via standard I/O
    }),
    // ... other modules
  ],
})
export class AppModule {}
```

**Usage:**

**List all registered modules:**
```
mcp_nest_list_modules()
```

**Response:**
```json
[
  "AppModule",
  "UsersModule",
  "PostsModule",
  "AuthModule"
]
```

**Show dependency graph for a service:**
```
mcp_nest_dependency_graph(service="UsersService")
```

**Response:**
```json
{
  "UsersService": {
    "dependencies": [
      "Repository<User>",
      "PasswordHasher"
    ],
    "dependents": [
      "UsersController",
      "AuthService"
    ]
  }
}
```

**Trigger an event internally:**
```
mcp_nest_emit_event(event="user.created", data={"userId": 123})
```

**Benefits:**
- Reduces hallucinations about missing modules
- Verifies correct dependency injection
- Tests event-driven logic
- Debugs circular dependencies

---

## Complete Configuration Example

**File:** `~/.claude/config.json`

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/yourname/projects/my-nestjs-app"
      ]
    },
    "wiremock": {
      "command": "npx",
      "args": ["-y", "@wiremock/mcp-server"]
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-playwright"]
    },
    "database": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-postgres",
        "postgresql://localhost/test_db"
      ]
    }
  }
}
```

---

## Autonomous Development Workflow with MCP

### Example: Building a Payment Module

**Step 1: Agent Plans**
```
@architect Generate a PRP for a payment module that integrates with Stripe
```

**Step 2: Agent Sets Up Mock**
```
Use WireMock MCP to create a mock Stripe server at localhost:8080
Configure stubs for /v1/charges and /v1/customers
```

**Step 3: Agent Implements**
```
@developer Implement PaymentService pointing to STRIPE_URL from config
```

**Step 4: Agent Tests**
```
@qa-engineer Write unit tests that verify PaymentService logic
Use the WireMock stubs to test success and error scenarios
```

**Step 5: Agent Verifies E2E**
```
@e2e-tester Test the complete payment flow:
1. User adds item to cart
2. User proceeds to checkout
3. Payment is processed via PaymentService
4. Order is created
5. Confirmation email is sent
```

**All of this happens autonomously without real Stripe API keys or manual intervention.**

---

## Troubleshooting

### Issue 1: MCP Server Not Starting

**Symptom:** Claude Code reports "MCP server 'wiremock' failed to start"

**Solution:**
- Ensure `npx` is in your PATH
- Try running the command manually: `npx -y @wiremock/mcp-server`
- Check `~/.claude/logs/` for error details

### Issue 2: Filesystem MCP Permission Denied

**Symptom:** "Permission denied" when reading/writing files

**Solution:**
- Ensure the path in config.json is absolute
- Ensure Claude Code has read/write permissions to the directory
- On macOS, grant Terminal full disk access in System Preferences

### Issue 3: Playwright Tests Failing

**Symptom:** "Browser not found" or "Timeout waiting for page"

**Solution:**
- Install Playwright browsers: `npx playwright install`
- Ensure the NestJS app is running on the expected port
- Increase timeout in Playwright config

### Issue 4: WireMock Port Conflict

**Symptom:** "Port 8080 already in use"

**Solution:**
- Change the port: `wiremock_start(port=8081)`
- Update .env.test to match: `STRIPE_URL=http://localhost:8081`

---

## Best Practices

### 1. Use Environment-Specific Configuration

```typescript
// config/configuration.ts
export default () => ({
  stripe: {
    url: process.env.STRIPE_URL || 'https://api.stripe.com',
    apiKey: process.env.STRIPE_API_KEY,
  },
});
```

```bash
# .env.test
STRIPE_URL=http://localhost:8080

# .env.production
STRIPE_URL=https://api.stripe.com
STRIPE_API_KEY=sk_live_...
```

### 2. Mock Only External Dependencies

- ✅ Mock: 3rd party APIs (Stripe, Twilio, SendGrid)
- ❌ Don't Mock: Your own NestJS services (use real DI for integration tests)

### 3. Use Playwright for Critical Flows Only

Playwright tests are slower than Supertest. Reserve them for:
- Authentication flows
- Payment flows
- Multi-step user journeys

Use Supertest for simple API endpoint testing.

### 4. Clean Up Mock State Between Tests

```typescript
afterEach(async () => {
  await wiremock_reset(); // Clear all stubs
});
```

---

## Security Considerations

### Never Commit Real API Keys

```bash
# .gitignore
.env
.env.production
.env.local
```

### Use Mock Servers Only in Development/Test

```typescript
if (process.env.NODE_ENV === 'production') {
  // Use real API
} else {
  // Use mock server
}
```

### Sanitize Mock Data

Don't use real user data in mocks. Use fake data:
```json
{
  "email": "test@example.com",
  "name": "Test User",
  "card": "4242424242424242"
}
```

---

## Summary

MCP servers transform Claude Code from a passive text generator into an active engineer with sensory capabilities:

| MCP Server | Capability | Use Case |
|---|---|---|
| **Filesystem** | Read/write files | Code generation, documentation |
| **WireMock** | Mock HTTP APIs | Test 3rd party integrations |
| **Playwright** | Browser automation | E2E testing, frontend verification |
| **NestJS MCP** | Runtime introspection | Dependency graph, event testing |
| **Database** | Query/seed data | Integration testing, data setup |

**With MCP, autonomous agents can build, test, and verify complex NestJS applications without leaving the local sandbox and without needing real API keys or external services.**

---

## Next Steps

1. **Configure MCP servers** in `~/.claude/config.json`
2. **Test each server** manually to ensure it works
3. **Update CLAUDE.md** with MCP usage instructions
4. **Use MCP in PRPs** to specify how to mock dependencies
5. **Let agents leverage MCP** autonomously during development

**MCP is the key to true autonomous engineering.**
