# Role-Based Page Structure

## 📁 Directory Organization

The application is now organized by user roles for better maintainability and scalability.

```
resources/views/pages/
├── user/                    # Customer-facing pages
│   ├── index.edge          # Home page
│   ├── menu.edge           # Menu listing
│   ├── about.edge          # About restaurant
│   ├── contact.edge        # Contact form
│   ├── search.edge         # Search & filter
│   ├── wishlist.edge       # User wishlist
│   └── product.edge        # Product details
│
└── admin/                   # Seller/Admin pages
    └── admin.edge          # Admin dashboard
```

## 🛣️ Route Groups

### User Routes (No Prefix)

- **Home:** `/` → `pages/user/index`
- **Menu:** `/menu` → `pages/user/menu`
- **About:** `/about` → `pages/user/about`
- **Contact:** `/contact` → `pages/user/contact`
- **Search:** `/search` → `pages/user/search`
- **Wishlist:** `/wishlist` → `pages/user/wishlist`
- **Product:** `/product?id={id}` → `pages/user/product`

### Admin Routes (Prefix: `/admin`)

- **Dashboard:** `/admin` → `pages/admin/admin`
- **Future:** `/admin/products` (commented in routes)
- **Future:** `/admin/orders` (commented in routes)

## 🎯 Benefits of Role-Based Organization

### 1. **Clear Separation of Concerns**

- User pages are isolated from admin pages
- Easy to identify which pages belong to which role

### 2. **Scalability**

- Easy to add new pages for each role
- Can apply role-specific middleware in the future

### 3. **Security Ready**

- Admin routes are grouped under `/admin` prefix
- Easy to add authentication middleware to entire admin group:
  ```typescript
  router
    .group(() => {
      // admin routes
    })
    .prefix('/admin')
    .middleware([auth, adminOnly]) // Future implementation
  ```

### 4. **Better Navigation**

- Users see URLs without `/user` prefix (cleaner)
- Admins access everything under `/admin` (clear distinction)

### 5. **Team Collaboration**

- Frontend developers can work on user pages
- Backend/Admin developers can work on admin pages
- Less merge conflicts

## 🔐 Future Authentication (When Backend is Added)

### Middleware Structure:

```typescript
// User routes - no authentication needed
router.group(() => {
  router.on('/').render('pages/user/index')
  // ... other public pages
})

// User routes - authentication required
router
  .group(() => {
    router.on('/wishlist').render('pages/user/wishlist')
    router.on('/profile').render('pages/user/profile')
  })
  .middleware(['auth'])

// Admin routes - authentication + role check
router
  .group(() => {
    router.on('/').render('pages/admin/admin')
    router.on('/products').render('pages/admin/products')
    router.on('/orders').render('pages/admin/orders')
  })
  .prefix('/admin')
  .middleware(['auth', 'role:admin'])
```

## 📝 Adding New Pages

### For User Pages:

1. Create file in `resources/views/pages/user/`
2. Add route in the **USER ROUTES** group in `start/routes.ts`
3. Add JavaScript handlers in `public/resources/js/pages.js`
4. Add styles in `resources/css/pages.css`

### For Admin Pages:

1. Create file in `resources/views/pages/admin/`
2. Add route in the **ADMIN ROUTES** group in `start/routes.ts`
3. Add JavaScript handlers in `public/resources/js/pages.js`
4. Add styles in `resources/css/pages.css`

## 🎨 Naming Conventions

### User Pages:

- Use descriptive names: `search.edge`, `wishlist.edge`, `product.edge`
- Focus on user-facing features

### Admin Pages:

- Use admin/management names: `admin.edge`, `products.edge`, `orders.edge`
- Focus on business management features

## 🚀 Example: Adding a New Admin Page

Let's say you want to add an **Orders Management** page:

1. **Create the view file:**

   ```bash
   # Create: resources/views/pages/admin/orders.edge
   ```

2. **Add the route:**

   ```typescript
   router
     .group(() => {
       router.on('/').render('pages/admin/admin')
       router.on('/orders').render('pages/admin/orders') // NEW
     })
     .prefix('/admin')
   ```

3. **Access it at:** `http://localhost:50988/admin/orders`

## 🌐 URL Structure

### Current URLs:

- ✅ User pages: Clean URLs without prefix
  - `/` (home)
  - `/menu`
  - `/wishlist`
- ✅ Admin pages: Grouped under `/admin`
  - `/admin` (dashboard)
  - `/admin/products` (future)
  - `/admin/orders` (future)

## 📊 Role Hierarchy

```
┌─────────────────────────────────────┐
│          PUBLIC ACCESS              │
│  (Anyone can access these pages)    │
│                                     │
│  • Home (/)                         │
│  • Menu (/menu)                     │
│  • About (/about)                   │
│  • Contact (/contact)               │
│  • Search (/search)                 │
│  • Product (/product)               │
└─────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────┐
│         USER FEATURES               │
│  (Requires customer account)        │
│                                     │
│  • Wishlist (/wishlist)            │
│  • Order History (future)          │
│  • Profile (future)                │
└─────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────┐
│         ADMIN FEATURES              │
│  (Requires seller/admin role)       │
│                                     │
│  • Dashboard (/admin)              │
│  • Manage Products (future)        │
│  • Manage Orders (future)          │
│  • View Analytics (future)         │
└─────────────────────────────────────┘
```

## 🔄 Migration Notes

All pages have been moved to role-based folders:

- ✅ 7 user pages moved to `pages/user/`
- ✅ 1 admin page moved to `pages/admin/`
- ✅ Routes updated with proper grouping
- ✅ No changes needed in page files themselves
- ✅ All functionality remains the same

## 📖 Related Files

- **Routes Definition:** `start/routes.ts`
- **User Pages:** `resources/views/pages/user/`
- **Admin Pages:** `resources/views/pages/admin/`
- **JavaScript Logic:** `public/resources/js/pages.js`
- **Styling:** `resources/css/pages.css`
- **Data Management:** `resources/js/store.js`

---

**Last Updated:** October 7, 2025
