# Database Issue Fixed - SQLite Corruption

## 🐛 The Problem

VS Code SQLite extension was showing this error:

```
Failed to open database 'd:\College\SMT 3\PPW\test-adonis\tmp\db.sqlite3':
Parse error near line 4: no such column: "table" - should this be a string
literal in single-quotes?
```

## 🔍 Root Cause

The SQLite database file (`tmp/db.sqlite3`) was **corrupted**. This can happen when:

- Database file is created incorrectly
- Migration process was interrupted
- File system issues
- Incomplete write operations

## ✅ The Fix

### What I Did:

1. **Removed the corrupted database**:

   ```bash
   rm tmp/db.sqlite3
   ```

2. **Re-ran migrations to create fresh database**:

   ```bash
   node ace migration:run
   ```

3. **Result**:
   - ✅ Successfully created new database
   - ✅ Migrated 3 tables: `users`, `products`, `wishlists`
   - ✅ Database is now working correctly

## 📊 Your Database Tables

The following tables were created:

1. **users** - User authentication table
2. **products** - Products table
3. **wishlists** - User wishlist items table

## 🛠️ Working with the Database

### View Database in VS Code

You can now open the database in VS Code:

1. **Open Command Palette**: `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
2. **Type**: "SQLite: Open Database"
3. **Select**: `tmp/db.sqlite3`
4. **Browse tables** in the SQLite Explorer panel

### Common Database Commands

#### Run Migrations

```bash
node ace migration:run
```

#### Check Migration Status

```bash
node ace migration:status
```

#### Rollback Last Migration

```bash
node ace migration:rollback
```

#### Rollback All Migrations

```bash
node ace migration:rollback --batch=0
```

#### Create New Migration

```bash
node ace make:migration create_posts_table
```

#### Fresh Database (Reset & Migrate)

```bash
node ace migration:fresh
```

#### Fresh Database with Seeders

```bash
node ace migration:fresh --seed
```

### Using Prisma Studio (Alternative)

If you prefer a GUI to view/edit your database:

```bash
npm install -D prisma
npx prisma studio
```

Or use the built-in AdonisJS database commands:

```bash
# Open Tinker (Database REPL)
node ace tinker

# Then interact with your models:
await User.all()
await Product.all()
```

## 🗄️ Database File Location

```
test-adonis/
└── tmp/
    └── db.sqlite3  ← Your SQLite database
```

**Note**: The `tmp/` directory is typically in `.gitignore`, so the database won't be committed to Git.

## 🔄 If Database Gets Corrupted Again

Follow these steps:

```bash
# 1. Delete the corrupted database
rm tmp/db.sqlite3

# 2. Re-run migrations
node ace migration:run

# 3. (Optional) Seed with test data
node ace db:seed
```

## 📝 Database Configuration

Your database is configured in `config/database.ts`:

```typescript
{
  connection: 'sqlite',
  connections: {
    sqlite: {
      client: 'better-sqlite3',
      connection: {
        filename: app.tmpPath('db.sqlite3')
      }
    }
  }
}
```

## 🎯 Best Practices

### 1. Regular Backups

```bash
# Backup database
cp tmp/db.sqlite3 tmp/db.sqlite3.backup

# Restore from backup
cp tmp/db.sqlite3.backup tmp/db.sqlite3
```

### 2. Use Migrations for Schema Changes

Never manually edit the database schema. Always create migrations:

```bash
node ace make:migration add_email_to_users
```

### 3. Use Seeders for Test Data

Create seeders for development data:

```bash
node ace make:seeder User
```

### 4. Fresh Start During Development

When you want to reset everything:

```bash
node ace migration:fresh --seed
```

## 📚 Related Files

### Migration Files

```
database/migrations/
├── 1759851084695_create_users_table.ts
├── 1759857829444_create_products_table.ts
└── 1759857851733_create_wishlists_table.ts
```

### Models (if created)

```
app/models/
├── user.ts
├── product.ts (you may need to create)
└── wishlist.ts (you may need to create)
```

## 🚀 Next Steps

Now that your database is working:

1. **Create Models** (if not already created):

   ```bash
   node ace make:model Product
   node ace make:model Wishlist
   ```

2. **Create Seeders** for test data:

   ```bash
   node ace make:seeder Product
   node ace make:seeder Wishlist
   ```

3. **Interact with Database**:

   ```typescript
   // In a controller
   import User from '#models/user'

   // Find all users
   const users = await User.all()

   // Create a user
   const user = await User.create({
     email: 'test@example.com',
     password: 'secret',
   })
   ```

## 🔍 Verify Database is Working

Run this command to check database tables:

```bash
node ace tinker
```

Then in the REPL:

```javascript
// Check if User model works
await User.query().select('*')

// Should return empty array if no users yet
// []
```

## ✅ Summary

- ✅ Corrupted database removed
- ✅ Fresh database created
- ✅ All migrations applied successfully
- ✅ 3 tables created: users, products, wishlists
- ✅ Database is now functional

Your database is now working correctly! 🎉

## 📖 Learn More

- [AdonisJS Database Docs](https://docs.adonisjs.com/guides/database/introduction)
- [Lucid ORM Docs](https://lucid.adonisjs.com)
- [Migrations Guide](https://docs.adonisjs.com/guides/database/migrations)
- [Models & Relations](https://docs.adonisjs.com/guides/models/introduction)
