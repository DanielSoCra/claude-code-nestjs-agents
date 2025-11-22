# Design Pattern Implementer Skill

## Description

A custom skill for implementing common design patterns in NestJS applications following SOLID principles and best practices.

## Supported Patterns

### Creational Patterns
- **Factory Pattern** - Create objects without specifying exact classes
- **Abstract Factory** - Create families of related objects
- **Builder Pattern** - Construct complex objects step by step
- **Singleton Pattern** - Ensure a class has only one instance

### Structural Patterns
- **Adapter Pattern** - Convert interface of a class into another interface
- **Decorator Pattern** - Add new functionality to objects dynamically
- **Facade Pattern** - Provide simplified interface to complex subsystem
- **Proxy Pattern** - Provide placeholder for another object

### Behavioral Patterns
- **Strategy Pattern** - Define family of algorithms, make them interchangeable
- **Observer Pattern** - Define one-to-many dependency between objects
- **Template Method** - Define skeleton of algorithm, defer steps to subclasses
- **Chain of Responsibility** - Pass request along chain of handlers
- **Command Pattern** - Encapsulate request as an object

## Usage

```
@design-pattern implement [pattern-name] [context]
```

## Examples

### Strategy Pattern

```bash
@design-pattern implement strategy payment-processing
```

**Generated Code:**

```typescript
// interfaces/payment-strategy.interface.ts
export interface IPaymentStrategy {
  processPayment(amount: number, details: any): Promise<PaymentResult>;
  validatePaymentDetails(details: any): Promise<boolean>;
}

// strategies/credit-card-payment.strategy.ts
@Injectable()
export class CreditCardPaymentStrategy implements IPaymentStrategy {
  async processPayment(amount: number, details: CreditCardDetails): Promise<PaymentResult> {
    // Credit card payment logic
    return {
      success: true,
      transactionId: generateTransactionId(),
      timestamp: new Date(),
    };
  }

  async validatePaymentDetails(details: CreditCardDetails): Promise<boolean> {
    // Validate credit card details
    return this.validateCardNumber(details.cardNumber) &&
           this.validateCVV(details.cvv) &&
           this.validateExpiry(details.expiry);
  }
}

// strategies/paypal-payment.strategy.ts
@Injectable()
export class PayPalPaymentStrategy implements IPaymentStrategy {
  async processPayment(amount: number, details: PayPalDetails): Promise<PaymentResult> {
    // PayPal payment logic
    return {
      success: true,
      transactionId: generateTransactionId(),
      timestamp: new Date(),
    };
  }

  async validatePaymentDetails(details: PayPalDetails): Promise<boolean> {
    // Validate PayPal details
    return this.validateEmail(details.email);
  }
}

// payment.service.ts
@Injectable()
export class PaymentService {
  constructor(
    @Inject('PAYMENT_STRATEGIES')
    private readonly strategies: Map<string, IPaymentStrategy>,
  ) {}

  async processPayment(
    method: string,
    amount: number,
    details: any,
  ): Promise<PaymentResult> {
    const strategy = this.strategies.get(method);

    if (!strategy) {
      throw new BadRequestException(`Payment method ${method} not supported`);
    }

    const isValid = await strategy.validatePaymentDetails(details);
    if (!isValid) {
      throw new BadRequestException('Invalid payment details');
    }

    return await strategy.processPayment(amount, details);
  }
}

// payment.module.ts
@Module({
  providers: [
    PaymentService,
    CreditCardPaymentStrategy,
    PayPalPaymentStrategy,
    {
      provide: 'PAYMENT_STRATEGIES',
      useFactory: (
        creditCard: CreditCardPaymentStrategy,
        paypal: PayPalPaymentStrategy,
      ) => {
        const strategies = new Map<string, IPaymentStrategy>();
        strategies.set('credit_card', creditCard);
        strategies.set('paypal', paypal);
        return strategies;
      },
      inject: [CreditCardPaymentStrategy, PayPalPaymentStrategy],
    },
  ],
  exports: [PaymentService],
})
export class PaymentModule {}
```

### Factory Pattern

```bash
@design-pattern implement factory report-generation
```

**Generated Code:**

