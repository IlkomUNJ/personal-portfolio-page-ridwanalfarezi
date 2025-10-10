# Application Structure - Visual Guide

## 🏗️ Complete Architecture

```
test-adonis/
│
├── 📁 resources/
│   ├── 📁 views/
│   │   ├── 📁 components/
│   │   │   └── 📁 layout/
│   │   │       └── app.edge              # Main layout wrapper
│   │   │
│   │   ├── 📁 partials/
│   │   │   ├── header.edge               # Navigation header
│   │   │   └── footer.edge               # Footer
│   │   │
│   │   └── 📁 pages/
│   │       ├── 📁 user/                  # 👥 USER PAGES (7)
│   │       │   ├── index.edge            #    / (Home)
│   │       │   ├── menu.edge             #    /menu
│   │       │   ├── about.edge            #    /about
│   │       │   ├── contact.edge          #    /contact
│   │       │   ├── search.edge           #    /search
│   │       │   ├── wishlist.edge         #    /wishlist
│   │       │   └── product.edge          #    /product?id={id}
│   │       │
│   │       ├── 📁 admin/                 # 👨‍💼 ADMIN PAGES (1+)
│   │       │   └── admin.edge            #    /admin (Dashboard)
│   │       │
│   │       └── 📁 errors/
│   │           ├── not_found.edge
│   │           └── server_error.edge
│   │
│   ├── 📁 css/
│   │   ├── base.css                      # Variables, reset
│   │   ├── layout.css                    # Header, footer
│   │   ├── components.css                # Buttons, cards
│   │   ├── pages.css                     # Page-specific
│   │   ├── responsive.css                # Media queries
│   │   └── main.css                      # Main import
│   │
│   └── 📁 js/
│       ├── app.js                        # Hamburger menu
│       └── store.js                      # Data management
│
├── 📁 public/
│   └── 📁 resources/
│       └── 📁 js/
│           └── pages.js                  # Page functions
│
├── 📁 start/
│   ├── routes.ts                         # ⭐ Routes (grouped)
│   ├── kernel.ts
│   └── env.ts
│
├── 📁 config/
├── 📁 app/
└── 📄 Documentation Files
    ├── FEATURES.md                       # Feature list
    ├── ROLE_STRUCTURE.md                 # Role docs
    ├── MIGRATION_SUMMARY.md              # Migration info
    └── STRUCTURE.md                      # This file
```

## 🛣️ Route Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      APPLICATION                        │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
         ┌────────────────┴────────────────┐
         │                                 │
         ▼                                 ▼
