# 🗄️ SQLite Database Implementation

## ✅ Migration from localStorage to SQLite

Your application now uses **SQLite database** instead of browser localStorage for data persistence!

## 📊 Database Schema

### **Products Table**

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  price INTEGER NOT NULL,
  category TEXT NOT NULL,
  badge TEXT NULL,
  description TEXT NOT NULL,
  ingredients TEXT NOT NULL,  -- JSON string array
  created_at DATETIME,
  updated_at DATETIME
)
```

### **Wishlists Table**

```sql
CREATE TABLE wishlists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  user_session TEXT NULL,  -- Session-based tracking
  created_at DATETIME,
  updated_at DATETIME,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
)
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│         Frontend (Browser)              │
│  - pages.js (UI Logic)                  │
│  - store.js (API Calls)                 │
└──────────────┬──────────────────────────┘
               │ Fetch API
               ▼
┌─────────────────────────────────────────┐
│         Backend (AdonisJS)              │
│  - ProductsController                   │
│  - WishlistsController                  │
└──────────────┬──────────────────────────┘
               │ Lucid ORM
               ▼
┌─────────────────────────────────────────┐
│         Database (SQLite)               │
│  - tmp/db.sqlite3                       │
│  - products table                       │
│  - wishlists table                      │
└─────────────────────────────────────────┘
```

## 🔌 API Endpoints

### Products API

| Method | Endpoint               | Description                  |
| ------ | ---------------------- | ---------------------------- |
| GET    | `/api/products`        | Get all products             |
| GET    | `/api/products/:id`    | Get single product           |
| GET    | `/api/products/search` | Search products with filters |
| POST   | `/api/products`        | Create new product           |
| PUT    | `/api/products/:id`    | Update product               |
| DELETE | `/api/products/:id`    | Delete product               |

#### Search Query Parameters:

- `query` - Search by name/description
- `category` - Filter by category (ricebowl, paket, minuman)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter

### Wishlist API

| Method | Endpoint              | Description                  |
| ------ | --------------------- | ---------------------------- |
| GET    | `/api/wishlist`       | Get user's wishlist          |
| GET    | `/api/wishlist/count` | Get wishlist item count      |
| POST   | `/api/wishlist`       | Add product to wishlist      |
| DELETE | `/api/wishlist/:id`   | Remove product from wishlist |
| DELETE | `/api/wishlist`       | Clear entire wishlist        |

## 📁 Files Created/Modified

### New Files Created:

1. **Models:**
   - `app/models/product.ts` - Product model with relations
   - `app/models/wishlist.ts` - Wishlist model with relations

2. **Migrations:**
   - `database/migrations/*_create_products_table.ts`
   - `database/migrations/*_create_wishlists_table.ts`

3. **Controllers:**
   - `app/controllers/products_controller.ts` - Product CRUD + Search
   - `app/controllers/wishlists_controller.ts` - Wishlist operations

4. **Seeders:**
   - `database/seeders/product_seeder.ts` - Default 8 products

### Modified Files:

1. **Routes:** `start/routes.ts` - Added API routes
2. **Store:** `resources/js/store.js` - Changed to use API
3. **Pages:** `public/resources/js/pages.js` - Updated to async/await

## 🔄 Data Flow Example

### Adding Product to Wishlist:

```javascript
// Frontend (pages.js)
addBtn.addEventListener('click', async () => {
  await window.addToWishlist(productId)
  await window.updateWishlistCount()
})

// API Layer (store.js)
async function addToWishlist(productId) {
  const response = await fetch('/api/wishlist', {
    method: 'POST',
    body: JSON.stringify({ productId })
  })
  return await response.json()
}

// Backend (wishlists_controller.ts)
async store({ request, session }: HttpContext) {
  const { productId } = request.only(['productId'])
  await Wishlist.create({
    productId,
    userSession: session.sessionId
  })
}

// Database
INSERT INTO wishlists (product_id, user_session) VALUES (?, ?)
```

## 🚀 Getting Started

### 1. Database Already Set Up ✅

```bash
✅ Migrations ran successfully
✅ Products table created
✅ Wishlists table created
✅ 8 default products seeded
```

### 2. Start the Server:

```bash
cd "d:/College/SMT 3/PPW/test-adonis"
npm run dev
```

### 3. Test the Application:

- **Home:** http://localhost:3333/
- **Menu:** http://localhost:3333/menu
- **Search:** http://localhost:3333/search
- **Admin:** http://localhost:3333/admin

### 4. Test API Endpoints:

```bash
# Get all products
curl http://localhost:3333/api/products

# Search products
curl "http://localhost:3333/api/products/search?category=ricebowl&minPrice=15000"

# Get wishlist
curl http://localhost:3333/api/wishlist

# Add to wishlist
curl -X POST http://localhost:3333/api/wishlist \
  -H "Content-Type: application/json" \
  -d '{"productId": 1}'
```

## 📊 Default Products Seeded

| ID  | Name              | Category | Price     | Badge   |
| --- | ----------------- | -------- | --------- | ------- |
| 1   | Nasi Katsu        | ricebowl | Rp 22,000 | popular |
| 2   | Nasi Telur Balado | ricebowl | Rp 18,000 | healthy |
| 3   | Nasi Ayam Rica    | ricebowl | Rp 20,000 | spicy   |
| 4   | Nasi Geprek       | ricebowl | Rp 19,000 | popular |
| 5   | Paket Hemat A     | paket    | Rp 25,000 | premium |
| 6   | Paket Hemat B     | paket    | Rp 28,000 | popular |
| 7   | Es Teh Manis      | minuman  | Rp 5,000  | -       |
| 8   | Jus Jeruk         | minuman  | Rp 10,000 | -       |

## 🔧 Database Commands

### View Database:

```bash
# Open SQLite database
sqlite3 tmp/db.sqlite3

# View all tables
.tables

# View products
SELECT * FROM products;

# View wishlists
SELECT * FROM wishlists;

# Exit SQLite
.exit
```

### Reset Database:

```bash
# Rollback migrations
node ace migration:rollback

# Run migrations again
node ace migration:run

# Seed database
node ace db:seed
```

### Fresh Database:

```bash
# Drop all tables and re-run everything
node ace migration:fresh --seed
```

## 🎯 Key Features

### ✅ Persistent Data

- Data survives server restarts
- Shared across all users (session-based wishlist)
- No more browser localStorage limitations

### ✅ Relational Database

- Foreign key constraints
- CASCADE delete (deleting product removes wishlist entries)
- Proper data integrity

### ✅ Session-Based Wishlist

- Each user session has own wishlist
- No authentication required yet
- Ready for user authentication later

### ✅ API-First Design

- RESTful API endpoints
- JSON responses
- Easy to integrate with mobile apps later

### ✅ Search & Filter

- Server-side filtering
- Multiple filter criteria
- Case-insensitive search

## 🔐 Session Management

### How It Works:

1. User visits website
2. AdonisJS creates session
3. Wishlist tied to session ID
4. Session persists across page loads
5. New browser = new session = new wishlist

### Future: User Authentication

When you add auth, change:

```typescript
// Current: Session-based
userSession: session.sessionId

// Future: User-based
userId: auth.user.id
```

## 📝 Models & Relationships

### Product Model:

```typescript
export default class Product extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @hasMany(() => Wishlist)
  declare wishlists: HasMany<typeof Wishlist>
}
```

### Wishlist Model:

```typescript
export default class Wishlist extends BaseModel {
  @column()
  declare productId: number

  @belongsTo(() => Product)
  declare product: BelongsTo<typeof Product>
}
```

## 🎨 Frontend Changes

### Before (localStorage):

```javascript
function getProducts() {
  return JSON.parse(localStorage.getItem('products') || '[]')
}
```

### After (API):

```javascript
async function getProducts() {
  const response = await fetch('/api/products')
  return await response.json()
}
```

## ⚡ Performance

### Benefits:

- ✅ Server-side filtering (faster searches)
- ✅ No JSON parsing overhead
- ✅ Indexed database queries
- ✅ Shared data across devices

### Considerations:

- Network latency for API calls
- Use loading states in UI
- Cache where appropriate

## 🐛 Troubleshooting

### Database Not Found:

```bash
# Re-run migrations
node ace migration:run
```

### No Products Showing:

```bash
# Re-seed database
node ace db:seed
```

### API Errors:

```bash
# Check server logs
# Verify database file exists: tmp/db.sqlite3
ls -la tmp/
```

### Session Issues:

```bash
# Clear browser cookies
# Restart server
```

## 📚 Resources

- **AdonisJS Lucid:** https://docs.adonisjs.com/guides/database/introduction
- **SQLite Docs:** https://www.sqlite.org/docs.html
- **API Testing:** Use Postman or Thunder Client

## 🎉 Summary

Your application now has:

- ✅ SQLite database storage
- ✅ RESTful API endpoints
- ✅ Product CRUD operations
- ✅ Wishlist management
- ✅ Search & filter functionality
- ✅ Session-based user tracking
- ✅ 8 pre-seeded products
- ✅ Full async/await implementation

**Database Location:** `tmp/db.sqlite3`

---

**Implementation Date:** October 8, 2025  
**Status:** ✅ Complete and Running  
**Server:** http://localhost:3333