```typescript
// interfaces/report.interface.ts
export interface IReport {
  generate(data: any): Promise<string>;
  getFormat(): string;
}

// reports/pdf-report.ts
export class PdfReport implements IReport {
  constructor(private data: any) {}

  async generate(data: any): Promise<string> {
    // PDF generation logic
    return 'pdf-content';
  }

  getFormat(): string {
    return 'pdf';
  }
}

// reports/excel-report.ts
export class ExcelReport implements IReport {
  constructor(private data: any) {}

  async generate(data: any): Promise<string> {
    // Excel generation logic
    return 'excel-content';
  }

  getFormat(): string {
    return 'excel';
  }
}

// factories/report.factory.ts
@Injectable()
export class ReportFactory {
  createReport(type: string, data: any): IReport {
    switch (type.toLowerCase()) {
      case 'pdf':
        return new PdfReport(data);
      case 'excel':
        return new ExcelReport(data);
      case 'csv':
        return new CsvReport(data);
      default:
        throw new BadRequestException(`Report type ${type} not supported`);
    }
  }
}

// report.service.ts
@Injectable()
export class ReportService {
  constructor(private readonly reportFactory: ReportFactory) {}

  async generateReport(type: string, data: any): Promise<string> {
    const report = this.reportFactory.createReport(type, data);
    return await report.generate(data);
  }
}
```

### Observer Pattern (Event-Driven)

```bash
@design-pattern implement observer order-events
```

**Generated Code:**

```typescript
// events/order-created.event.ts
export class OrderCreatedEvent {
  constructor(
    public readonly orderId: string,
    public readonly userId: string,
    public readonly total: number,
    public readonly items: OrderItem[],
  ) {}
}

// listeners/order-notification.listener.ts
@Injectable()
export class OrderNotificationListener {
  constructor(private readonly emailService: EmailService) {}

  @OnEvent('order.created')
  async handleOrderCreated(event: OrderCreatedEvent) {
    await this.emailService.sendOrderConfirmation(
      event.userId,
      event.orderId,
      event.total,
    );
  }
}

// listeners/order-inventory.listener.ts
@Injectable()
export class OrderInventoryListener {
  constructor(private readonly inventoryService: InventoryService) {}

  @OnEvent('order.created')
  async handleOrderCreated(event: OrderCreatedEvent) {
    await this.inventoryService.reserveStock(event.items);
  }
}

// listeners/order-analytics.listener.ts
@Injectable()
export class OrderAnalyticsListener {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @OnEvent('order.created')
  async handleOrderCreated(event: OrderCreatedEvent) {
    await this.analyticsService.trackOrderCreated(event);
  }
}

// order.service.ts
@Injectable()
export class OrderService {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  async createOrder(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = await this.orderRepository.save(createOrderDto);

    // Emit event
    this.eventEmitter.emit(
      'order.created',
      new OrderCreatedEvent(
        order.id,
        order.userId,
        order.total,
        order.items,
      ),
    );

    return order;
  }
}

// order.module.ts
@Module({
  imports: [EventEmitterModule.forRoot()],
  providers: [
    OrderService,
    OrderNotificationListener,
    OrderInventoryListener,
    OrderAnalyticsListener,
  ],
})
export class OrderModule {}
```

### Template Method Pattern

```bash
@design-pattern implement template-method order-processing
```

**Generated Code:**

```typescript
// abstract/order-processor.abstract.ts
export abstract class OrderProcessor {
  // Template method (defines the algorithm structure)
  async processOrder(order: Order): Promise<void> {
    await this.validateOrder(order);
    await this.calculateTotal(order);
    await this.applyDiscount(order);
    await this.processPayment(order);
    await this.sendConfirmation(order);
  }

  // Steps that must be implemented by subclasses
  protected abstract validateOrder(order: Order): Promise<void>;
  protected abstract applyDiscount(order: Order): Promise<void>;

  // Steps with default implementation (can be overridden)
  protected async calculateTotal(order: Order): Promise<void> {
    order.total = order.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }

  protected async processPayment(order: Order): Promise<void> {
    // Default payment processing
  }

  protected async sendConfirmation(order: Order): Promise<void> {
    // Default confirmation sending
  }
}

// processors/regular-order.processor.ts
@Injectable()
export class RegularOrderProcessor extends OrderProcessor {
  protected async validateOrder(order: Order): Promise<void> {
    if (!order.items || order.items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }
  }

  protected async applyDiscount(order: Order): Promise<void> {
    // No discount for regular orders
  }
}

// processors/premium-order.processor.ts
@Injectable()
export class PremiumOrderProcessor extends OrderProcessor {
  protected async validateOrder(order: Order): Promise<void> {
    if (!order.items || order.items.length === 0) {
      throw new BadRequestException('Order must have at least one item');
    }
    // Additional validation for premium orders
  }

  protected async applyDiscount(order: Order): Promise<void> {
    // Apply 10% discount for premium customers
    order.total *= 0.9;
  }

  protected async sendConfirmation(order: Order): Promise<void> {
    // Send premium confirmation with extra details
  }
}
```

