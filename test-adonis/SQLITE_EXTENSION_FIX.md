# SQLite Extension Issue - Solution

## 🐛 The Problem

The VS Code SQLite extension (`alexcvzz.vscode-sqlite` v0.14.1) has a bug where it uses incorrect SQL syntax:

```
Parse error: no such column: "table" - should this be a string literal in single-quotes?
WHERE (type="table" OR type="view")
```

**The extension is using double quotes (`"table"`) instead of single quotes (`'table'`)**, which is invalid SQL syntax.

## ✅ Your Database is Actually Fine!

I verified your database is working correctly:

```bash
$ sqlite3 tmp/db.sqlite3 "SELECT name FROM sqlite_master WHERE type='table';"
adonis_schema
sqlite_sequence
adonis_schema_versions
users
products
wishlists
```

All tables exist and are accessible. **The problem is with the VS Code extension, not your database.**

## 🔧 Solutions

### Option 1: Use Better SQLite Extension (RECOMMENDED)

Uninstall the current buggy extension and install one of these better alternatives:

#### **SQLite Viewer** (Best UI, Most Popular)

```vscode-extensions
qwtel.sqlite-viewer
```

- ✅ 2.3M+ downloads
- ✅ 4.5★ rating
- ✅ Modern UI
- ✅ Read-only viewer (safe)
- ✅ Works in browser and desktop

#### **Database Client** (Full Featured)

```vscode-extensions
cweijan.vscode-database-client2
```

- ✅ 894K+ downloads
- ✅ 4.2★ rating
- ✅ Supports MySQL, SQLite, PostgreSQL
- ✅ Edit data directly
- ✅ Execute SQL queries

#### **SQLTools + SQLite Driver** (Professional)

```vscode-extensions
mtxr.sqltools,mtxr.sqltools-driver-sqlite
```

- ✅ 5.7M+ downloads
- ✅ 3.5★ rating
- ✅ Professional SQL management
- ✅ IntelliSense for SQL
- ✅ Connection management

### Option 2: Use SQLite Command Line

You already have `sqlite3` installed and working!

```bash
# Open database
sqlite3 tmp/db.sqlite3

# List tables
.tables

# View table structure
.schema users

# Query data
SELECT * FROM users;

# Exit
.quit
```

### Option 3: Use Node.js to Query Database

Create a script to view your data:

```javascript
// scripts/view-db.js
import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import Product from '#models/product'
import Wishlist from '#models/wishlist'

// View all users
const users = await User.all()
console.log('Users:', users.length)

// View all products
const products = await Product.all()
console.log('Products:', products.length)

// View all wishlists
const wishlists = await Wishlist.all()
console.log('Wishlists:', wishlists.length)

// Close connection
await db.manager.close()
```

Run it:

```bash
node ace run scripts/view-db.js
```

### Option 4: Use AdonisJS Tinker (Interactive Shell)

```bash
node ace tinker
```

Then interact with your database:

```javascript
// Load User model
const User = (await import('#models/user')).default

// Get all users
await User.all()

// Create a user
await User.create({
  email: 'test@example.com',
  password: 'secret123',
})

// Query users
await User.query().where('email', 'test@example.com').first()

// Same for Products and Wishlists
const Product = (await import('#models/product')).default
await Product.all()

const Wishlist = (await import('#models/wishlist')).default
await Wishlist.all()
```

## 🎯 Recommended: Install SQLite Viewer

**This is the easiest and best solution:**

1. **Uninstall buggy extension**:
   - Press `Ctrl+Shift+X`
   - Search "SQLite"
   - Find "SQLite" by alexcvzz
   - Click "Uninstall"

2. **Install SQLite Viewer**:

   ```vscode-extensions
   qwtel.sqlite-viewer
   ```

3. **Use it**:
   - Right-click on `tmp/db.sqlite3` in VS Code
   - Select "Open with SQLite Viewer"
   - Browse your tables visually!

## 📊 Quick Database Inspection Commands

### Using SQLite3 CLI

```bash
# View all tables
sqlite3 tmp/db.sqlite3 ".tables"

# View table structure
sqlite3 tmp/db.sqlite3 ".schema users"
sqlite3 tmp/db.sqlite3 ".schema products"
sqlite3 tmp/db.sqlite3 ".schema wishlists"

# Count records
sqlite3 tmp/db.sqlite3 "SELECT COUNT(*) FROM users;"
sqlite3 tmp/db.sqlite3 "SELECT COUNT(*) FROM products;"
sqlite3 tmp/db.sqlite3 "SELECT COUNT(*) FROM wishlists;"

# View all data
sqlite3 tmp/db.sqlite3 "SELECT * FROM users;"
sqlite3 tmp/db.sqlite3 "SELECT * FROM products;"
sqlite3 tmp/db.sqlite3 "SELECT * FROM wishlists;"
```

### Using AdonisJS

```bash
# Interactive shell
node ace tinker

# List all routes
node ace list:routes

# Check database connection
node ace db:check
```

## 🔍 Verify Your Database Structure

Your database has these tables:

1. **users** - Authentication
   - id
   - email
   - password
   - created_at
   - updated_at

2. **products** - Product catalog
   - id
   - name
   - icon
   - price
   - category
   - badge (nullable)
   - description
   - ingredients (JSON string)
   - created_at
   - updated_at

3. **wishlists** - User wishlists
   - (structure depends on your migration)

4. **adonis_schema** - Migration tracking (system table)
5. **adonis_schema_versions** - Migration versions (system table)

## ✅ Action Items

**Do this now:**

1. ✅ **Don't worry** - Your database is perfectly fine
2. ✅ **Uninstall** the buggy `alexcvzz.vscode-sqlite` extension
3. ✅ **Install** SQLite Viewer extension (recommended)
4. ✅ **Use** SQLite CLI for quick queries
5. ✅ **Use** `node ace tinker` for interactive database access

## 📚 Useful Resources

### Database Management

- [AdonisJS Database Guide](https://docs.adonisjs.com/guides/database/introduction)
- [Lucid ORM Models](https://docs.adonisjs.com/guides/models/introduction)
- [Query Builder](https://docs.adonisjs.com/guides/database/query-builder)

### SQLite Resources

- [SQLite CLI Documentation](https://sqlite.org/cli.html)
- [SQLite SQL Syntax](https://sqlite.org/lang.html)

## 🎉 Summary

- ❌ **Problem**: Buggy VS Code extension using wrong SQL syntax
- ✅ **Database**: Working perfectly fine
- ✅ **Solution**: Use SQLite Viewer or SQLite CLI instead
- ✅ **Verified**: All 3 tables exist and are accessible

**Your database is healthy - just use a different tool to view it!** 🚀
