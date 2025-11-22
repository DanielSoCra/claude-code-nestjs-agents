# Parallel Development with Git Worktrees and Claude Code

**The #1 productivity multiplier for Claude Code: Run multiple instances in parallel.**

Based on insights from "6 Months of Claude Code Lessons in 27 Minutes" by AI with Avthar, running multiple Claude Code instances simultaneously using Git worktrees can provide a **10x productivity boost** for multi-feature development.

---

## What Are Git Worktrees?

Git worktrees allow you to have multiple working directories for the same repository, each on a different branch. This enables you to work on multiple features simultaneously without switching branches or stashing changes.

### Traditional Workflow (Sequential)
```
Feature 1: 2 hours → Feature 2: 2 hours → Feature 3: 2 hours
Total: 6 hours
```

### Parallel Workflow (with Worktrees)
```
Feature 1: 2 hours ┐
Feature 2: 2 hours ├─ All running simultaneously
Feature 3: 2 hours ┘
Total: 2 hours (3x faster)
```

---

## Setup Guide

### Step 1: Create Worktrees for Each Feature

```bash
# Navigate to your main repository
cd /path/to/your-nestjs-project

# Create worktrees for parallel features
git worktree add ../project-feature-1 -b feature/user-authentication
git worktree add ../project-feature-2 -b feature/post-management
git worktree add ../project-feature-3 -b feature/comment-system

# Verify worktrees
git worktree list
```

**Result:**
```
/path/to/your-nestjs-project        (main)
/path/to/project-feature-1          (feature/user-authentication)
/path/to/project-feature-2          (feature/post-management)
/path/to/project-feature-3          (feature/comment-system)
```

### Step 2: Open Claude Code in Each Worktree

**Option A: Multiple VS Code Windows**
```bash
# Open each worktree in a separate VS Code window
code /path/to/project-feature-1
code /path/to/project-feature-2
code /path/to/project-feature-3
```

**Option B: Multiple Terminal Sessions**
```bash
# Terminal 1
cd /path/to/project-feature-1
claude-code

# Terminal 2
cd /path/to/project-feature-2
claude-code

# Terminal 3
cd /path/to/project-feature-3
claude-code
```

### Step 3: Assign Tasks to Each Instance

**Instance 1 (User Authentication):**
```
@architect-agent Build a complete user authentication system with JWT, 
including registration, login, password reset, and email verification.
```

**Instance 2 (Post Management):**
```
@architect-agent Build a blog post management system with CRUD operations,
pagination, filtering, and full-text search.
```

**Instance 3 (Comment System):**
```
@architect-agent Build a comment system with nested replies, likes, 
and moderation features.
```

### Step 4: Let Claude Code Work in Parallel

All three instances will work simultaneously, each in its own isolated environment. You can monitor progress and intervene when needed.

### Step 5: Merge Features When Complete

```bash
# Switch to main branch
cd /path/to/your-nestjs-project
git checkout main

# Merge feature 1
git merge feature/user-authentication

# Merge feature 2
git merge feature/post-management

# Merge feature 3
git merge feature/comment-system

# Push to remote
git push origin main
```

---

## Best Practices

### 1. Independent Features

**✅ Good for Parallel Development:**
- User authentication module
- Post management module
- Comment system module
- Payment integration
- Email service

**❌ Not Good for Parallel Development:**
- Features that depend on each other
- Shared database schema changes
- Core infrastructure changes

### 2. Clear Boundaries

Ensure each feature has:
- **Independent modules**: No shared files
- **Separate database tables**: No schema conflicts
- **Distinct endpoints**: No URL conflicts
- **Isolated tests**: No test conflicts

### 3. Communication Between Instances

**Use CLAUDE.md to coordinate:**

```markdown
## Active Parallel Development

### Feature 1: User Authentication (feature/user-authentication)
- Owner: Claude Instance 1
- Status: In Progress
- Database: users, auth_tokens, password_resets
- Endpoints: /auth/*
- Dependencies: None

### Feature 2: Post Management (feature/post-management)
- Owner: Claude Instance 2
- Status: In Progress
- Database: posts, post_tags
- Endpoints: /posts/*
- Dependencies: User Authentication (for authorId)

### Feature 3: Comment System (feature/comment-system)
- Owner: Claude Instance 3
- Status: In Progress
- Database: comments, comment_likes
- Endpoints: /comments/*
- Dependencies: User Authentication, Post Management
```

### 4. Merge Strategy

**Option A: Sequential Merge (Recommended)**
```bash
# Merge in dependency order
git merge feature/user-authentication
git merge feature/post-management
git merge feature/comment-system
```

**Option B: Rebase Before Merge**
```bash
# Rebase each feature on latest main
git checkout feature/user-authentication
git rebase main

git checkout feature/post-management
git rebase main

git checkout feature/comment-system
git rebase main

# Then merge
git checkout main
git merge feature/user-authentication
git merge feature/post-management
git merge feature/comment-system
```

### 5. Conflict Resolution