### Chain of Responsibility Pattern

```bash
@design-pattern implement chain-of-responsibility request-validation
```

**Generated Code:**

```typescript
// handlers/validation-handler.abstract.ts
export abstract class ValidationHandler {
  private nextHandler: ValidationHandler | null = null;

  setNext(handler: ValidationHandler): ValidationHandler {
    this.nextHandler = handler;
    return handler;
  }

  async handle(request: any): Promise<void> {
    await this.validate(request);

    if (this.nextHandler) {
      await this.nextHandler.handle(request);
    }
  }

  protected abstract validate(request: any): Promise<void>;
}

// handlers/authentication-handler.ts
@Injectable()
export class AuthenticationHandler extends ValidationHandler {
  protected async validate(request: any): Promise<void> {
    if (!request.user) {
      throw new UnauthorizedException('User not authenticated');
    }
  }
}

// handlers/authorization-handler.ts
@Injectable()
export class AuthorizationHandler extends ValidationHandler {
  protected async validate(request: any): Promise<void> {
    if (!request.user.roles.includes('admin')) {
      throw new ForbiddenException('Insufficient permissions');
    }
  }
}

// handlers/rate-limit-handler.ts
@Injectable()
export class RateLimitHandler extends ValidationHandler {
  constructor(private readonly rateLimiter: RateLimiterService) {
    super();
  }

  protected async validate(request: any): Promise<void> {
    const isAllowed = await this.rateLimiter.checkLimit(request.user.id);
    if (!isAllowed) {
      throw new TooManyRequestsException('Rate limit exceeded');
    }
  }
}

// request-validator.service.ts
@Injectable()
export class RequestValidatorService {
  private chain: ValidationHandler;

  constructor(
    private readonly authHandler: AuthenticationHandler,
    private readonly authzHandler: AuthorizationHandler,
    private readonly rateLimitHandler: RateLimitHandler,
  ) {
    // Build the chain
    this.chain = this.authHandler;
    this.authHandler
      .setNext(this.authzHandler)
      .setNext(this.rateLimitHandler);
  }

  async validateRequest(request: any): Promise<void> {
    await this.chain.handle(request);
  }
}
```

## Configuration

Create a `.claude/skills/pattern-config.json` file:

```json
{
  "patterns": {
    "strategy": {
      "generateTests": true,
      "includeValidation": true
    },
    "factory": {
      "generateTests": true,
      "includeAbstractFactory": false
    },
    "observer": {
      "useEventEmitter": true,
      "generateListeners": 3
    }
  }
}
```

## Best Practices

The Design Pattern Implementer follows these principles:

1. **SOLID Principles**: All patterns follow SOLID principles
2. **Dependency Injection**: Use NestJS DI container
3. **Interface-Based**: Depend on abstractions, not concretions
4. **Testability**: All implementations are easily testable
5. **Type Safety**: Full TypeScript type safety
6. **Documentation**: Clear comments explaining the pattern

## Integration with Service Agent

The Design Pattern Implementer can be invoked by the service-agent:

```
Service Agent: "Implement a Strategy Pattern for payment processing with credit card and PayPal options."

Service Agent invokes: @design-pattern implement strategy payment-processing

Result: Complete Strategy Pattern implementation with interfaces, concrete strategies, and service.
```

## Future Enhancements

- [ ] Support for custom pattern variations
- [ ] Interactive pattern selection wizard
- [ ] Pattern combination suggestions
- [ ] Performance optimization patterns
- [ ] Microservices patterns
- [ ] CQRS and Event Sourcing patterns
