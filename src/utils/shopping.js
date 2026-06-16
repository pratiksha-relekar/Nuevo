const CART_KEY = 'nuevo_cart'
const WISHLIST_KEY = 'nuevo_wishlist'

function readItems(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function writeItems(key, items) {
  localStorage.setItem(key, JSON.stringify(items))
}

export function getCartItems() {
  return readItems(CART_KEY)
}

export function getWishlistItems() {
  return readItems(WISHLIST_KEY)
}

function getCartTotalCount(cart) {
  return cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
}

export function getCartCount() {
  return getCartTotalCount(getCartItems())
}

export function addCartItem(product, quantity = 1) {
  const cart = getCartItems()
  const existing = cart.find((item) => item.productId === product.id)

  if (existing) {
    existing.quantity += quantity
  } else {
    cart.push({
      productId: product.id,
      title: product.title,
      price: product.rentalPrice,
      quantity,
      addedAt: new Date().toISOString(),
    })
  }

  writeItems(CART_KEY, cart)
  return getCartTotalCount(cart)
}

export function addWishlistItem(product) {
  const wishlist = getWishlistItems()
  if (wishlist.some((item) => item.productId === product.id)) {
    return wishlist.length
  }

  wishlist.push({
    productId: product.id,
    title: product.title,
    price: product.rentalPrice,
    image: product.images?.[0] ?? '',
    addedAt: new Date().toISOString(),
  })

  writeItems(WISHLIST_KEY, wishlist)
  return wishlist.length
}

export function isProductInWishlist(productId) {
  return getWishlistItems().some((item) => item.productId === productId)
}

export function removeWishlistItem(productId) {
  const wishlist = getWishlistItems().filter((item) => item.productId !== productId)
  writeItems(WISHLIST_KEY, wishlist)
  return wishlist.length
}

export function toggleWishlistItem(product) {
  if (isProductInWishlist(product.id)) {
    return removeWishlistItem(product.id)
  }
  return addWishlistItem(product)
}
