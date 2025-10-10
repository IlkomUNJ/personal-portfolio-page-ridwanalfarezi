# Warung Nasi Bahagia - E-Commerce Features

## 🎯 Completed Features

### Frontend-Only E-Commerce System

This application uses **localStorage** for data persistence - no backend required!

## 📱 User Features

### 1. **Home Page** (`/`)

- Hero section with branding
- Popular ricebowls showcase
- Features highlight
- Call-to-action buttons

### 2. **Search & Filter** (`/search`)

- **Search by name/description**
- **Filter by category:**
  - Ricebowl Populer
  - Paket Hemat
  - Minuman
- **Filter by price range:**
  - < Rp 15,000
  - Rp 15,000 - Rp 25,000
  - Rp 25,000 - Rp 35,000
  - > Rp 35,000
- Real-time search results
- Reset filters button

### 3. **Product Detail** (`/product?id={id}`)

- Large product display with emoji icon
- Price, category, and badges
- Full description
- Ingredients list
- Add to wishlist button
- Related products section

### 4. **Wishlist** (`/wishlist`)

- View all wishlist items
- Item cards with details
- Total items count
- Total price calculation
- Remove individual items
- Clear all wishlist button
- Order confirmation (Order via WhatsApp)

### 5. **Menu Page** (`/menu`)

- Complete menu listing
- Category badges
- Price display
- View details for each item

### 6. **About Page** (`/about`)

- Restaurant story
- Values and mission
- Operating hours
- Location info

### 7. **Contact Page** (`/contact`)

- Contact form with validation
- Operating hours
- WhatsApp contact
- Email contact
- Physical address

## 👨‍💼 Seller Features

### 8. **Admin Dashboard** (`/admin`)

#### Products Tab

- View all products in a table
- Product icons, names, categories, prices, badges
- Delete products
- Export products to JSON

#### Add Product Tab

- Add new menu items with form:
  - Product name
  - Product icon (emoji)
  - Price
  - Category
  - Badge (optional)
  - Description
  - Ingredients (comma-separated)
- Form validation
- Success message on add

#### Wishlists Tab

- View all customer wishlists
- Total items count
- Total value calculation
- Wishlist items grid display

## 🎨 Design Features

- **Responsive Design:** Mobile-first, works on all devices
- **Hamburger Menu:** Mobile navigation
- **Color Scheme:** Orange theme with cream accents
- **Typography:** Clean, readable fonts
- **Animations:** Smooth transitions and hover effects
- **Badge System:** Popular, Hemat, Enak, Premium

## 💾 Data Management

### Default Products (8 items):

1. **Nasi Katsu** - Rp 22,000 (Ricebowl, Popular)
2. **Nasi Telur Balado** - Rp 18,000 (Ricebowl, Healthy)
3. **Nasi Ayam Rica** - Rp 20,000 (Ricebowl, Spicy)
4. **Nasi Geprek** - Rp 19,000 (Ricebowl, Popular)
5. **Paket Hemat A** - Rp 25,000 (Paket, Premium)
6. **Paket Hemat B** - Rp 28,000 (Paket, Popular)
7. **Es Teh Manis** - Rp 5,000 (Minuman)
8. **Jus Jeruk** - Rp 10,000 (Minuman)

### LocalStorage Keys:

- `products`: Array of all menu products
- `wishlist`: Array of user's wishlist items

### Data Persistence:

- Products are initialized on first load
- Wishlist persists across sessions
- Admin can add/delete products
- All changes saved to localStorage

## 🛠️ Technical Stack

- **Framework:** AdonisJS 6
- **Template Engine:** Edge (with modern @layout.app syntax)
- **Build Tool:** Vite
- **Styling:** Modular CSS
  - base.css (variables, reset)
  - layout.css (header, footer, container)
  - components.css (buttons, cards, forms)
  - pages.css (page-specific styles)
  - responsive.css (media queries)
- **JavaScript:** Vanilla JS (no frameworks)
- **Data Storage:** LocalStorage

## 📁 File Structure (Role-Based Organization)

```
resources/
├── views/
│   ├── components/
│   │   └── layout/
│   │       └── app.edge          # Main layout
│   ├── partials/
│   │   ├── header.edge           # Navigation header
│   │   └── footer.edge           # Footer
│   └── pages/
│       ├── user/                 # ⭐ USER PAGES
│       │   ├── index.edge        # Home page
│       │   ├── menu.edge         # Menu listing
│       │   ├── about.edge        # About page
│       │   ├── contact.edge      # Contact page
│       │   ├── search.edge       # Search & filter
│       │   ├── product.edge      # Product detail
│       │   └── wishlist.edge     # Wishlist page
│       └── admin/                # ⭐ ADMIN PAGES
│           └── admin.edge        # Admin dashboard
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── pages.css
│   ├── responsive.css
│   └── main.css                  # Main import file
└── js/
    ├── app.js                    # Hamburger menu
    └── store.js                  # Data management

public/
└── resources/
    └── js/
        └── pages.js              # Page-specific functions

start/
└── routes.ts                     # ⭐ Routes grouped by role
```

## 🚀 Usage

### Start Development Server:

```bash
cd test-adonis
npm run dev
```

### Access Application:

#### 👥 User Pages (Public):

- **Home:** http://localhost:50988/
- **Menu:** http://localhost:50988/menu
- **About:** http://localhost:50988/about
- **Contact:** http://localhost:50988/contact
- **Search:** http://localhost:50988/search
- **Wishlist:** http://localhost:50988/wishlist
- **Product:** http://localhost:50988/product?id={id}

#### 👨‍💼 Admin Pages (Seller Dashboard):

- **Dashboard:** http://localhost:50988/admin

> **Note:** Pages are now organized by roles in the file structure:
>
> - User pages: `resources/views/pages/user/`
> - Admin pages: `resources/views/pages/admin/`
> - See `ROLE_STRUCTURE.md` for detailed documentation

## 🔧 Key Functions (store.js)

```javascript
getProducts() // Get all products
saveProducts(products) // Save products array
getWishlist() // Get wishlist items
saveWishlist(wishlist) // Save wishlist array
updateWishlistCount() // Update header badge count
formatCurrency(amount) // Format to Rupiah
initializeProducts() // Seed default data
```

## 📱 Responsive Breakpoints

- **Desktop:** > 768px
- **Tablet:** 481px - 768px
- **Mobile:** ≤ 480px

## 🎉 Future Enhancements (Optional)

- User authentication
- Backend API integration
- Payment gateway
- Order tracking
- Reviews and ratings
- Product images (replace emoji icons)
- Shopping cart (separate from wishlist)
- Email notifications
- Analytics dashboard
- Inventory management
- Multi-language support

## 📝 Notes

- All data is stored in browser localStorage
- Clearing browser data will reset products/wishlist
- Admin dashboard accessible to anyone (no authentication)
- Wishlist badge updates automatically
- Products can be exported as JSON from admin panel
- Contact form currently shows alert (no backend processing)

---

**Built with ❤️ for Warung Nasi Bahagia**
