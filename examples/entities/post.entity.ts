import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Comment } from './comment.entity';

/**
 * Post Entity
 * 
 * Represents a blog post in the system.
 * 
 * Best Practices Demonstrated:
 * - UUID primary key for security and scalability
 * - Soft deletes for data retention
 * - Proper indexing for performance
 * - ManyToOne and OneToMany relationships
 * - Timestamps for auditing
 * - Proper typing (no 'any')
 */
@Entity('posts')
@Index(['authorId', 'deletedAt']) // Composite index for common queries
@Index(['createdAt']) // Index for sorting by date
export class Post {
  /**
   * Primary key - UUID for security
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * Post title
   * Required, max 200 characters
   */
  @Column({ type: 'varchar', length: 200 })
  @Index() // Index for search
  title: string;

  /**
   * Post content
   * Required, text type for long content
   */
  @Column({ type: 'text' })
  content: string;

  /**
   * Post slug for SEO-friendly URLs
   * Unique, indexed for fast lookup
   */
  @Column({ type: 'varchar', length: 250, unique: true })
  @Index()
  slug: string;

  /**
   * Published status
   * Default false (draft)
   */
  @Column({ type: 'boolean', default: false })
  @Index() // Index for filtering published posts
  isPublished: boolean;

  /**
   * View count for analytics
   * Default 0
   */
  @Column({ type: 'int', default: 0 })
  viewCount: number;

  /**
   * Featured image URL (optional)
   */
  @Column({ type: 'varchar', length: 500, nullable: true })
  featuredImage: string | null;

  /**
   * Post tags for categorization
   * Array of strings
   */
  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  /**
   * Author relationship
   * ManyToOne: Many posts belong to one user
   */
  @ManyToOne(() => User, (user) => user.posts, {
    onDelete: 'CASCADE', // Delete posts when user is deleted
    eager: false, // Don't load author by default (use explicit joins)
  })
  @JoinColumn({ name: 'authorId' })
  author: User;

  /**
   * Author ID foreign key
   * Exposed for efficient queries without loading full author
   */
  @Column({ type: 'uuid' })
  @Index() // Index for filtering by author
  authorId: string;

  /**
   * Comments relationship
   * OneToMany: One post has many comments
   */
  @OneToMany(() => Comment, (comment) => comment.post, {
    cascade: true, // Cascade operations to comments
    eager: false, // Don't load comments by default
  })
  comments: Comment[];

  /**
   * Creation timestamp
   * Automatically set on insert
   */
  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  /**
   * Last update timestamp
   * Automatically updated on save
   */
  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  /**
   * Soft delete timestamp
   * Null if not deleted
   * Enables soft delete functionality
   */
  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;

  /**
   * Virtual property: Comment count
   * Computed from comments array
   * Not stored in database
   */
  get commentCount(): number {
    return this.comments?.length || 0;
  }

  /**
   * Virtual property: Is draft
   * Computed from isPublished
   */
  get isDraft(): boolean {
    return !this.isPublished;
  }

  /**
   * Virtual property: Reading time estimate
   * Based on average reading speed (200 words/minute)
   */
  get readingTimeMinutes(): number {
    const wordCount = this.content.split(/\s+/).length;
    return Math.ceil(wordCount / 200);
  }
}

/**
 * Key Patterns Demonstrated:
 * 
 * 1. **Proper Typing**: All fields have explicit types, no 'any'
 * 
 * 2. **Indexing Strategy**:
 *    - Primary key (automatic)
 *    - Foreign keys (authorId)
 *    - Frequently queried fields (title, slug, isPublished, createdAt)
 *    - Composite indexes for common query patterns
 * 
 * 3. **Relationships**:
 *    - ManyToOne with User (author)
 *    - OneToMany with Comment
 *    - Proper cascade and eager loading configuration
 *    - Foreign key exposed for efficient queries
 * 
 * 4. **Soft Deletes**:
 *    - DeleteDateColumn enables soft delete
 *    - Data retained for auditing
 *    - Can be restored if needed
 * 
 * 5. **Timestamps**:
 *    - CreateDateColumn for creation time
 *    - UpdateDateColumn for last modification
 *    - Automatic management by TypeORM
 * 
 * 6. **Virtual Properties**:
 *    - Computed properties not stored in DB
 *    - Getters for derived values
 *    - No setters (read-only)
 * 
 * 7. **Documentation**:
 *    - JSDoc comments for all fields
 *    - Explains purpose and constraints
 *    - Notes on relationships and behavior
 * 
 * 8. **Security**:
 *    - UUID instead of auto-increment ID
 *    - Prevents ID enumeration attacks
 *    - Better for distributed systems
 * 
 * 9. **Performance**:
 *    - Strategic indexing
 *    - Lazy loading by default
 *    - Eager loading disabled (explicit joins)
 *    - Foreign keys for efficient queries
 * 
 * 10. **Maintainability**:
 *     - Clear naming conventions
 *     - Logical field grouping
 *     - Comprehensive documentation
 *     - Type safety throughout
 */