**If conflicts occur:**
1. Identify the conflicting files
2. Resolve conflicts manually or with Claude's help
3. Test thoroughly after merge
4. Run all tests to ensure nothing broke

---

## Advanced Patterns

### Pattern 1: Orchestrator + Workers

**Main Instance (Orchestrator):**
- Plans the overall architecture
- Breaks down into independent features
- Creates worktrees and assigns tasks
- Monitors progress
- Merges completed features

**Worker Instances:**
- Focus on individual features
- Report progress to orchestrator
- Complete assigned tasks independently

### Pattern 2: Feature + Tests

**Instance 1: Feature Implementation**
```
@architect-agent Build the user authentication system
```

**Instance 2: Test Implementation**
```
@testing-agent Write comprehensive unit and integration tests 
for the user authentication system
```

Both work in parallel, then merge together.

### Pattern 3: Backend + Documentation

**Instance 1: Backend Development**
```
@architect-agent Build the API endpoints
```

**Instance 2: Documentation**
```
@api-design-agent Generate comprehensive API documentation 
and Swagger specs
```

---

## Productivity Metrics

### Before Parallel Development
```
Week 1: User Authentication (40 hours)
Week 2: Post Management (40 hours)
Week 3: Comment System (40 hours)
Total: 120 hours (3 weeks)
```

### After Parallel Development
```
Week 1: All 3 features simultaneously (40 hours)
Total: 40 hours (1 week)
```

**Result: 3x faster development**

---

## Troubleshooting

### Issue 1: Port Conflicts

**Problem:** Multiple instances trying to use the same port

**Solution:**
```typescript
// In each worktree, use different ports
// feature-1/.env
PORT=3001

// feature-2/.env
PORT=3002

// feature-3/.env
PORT=3003
```

### Issue 2: Database Conflicts

**Problem:** Multiple instances accessing the same database

**Solution:**
```bash
# Use separate databases for each feature
# feature-1/.env
DATABASE_NAME=nestjs_feature1

# feature-2/.env
DATABASE_NAME=nestjs_feature2

# feature-3/.env
DATABASE_NAME=nestjs_feature3
```

### Issue 3: Merge Conflicts

**Problem:** Multiple features modified the same files

**Solution:**
1. Use `git diff` to see conflicts
2. Ask Claude to help resolve conflicts
3. Test thoroughly after resolution
4. Consider better feature isolation next time

---

## Cleanup

### Remove Worktrees After Merge

```bash
# List worktrees
git worktree list

# Remove worktrees
git worktree remove ../project-feature-1
git worktree remove ../project-feature-2
git worktree remove ../project-feature-3

# Delete merged branches (optional)
git branch -d feature/user-authentication
git branch -d feature/post-management
git branch -d feature/comment-system
```

---

## Example: Building a Complete Blog Platform

### Initial Setup

```bash
# Create worktrees for each major feature
git worktree add ../blog-auth -b feature/authentication
git worktree add ../blog-posts -b feature/posts
git worktree add ../blog-comments -b feature/comments
git worktree add ../blog-media -b feature/media-upload
git worktree add ../blog-notifications -b feature/notifications
```

### Assign Tasks

**Instance 1 (Authentication):**
```
@architect-agent Build JWT authentication with:
- User registration
- Email verification
- Login/logout
- Password reset
- Role-based access control (RBAC)
```

**Instance 2 (Posts):**
```
@architect-agent Build blog post management with:
- CRUD operations
- Rich text editor support
- Tags and categories
- Full-text search
- Draft/publish workflow
```

**Instance 3 (Comments):**
```
@architect-agent Build comment system with:
- Nested replies (3 levels deep)
- Likes and dislikes
- Moderation (flag, delete)
- Pagination
```

**Instance 4 (Media Upload):**
```
@architect-agent Build media upload system with:
- Image upload to S3
- Image resizing and optimization
- Video upload support
- File type validation
```

**Instance 5 (Notifications):**
```
@architect-agent Build notification system with:
- Email notifications
- In-app notifications
- Notification preferences
- Batch notifications
```

### Timeline

**Traditional Sequential Approach:**
- Week 1-2: Authentication (80 hours)
- Week 3-4: Posts (80 hours)
- Week 5-6: Comments (80 hours)
- Week 7-8: Media (80 hours)
- Week 9-10: Notifications (80 hours)
- **Total: 400 hours (10 weeks)**

**Parallel Worktree Approach:**
- Week 1-2: All 5 features simultaneously (80 hours)
- **Total: 80 hours (2 weeks)**

**Result: 5x faster development**

---

## Key Takeaways

1. **Git worktrees enable true parallel development** with multiple Claude Code instances
2. **10x productivity boost** for multi-feature projects
3. **Independent features work best** - avoid shared dependencies
4. **Clear boundaries prevent conflicts** - separate modules, tables, endpoints
5. **Merge strategically** - in dependency order, test thoroughly
6. **Use CLAUDE.md** to coordinate between instances

**This is the single most powerful technique for accelerating Claude Code development.**