┌─────────────────┐              ┌─────────────────┐
│   USER ROUTES   │              │  ADMIN ROUTES   │
│   (No Prefix)   │              │  (/admin/*)     │
└─────────────────┘              └─────────────────┘
         │                                 │
         ├─► /                             ├─► /admin
         ├─► /menu                         ├─► /admin/products (future)
         ├─► /about                        └─► /admin/orders (future)
         ├─► /contact
         ├─► /search
         ├─► /wishlist
         └─► /product?id={id}
```

## 🎭 Component Hierarchy

```
┌──────────────────────────────────────────────────────┐
│                  components/layout/app.edge          │
│  ┌────────────────────────────────────────────────┐  │
│  │            partials/header.edge                │  │
│  │  • Logo                                        │  │
│  │  • Navigation Menu                             │  │
│  │  • Wishlist Badge                              │  │
│  │  • Hamburger (Mobile)                          │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │         @slot('main') - PAGE CONTENT           │  │
│  │                                                │  │
│  │  USER PAGES:           ADMIN PAGES:           │  │
│  │  • index.edge          • admin.edge           │  │
│  │  • menu.edge             - Products Tab       │  │
│  │  • about.edge            - Add Product Tab    │  │
│  │  • contact.edge          - Wishlists Tab      │  │
│  │  • search.edge                                │  │
│  │  • wishlist.edge                              │  │
│  │  • product.edge                               │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │            partials/footer.edge                │  │
│  │  • Quick Links                                 │  │
│  │  • Contact Info                                │  │
│  │  • Social Media                                │  │
│  │  • Copyright                                   │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

## 📊 Data Flow

```
┌──────────────┐
│  User Action │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────┐
│  pages.js (Event Handlers)   │
│  • initSearchPage()           │
│  • initProductPage()          │
│  • initWishlistPage()         │
│  • initAdminPage()            │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│  store.js (Data Layer)        │
│  • getProducts()              │
│  • saveProducts()             │
│  • getWishlist()              │
│  • saveWishlist()             │
│  • updateWishlistCount()      │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│  localStorage (Persistence)   │
│  • products: [...]            │
│  • wishlist: [...]            │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│  UI Update (DOM Manipulation)│
└──────────────────────────────┘
```

## 🎨 CSS Architecture

```
main.css (Entry Point)
├── @import base.css
│   ├── :root variables (colors, fonts)
│   ├── CSS reset
│   └── Base typography
│
├── @import layout.css
│   ├── .header
│   ├── .nav-menu
│   ├── .footer
│   └── .container
│
├── @import components.css
│   ├── .btn (buttons)
│   ├── .card
│   ├── .badge
│   └── .form-group
│
├── @import pages.css
│   ├── .hero (home)
│   ├── .menu-item (menu)
│   ├── .search-section (search)
│   ├── .product-detail (product)
│   ├── .wishlist-section (wishlist)
│   └── .admin-section (admin)
│
└── @import responsive.css
    ├── @media (max-width: 768px)
    └── @media (max-width: 480px)
```

## 🔐 Future Authentication Flow

```
Request
  │
  ▼
┌─────────────────┐
│  Public Routes  │  No Auth Required
│  • /            │  ─────────────────►  Render Page
│  • /menu        │
│  • /about       │
└─────────────────┘
  │
  ▼
┌─────────────────┐
│  User Routes    │  Auth Required
│  • /wishlist    │  ───► Check Login ───► Render Page
│  • /profile     │         │
└─────────────────┘         ├─► Not Logged In → Redirect to Login
  │                         └─► Logged In → Continue
  ▼
┌─────────────────┐
│  Admin Routes   │  Auth + Role Required
│  • /admin       │  ───► Check Login ───► Check Role ───► Render
│  • /admin/*     │         │                  │
└─────────────────┘         │                  ├─► Not Admin → 403
                            │                  └─► Is Admin → Continue
                            └─► Not Logged In → Redirect to Login
```

## 📦 Page Dependencies

### User Pages:

```
index.edge
├── Requires: None (Home page)
├── Uses: Hero, Popular items, Features
└── JavaScript: None (static content)

menu.edge
├── Requires: store.js (products data)
├── Uses: Menu items grid
└── JavaScript: None (display only)

search.edge
├── Requires: store.js, pages.js
├── Uses: Search filters, Results grid
└── JavaScript: initSearchPage()

product.edge
├── Requires: store.js, pages.js
├── Uses: Product details, Related products
└── JavaScript: initProductPage()

wishlist.edge
├── Requires: store.js, pages.js
├── Uses: Wishlist items, Summary
└── JavaScript: initWishlistPage()

about.edge
├── Requires: None
├── Uses: About content
└── JavaScript: None (static content)

contact.edge
├── Requires: pages.js
├── Uses: Contact form
└── JavaScript: handleFormSubmit()
```

### Admin Pages:

```
admin.edge
├── Requires: store.js, pages.js
├── Uses: Tab system, Tables, Forms
└── JavaScript: initAdminPage()
    ├── displayProductsTable()
    ├── addProductForm()
    └── displayWishlists()
```

## 🎯 Request Lifecycle

```
1. User opens browser
   └─► http://localhost:50988/

2. AdonisJS receives request
   └─► Routes match in start/routes.ts

3. Route handler executes
   └─► router.on('/').render('pages/user/index')

4. Edge template engine processes
   └─► Loads components/layout/app.edge
       ├─► Includes partials/header.edge
       ├─► Renders pages/user/index.edge
       └─► Includes partials/footer.edge

5. Vite bundles assets
   └─► CSS: resources/css/main.css
   └─► JS: resources/js/app.js, store.js

6. Browser loads page
   └─► Executes JavaScript
       ├─► store.js initializes localStorage
       ├─► app.js sets up hamburger menu
       └─► pages.js runs page-specific functions

7. User interacts
   └─► JavaScript updates DOM
   └─► localStorage persists data
```

## 🚀 Quick Navigation

- **Features:** See `FEATURES.md`
- **Roles:** See `ROLE_STRUCTURE.md`
- **Migration:** See `MIGRATION_SUMMARY.md`
- **This File:** Complete structure overview

---

**Last Updated:** October 7, 2025  
**Purpose:** Visual documentation of application architecture
