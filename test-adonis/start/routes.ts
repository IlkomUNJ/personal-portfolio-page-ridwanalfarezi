/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const ProductsController = () => import('#controllers/products_controller')
const WishlistsController = () => import('#controllers/wishlists_controller')

// ===============================
// API ROUTES
// ===============================
router
  .group(() => {
    // Products API
    router.get('/products', [ProductsController, 'index'])
    router.get('/products/search', [ProductsController, 'search'])
    router.get('/products/:id', [ProductsController, 'show'])
    router.post('/products', [ProductsController, 'store'])
    router.put('/products/:id', [ProductsController, 'update'])
    router.delete('/products/:id', [ProductsController, 'destroy'])

    // Wishlist API
    router.get('/wishlist', [WishlistsController, 'index'])
    router.get('/wishlist/count', [WishlistsController, 'count'])
    router.post('/wishlist', [WishlistsController, 'store'])
    router.delete('/wishlist/:id', [WishlistsController, 'destroy'])
    router.delete('/wishlist', [WishlistsController, 'clear'])
  })
  .prefix('/api')

// ===============================
// USER ROUTES (Customer-facing)
// ===============================
router.group(() => {
  router.on('/').render('pages/user/index')
  router.on('/menu').render('pages/user/menu')
  router.on('/about').render('pages/user/about')
  router.on('/contact').render('pages/user/contact')
  router.on('/search').render('pages/user/search')
  router.on('/wishlist').render('pages/user/wishlist')
  router.on('/product').render('pages/user/product')
})

// ===============================
// ADMIN ROUTES (Seller dashboard)
// ===============================
router
  .group(() => {
    router.on('/').render('pages/admin/admin')
    // Future admin routes can be added here:
    // router.on('/products').render('pages/admin/products')
    // router.on('/orders').render('pages/admin/orders')
  })
  .prefix('/admin')
