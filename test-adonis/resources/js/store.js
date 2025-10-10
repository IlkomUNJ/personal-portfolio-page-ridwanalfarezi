// ==================== API-BASED DATA STORAGE ====================
// Replace localStorage with SQLite database via API

const API_BASE = '/api'

// ==================== PRODUCTS API ====================
async function getProducts() {
  try {
    const response = await fetch(`${API_BASE}/products`)
    if (!response.ok) throw new Error('Failed to fetch products')
    return await response.json()
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

async function getProduct(id) {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`)
    if (!response.ok) throw new Error('Failed to fetch product')
    return await response.json()
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

async function saveProduct(productData) {
  try {
    const response = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    })
    if (!response.ok) throw new Error('Failed to save product')
    return await response.json()
  } catch (error) {
    console.error('Error saving product:', error)
    return null
  }
}

async function updateProduct(id, productData) {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    })
    if (!response.ok) throw new Error('Failed to update product')
    return await response.json()
  } catch (error) {
    console.error('Error updating product:', error)
    return null
  }
}

async function deleteProduct(id) {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete product')
    return await response.json()
  } catch (error) {
    console.error('Error deleting product:', error)
    return null
  }
}

async function searchProducts(params) {
  try {
    const queryString = new URLSearchParams(params).toString()
    const response = await fetch(`${API_BASE}/products/search?${queryString}`)
    if (!response.ok) throw new Error('Failed to search products')
    return await response.json()
  } catch (error) {
    console.error('Error searching products:', error)
    return []
  }
}

// ==================== WISHLIST API ====================
async function getWishlist() {
  try {
    const response = await fetch(`${API_BASE}/wishlist`)
    if (!response.ok) throw new Error('Failed to fetch wishlist')
    return await response.json()
  } catch (error) {
    console.error('Error fetching wishlist:', error)
    return []
  }
}

async function addToWishlist(productId) {
  try {
    const response = await fetch(`${API_BASE}/wishlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to add to wishlist')
    }
    return await response.json()
  } catch (error) {
    console.error('Error adding to wishlist:', error)
    throw error
  }
}

async function removeFromWishlist(productId) {
  try {
    const response = await fetch(`${API_BASE}/wishlist/${productId}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to remove from wishlist')
    return await response.json()
  } catch (error) {
    console.error('Error removing from wishlist:', error)
    return null
  }
}

async function clearWishlist() {
  try {
    const response = await fetch(`${API_BASE}/wishlist`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to clear wishlist')
    return await response.json()
  } catch (error) {
    console.error('Error clearing wishlist:', error)
    return null
  }
}

async function getWishlistCount() {
  try {
    const response = await fetch(`${API_BASE}/wishlist/count`)
    if (!response.ok) throw new Error('Failed to fetch wishlist count')
    const data = await response.json()
    return data.count
  } catch (error) {
    console.error('Error fetching wishlist count:', error)
    return 0
  }
}

// ==================== UI HELPERS ====================
async function updateWishlistCount() {
  const count = await getWishlistCount()
  const badge = document.getElementById('wishlistCount')
  if (badge) {
    badge.textContent = count
    badge.style.display = count > 0 ? 'flex' : 'none'
  }
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  updateWishlistCount()
})

// ==================== EXPORT TO WINDOW ====================
window.getProducts = getProducts
window.getProduct = getProduct
window.saveProduct = saveProduct
window.updateProduct = updateProduct
window.deleteProduct = deleteProduct
window.searchProducts = searchProducts
window.getWishlist = getWishlist
window.addToWishlist = addToWishlist
window.removeFromWishlist = removeFromWishlist
window.clearWishlist = clearWishlist
window.getWishlistCount = getWishlistCount
window.updateWishlistCount = updateWishlistCount
window.formatCurrency = formatCurrency
