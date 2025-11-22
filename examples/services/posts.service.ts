import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { PaginationDto } from '../dto/pagination.dto';
import { ISlugGenerator } from '../interfaces/slug-generator.interface';
import { IPostsService } from '../interfaces/posts-service.interface';

/**
 * PostsService
 * 
 * Handles business logic for blog posts.
 * 
 * SOLID Principles Demonstrated:
 * - Single Responsibility: Only handles post business logic
 * - Open/Closed: Extensible via interfaces, closed for modification
 * - Liskov Substitution: Implements IPostsService interface
 * - Interface Segregation: Depends on focused interfaces
 * - Dependency Inversion: Depends on abstractions (ISlugGenerator)
 * 
 * Design Patterns:
 * - Strategy Pattern: ISlugGenerator for flexible slug generation
 * - Repository Pattern: TypeORM repository for data access
 * - Dependency Injection: All dependencies injected via constructor
 */
@Injectable()
export class PostsService implements IPostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
    
    // Dependency Inversion: Depend on abstraction, not concrete class
    @Inject('ISlugGenerator')
    private readonly slugGenerator: ISlugGenerator,
  ) {}

  /**
   * Create a new post
   * 
   * @param userId - ID of the user creating the post
   * @param createPostDto - Post data
   * @returns Created post
   * @throws ConflictException if slug already exists
   * @throws BadRequestException if validation fails
   */
  async create(userId: string, createPostDto: CreatePostDto): Promise<Post> {
    // Generate unique slug from title
    const slug = await this.generateUniqueSlug(createPostDto.title);

    // Create post entity
    const post = this.postsRepository.create({
      ...createPostDto,
      slug,
      authorId: userId,
    });

    try {
      // Save to database
      return await this.postsRepository.save(post);
    } catch (error) {
      // Handle unique constraint violation
      if (error.code === '23505') {
        throw new ConflictException('A post with this slug already exists');
      }
      throw error;
    }
  }

  /**
   * Find all posts with pagination
   * 
   * @param paginationDto - Pagination parameters
   * @returns Paginated posts with metadata
   */
  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'DESC' } = paginationDto;

    // Calculate skip value
    const skip = (page - 1) * limit;

    // Build query with relations
    const [posts, total] = await this.postsRepository.findAndCount({
      where: { isPublished: true }, // Only published posts
      relations: ['author'], // Load author relation
      select: {
        // Select specific fields for performance
        id: true,
        title: true,
        slug: true,
        featuredImage: true,
        viewCount: true,
        createdAt: true,
        author: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      order: {
        [sortBy]: sortOrder,
      },
      skip,
      take: limit,
    });

    // Return paginated response
    return {
      data: posts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1,
      },
    };
  }

  /**
   * Find one post by ID
   * 
   * @param id - Post ID
   * @param userId - Optional user ID for ownership check
   * @returns Post entity
   * @throws NotFoundException if post not found
   */
  async findOne(id: string, userId?: string): Promise<Post> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author', 'comments'],
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    // Increment view count (async, don't wait)
    this.incrementViewCount(id).catch((error) => {
      // Log error but don't fail the request
      console.error('Failed to increment view count:', error);
    });

    // If user is not the author and post is not published, deny access
    if (!post.isPublished && post.authorId !== userId) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  /**
   * Find posts by author
   * 
   * @param authorId - Author user ID
   * @param paginationDto - Pagination parameters
   * @returns Paginated posts
   */
  async findByAuthor(authorId: string, paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [posts, total] = await this.postsRepository.findAndCount({
      where: { authorId },
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    return {
      data: posts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Update a post
   * 
   * @param id - Post ID
   * @param userId - User ID (for ownership check)
   * @param updatePostDto - Updated post data
   * @returns Updated post
   * @throws NotFoundException if post not found
   * @throws ForbiddenException if user is not the author
   */
  async update(id: string, userId: string, updatePostDto: UpdatePostDto): Promise<Post> {
    // Find post
    const post = await this.findOne(id);

    // Check ownership
    if (post.authorId !== userId) {
      throw new ForbiddenException('You can only update your own posts');
    }

    // If title is being updated, regenerate slug
    if (updatePostDto.title && updatePostDto.title !== post.title) {
      updatePostDto.slug = await this.generateUniqueSlug(updatePostDto.title);
    }

    // Update post
    Object.assign(post, updatePostDto);

    try {
      return await this.postsRepository.save(post);
    } catch (error) {
      if (error.code === '23505') {
        throw new ConflictException('A post with this slug already exists');
      }
      throw error;
    }
  }

  /**
   * Soft delete a post
   * 
   * @param id - Post ID
   * @param userId - User ID (for ownership check)
   * @throws NotFoundException if post not found
   * @throws ForbiddenException if user is not the author
   */
  async remove(id: string, userId: string): Promise<void> {
    // Find post
    const post = await this.findOne(id);

    // Check ownership
    if (post.authorId !== userId) {
      throw new ForbiddenException('You can only delete your own posts');
    }

    // Soft delete
    await this.postsRepository.softDelete(id);
  }

  /**
   * Publish a post
   * 
   * @param id - Post ID
   * @param userId - User ID (for ownership check)
   * @returns Updated post
   * @throws NotFoundException if post not found
   * @throws ForbiddenException if user is not the author
   */
  async publish(id: string, userId: string): Promise<Post> {
    const post = await this.findOne(id);

    if (post.authorId !== userId) {
      throw new ForbiddenException('You can only publish your own posts');
    }

    if (post.isPublished) {
      throw new BadRequestException('Post is already published');
    }

    post.isPublished = true;
    return await this.postsRepository.save(post);
  }

  /**
   * Unpublish a post
   * 
   * @param id - Post ID
   * @param userId - User ID (for ownership check)
   * @returns Updated post
   * @throws NotFoundException if post not found
   * @throws ForbiddenException if user is not the author
   */
  async unpublish(id: string, userId: string): Promise<Post> {
    const post = await this.findOne(id);

    if (post.authorId !== userId) {
      throw new ForbiddenException('You can only unpublish your own posts');
    }

    if (!post.isPublished) {
      throw new BadRequestException('Post is already unpublished');
    }

    post.isPublished = false;
    return await this.postsRepository.save(post);
  }

  /**
   * Search posts by title or content
   * 
   * @param query - Search query
   * @param paginationDto - Pagination parameters
   * @returns Paginated search results
   */
  async search(query: string, paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    // Use query builder for complex search
    const queryBuilder = this.postsRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .where('post.isPublished = :isPublished', { isPublished: true })
      .andWhere(
        '(post.title ILIKE :query OR post.content ILIKE :query OR :query = ANY(post.tags))',
        { query: `%${query}%` },
      )
      .orderBy('post.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [posts, total] = await queryBuilder.getManyAndCount();

    return {
      data: posts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        query,
      },
    };
  }

  /**
   * Get trending posts (by view count)
   * 
   * @param limit - Number of posts to return
   * @returns Trending posts
   */
  async getTrending(limit: number = 10): Promise<Post[]> {
    return await this.postsRepository.find({
      where: { isPublished: true },
      relations: ['author'],
      order: { viewCount: 'DESC' },
      take: limit,
    });
  }

  // Private helper methods

  /**
   * Generate a unique slug from title
   * 
   * Uses Strategy Pattern: ISlugGenerator can be swapped
   * 
   * @param title - Post title
   * @returns Unique slug
   */
  private async generateUniqueSlug(title: string): Promise<string> {
    // Generate base slug using injected strategy
    let slug = this.slugGenerator.generate(title);

    // Check if slug exists
    let exists = await this.postsRepository.findOne({ where: { slug } });

    // If exists, append number until unique
    let counter = 1;
    while (exists) {
      slug = `${this.slugGenerator.generate(title)}-${counter}`;
      exists = await this.postsRepository.findOne({ where: { slug } });
      counter++;
    }

    return slug;
  }

  /**
   * Increment view count for a post
   * 
   * Async operation, doesn't block the request
   * 
   * @param id - Post ID
   */
  private async incrementViewCount(id: string): Promise<void> {
    await this.postsRepository.increment({ id }, 'viewCount', 1);
  }
}

/**
 * Key Patterns Demonstrated:
 * 
 * 1. **Single Responsibility Principle (SRP)**:
 *    - Service only handles post business logic
 *    - No HTTP concerns (handled by controller)
 *    - No data access concerns (handled by repository)
 * 
 * 2. **Open/Closed Principle (OCP)**:
 *    - Implements IPostsService interface
 *    - Can be extended without modification
 *    - New features added via new methods
 * 
 * 3. **Liskov Substitution Principle (LSP)**:
 *    - Can be substituted with any IPostsService implementation
 *    - Maintains behavioral compatibility
 * 
 * 4. **Interface Segregation Principle (ISP)**:
 *    - Depends on focused interfaces (ISlugGenerator)
 *    - Doesn't depend on unused methods
 * 
 * 5. **Dependency Inversion Principle (DIP)**:
 *    - Depends on ISlugGenerator abstraction
 *    - Concrete implementation injected at runtime
 *    - Easy to swap implementations
 * 
 * 6. **Strategy Pattern**:
 *    - ISlugGenerator is a strategy
 *    - Can swap slug generation algorithm
 *    - No changes to service code
 * 
 * 7. **Error Handling**:
 *    - Uses NestJS built-in exceptions
 *    - Meaningful error messages
 *    - Proper HTTP status codes
 * 
 * 8. **Validation**:
 *    - Business rule validation in service
 *    - Ownership checks
 *    - State validation (published/unpublished)
 * 
 * 9. **Performance**:
 *    - Selective field loading
 *    - Pagination for large datasets
 *    - Async view count increment
 *    - Efficient queries with query builder
 * 
 * 10. **Maintainability**:
 *     - Clear method names
 *     - Comprehensive documentation
 *     - Logical organization
 *     - Private helper methods
 */
