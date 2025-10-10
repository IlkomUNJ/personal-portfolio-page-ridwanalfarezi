// This file contains all page-specific JavaScript functionality

// Contact form handler
function handleFormSubmit(event) {
  event.preventDefault()
  alert('Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.')
  event.target.reset()
}
window.handleFormSubmit = handleFormSubmit

// Hamburger menu
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger')
  const navMenu = document.querySelector('.nav-menu')
  const body = document.body

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active')
      navMenu.classList.toggle('active')
      body.classList.toggle('menu-open')
    })

    const navLinks = document.querySelectorAll('.nav-link')
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
        body.classList.remove('menu-open')
      })
    })

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
        body.classList.remove('menu-open')
      }
    })

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
        body.classList.remove('menu-open')
      }
    })
  }

  // Initialize page-specific functionality
  initSearchPage()
  initProductPage()
  initWishlistPage()
  initAdminPage()
})

function initSearchPage() {
  const searchInput = document.getElementById('searchInput')
  if (!searchInput) return

  const searchBtn = document.getElementById('searchBtn')
  const categoryFilter = document.getElementById('categoryFilter')
  const priceFilter = document.getElementById('priceFilter')
  const resetBtn = document.getElementById('resetFilters')
  const resultsGrid = document.getElementById('resultsGrid')
  const resultCount = document.getElementById('resultCount')
  const noResults = document.getElementById('noResults')

  function displayResults(products) {
    if (products.length === 0) {
      resultsGrid.style.display = 'none'
      noResults.style.display = 'block'
      resultCount.textContent = ''
      return
    }

    resultsGrid.style.display = 'grid'
    noResults.style.display = 'none'
    resultCount.textContent = `(${products.length} menu ditemukan)`

    resultsGrid.innerHTML = products
      .map(
        (product) => `
      <div class="menu-item">
        <div class="menu-icon">${product.icon}</div>
        <div class="menu-content">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="menu-footer">
            <span class="price">${window.formatCurrency(product.price)}</span>
            ${product.badge ? `<span class="badge ${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
            <a href="/product?id=${product.id}" class="btn btn-sm btn-primary">Lihat Detail</a>
          </div>
        </div>
      </div>
    `
      )
      .join('')
  }

  async function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase()
    const category = categoryFilter.value
    const priceRange = priceFilter.value

    const params = {}
    if (searchTerm) params.query = searchTerm
    if (category) params.category = category
    if (priceRange) {
      const [min, max] = priceRange.split('-')
      if (min) params.minPrice = min
      if (max) params.maxPrice = max
    }

    const products = await window.searchProducts(params)
    displayResults(products)
  }

  async function loadAllProducts() {
    const products = await window.getProducts()
    displayResults(products)
  }

  searchBtn.addEventListener('click', filterProducts)
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') filterProducts()
  })
  categoryFilter.addEventListener('change', filterProducts)
  priceFilter.addEventListener('change', filterProducts)
  resetBtn.addEventListener('click', async () => {
    searchInput.value = ''
    categoryFilter.value = ''
    priceFilter.value = ''
    await loadAllProducts()
  })

  loadAllProducts()
}

async function initProductPage() {
  const productName = document.getElementById('productName')
  if (!productName) return

  const urlParams = new URLSearchParams(window.location.search)
  const productId = parseInt(urlParams.get('id'))

  if (!productId) {
    productName.textContent = 'Produk tidak ditemukan'
    return
  }

  const product = await window.getProduct(productId)

  if (!product) {
    productName.textContent = 'Produk tidak ditemukan'
    return
  }

  document.getElementById('productIcon').textContent = product.icon
  document.getElementById('productName').textContent = product.name
  document.getElementById('productPrice').textContent = window.formatCurrency(product.price)
  document.getElementById('productDescription').textContent = product.description
  document.getElementById('productCategory').textContent = getCategoryName(product.category)

  const badgeEl = document.getElementById('productBadge')
  if (product.badge) {
    badgeEl.className = `badge ${product.badge}`
    badgeEl.textContent = getBadgeText(product.badge)
    badgeEl.style.display = 'inline-block'
  }

  const ingredientsEl = document.getElementById('productIngredients')
  ingredientsEl.innerHTML = product.ingredients.map((ing) => `<li>${ing}</li>`).join('')

  const addBtn = document.getElementById('addToWishlistBtn')
  const successMsg = document.getElementById('wishlistSuccess')

  addBtn.addEventListener('click', async () => {
    try {
      await window.addToWishlist(productId)
      successMsg.style.display = 'block'
      await window.updateWishlistCount()
      setTimeout(() => (successMsg.style.display = 'none'), 3000)
    } catch (error) {
      alert(error.message || 'Menu ini sudah ada di wishlist Anda!')
    }
  })

  // Load related products
  const products = await window.getProducts()
  const relatedProducts = products
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, 3)
  const relatedEl = document.getElementById('relatedProducts')
  relatedEl.innerHTML = relatedProducts
    .map(
      (p) => `
    <div class="menu-item">
      <div class="menu-icon">${p.icon}</div>
      <div class="menu-content">
        <h3>${p.name}</h3>
        <p>${p.description.substring(0, 80)}...</p>
        <div class="menu-footer">
          <span class="price">${window.formatCurrency(p.price)}</span>
          <a href="/product?id=${p.id}" class="btn btn-sm btn-primary">Lihat</a>
        </div>
      </div>
    </div>
  `
    )
    .join('')
}

function initWishlistPage() {
  const wishlistItems = document.getElementById('wishlistItems')
  if (!wishlistItems) return

  const wishlistEmpty = document.getElementById('wishlistEmpty')
  const wishlistSummary = document.getElementById('wishlistSummary')
  const clearBtn = document.getElementById('clearWishlist')

  async function displayWishlist() {
    const wishlist = await window.getWishlist()

    if (wishlist.length === 0) {
      wishlistEmpty.style.display = 'block'
      wishlistItems.style.display = 'none'
      wishlistSummary.style.display = 'none'
      return
    }

    wishlistEmpty.style.display = 'none'
    wishlistItems.style.display = 'grid'
    wishlistSummary.style.display = 'block'

    wishlistItems.innerHTML = wishlist
      .map(
        (item) => `
      <div class="wishlist-item" data-id="${item.id}">
        <div class="wishlist-icon">${item.icon}</div>
        <div class="wishlist-content">
          <h3>${item.name}</h3>
          <p class="wishlist-price">${window.formatCurrency(item.price)}</p>
          <p class="wishlist-desc">${item.description.substring(0, 100)}...</p>
          <div class="wishlist-actions">
            <a href="/product?id=${item.id}" class="btn btn-sm btn-outline">Lihat Detail</a>
            <button class="btn btn-sm btn-danger remove-btn" data-id="${item.id}">Hapus</button>
          </div>
        </div>
      </div>
    `
      )
      .join('')

    const total = wishlist.reduce((sum, item) => sum + item.price, 0)
    document.getElementById('totalItems').textContent = wishlist.length
    document.getElementById('totalPrice').textContent = window.formatCurrency(total)

    document.querySelectorAll('.remove-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = parseInt(btn.dataset.id)
        await window.removeFromWishlist(id)
        await displayWishlist()
        await window.updateWishlistCount()
      })
    })
  }

  clearBtn.addEventListener('click', async () => {
    if (confirm('Hapus semua item dari wishlist?')) {
      await window.clearWishlist()
      await displayWishlist()
      await window.updateWishlistCount()
    }
  })

  displayWishlist()
}

function initAdminPage() {
  const tabBtns = document.querySelectorAll('.tab-btn')
  if (tabBtns.length === 0) return

  const tabContents = document.querySelectorAll('.tab-content')

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab

      tabBtns.forEach((b) => b.classList.remove('active'))
      tabContents.forEach((c) => c.classList.remove('active'))

      btn.classList.add('active')
      document.getElementById(`${tab}-tab`).classList.add('active')
    })
  })

  async function displayProductsTable() {
    const tbody = document.getElementById('productsTableBody')
    const products = await window.getProducts()

    tbody.innerHTML = products
      .map(
        (p) => `
      <tr>
        <td><span class="table-icon">${p.icon}</span></td>
        <td>${p.name}</td>
        <td>${getCategoryName(p.category)}</td>
        <td>${window.formatCurrency(p.price)}</td>
        <td>${p.badge ? `<span class="badge ${p.badge}">${getBadgeText(p.badge)}</span>` : '-'}</td>
        <td>
          <button class="btn btn-sm btn-outline delete-btn" data-id="${p.id}">Hapus</button>
        </td>
      </tr>
    `
      )
      .join('')

    document.querySelectorAll('.delete-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (confirm('Hapus menu ini?')) {
          const id = parseInt(btn.dataset.id)
          await window.deleteProduct(id)
          await displayProductsTable()
        }
      })
    })
  }

  const addForm = document.getElementById('addProductForm')
  const addSuccess = document.getElementById('addSuccess')

  addForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const newProduct = {
      name: document.getElementById('productNameInput').value,
      icon: document.getElementById('productIconInput').value,
      price: parseInt(document.getElementById('productPriceInput').value),
      category: document.getElementById('productCategoryInput').value,
      badge: document.getElementById('productBadgeInput').value,
      description: document.getElementById('productDescriptionInput').value,
      ingredients: document
        .getElementById('productIngredientsInput')
        .value.split(',')
        .map((s) => s.trim()),
    }

    await window.saveProduct(newProduct)

    addForm.reset()
    addSuccess.style.display = 'block'
    setTimeout(() => (addSuccess.style.display = 'none'), 3000)

    await displayProductsTable()
  })

  async function displayWishlists() {
    const container = document.getElementById('wishlistsData')
    const wishlist = await window.getWishlist()

    if (wishlist.length === 0) {
      container.innerHTML = '<p class="no-data">Belum ada wishlist dari pelanggan</p>'
      return
    }

    const total = wishlist.reduce((sum, item) => sum + item.price, 0)

    container.innerHTML = `
      <div class="wishlist-summary-admin">
        <div class="summary-item">
          <h3>Total Items</h3>
          <p class="big-number">${wishlist.length}</p>
        </div>
        <div class="summary-item">
          <h3>Total Nilai</h3>
          <p class="big-number">${window.formatCurrency(total)}</p>
        </div>
      </div>
      <div class="wishlist-items-admin">
        ${wishlist
          .map(
            (item) => `
          <div class="wishlist-card">
            <div class="card-icon">${item.icon}</div>
            <div class="card-content">
              <h4>${item.name}</h4>
              <p>${window.formatCurrency(item.price)}</p>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `
  }

  document.getElementById('exportProducts').addEventListener('click', async () => {
    const products = await window.getProducts()
    const dataStr = JSON.stringify(products, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'products.json'
    link.click()
  })

  displayProductsTable()
  displayWishlists()
}

function getBadgeText(badge) {
  const badges = { popular: 'Favorit', healthy: 'Hemat', spicy: 'Enak', premium: 'Premium' }
  return badges[badge] || badge
}

function getCategoryName(cat) {
  const categories = { ricebowl: 'Ricebowl Populer', paket: 'Paket Hemat', minuman: 'Minuman' }
  return categories[cat] || cat
}
