import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  addCartItem,
  addWishlistItem,
  getCartCount,
  getWishlistItems,
  isProductInWishlist,
  removeWishlistItem,
  toggleWishlistItem,
} from '../utils/shopping'

const ShoppingContext = createContext(null)

function notifyShoppingUpdated() {
  window.dispatchEvent(new CustomEvent('nuevo-shopping-updated'))
}

export function ShoppingProvider({ children }) {
  const [cartCount, setCartCount] = useState(() => getCartCount())
  const [wishlistItems, setWishlistItems] = useState(() => getWishlistItems())
  const [cartBump, setCartBump] = useState(false)

  const wishlistCount = wishlistItems.length

  const triggerCartBump = useCallback(() => {
    setCartBump(true)
    window.setTimeout(() => setCartBump(false), 650)
  }, [])

  const refreshWishlist = useCallback(() => {
    setWishlistItems(getWishlistItems())
  }, [])

  const syncFromStorage = useCallback(
    (shouldBump = false) => {
      setCartCount((prev) => {
        const next = getCartCount()
        if (shouldBump && next > prev) {
          triggerCartBump()
        }
        return next
      })
      refreshWishlist()
    },
    [refreshWishlist, triggerCartBump],
  )

  useEffect(() => {
    const handleSync = () => syncFromStorage(true)
    window.addEventListener('nuevo-shopping-updated', handleSync)
    return () => window.removeEventListener('nuevo-shopping-updated', handleSync)
  }, [syncFromStorage])

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => item.productId === productId),
    [wishlistItems],
  )

  const addToCart = useCallback(
    (product, quantity = 1) => {
      addCartItem(product, quantity)
      const count = getCartCount()
      setCartCount(count)
      triggerCartBump()
      notifyShoppingUpdated()
      return count
    },
    [triggerCartBump],
  )

  const addToWishlist = useCallback(
    (product) => {
      addWishlistItem(product)
      refreshWishlist()
      notifyShoppingUpdated()
      return getWishlistItems().length
    },
    [refreshWishlist],
  )

  const removeFromWishlist = useCallback(
    (productId) => {
      removeWishlistItem(productId)
      refreshWishlist()
      notifyShoppingUpdated()
      return getWishlistItems().length
    },
    [refreshWishlist],
  )

  const toggleWishlist = useCallback(
    (product) => {
      toggleWishlistItem(product)
      refreshWishlist()
      notifyShoppingUpdated()
      return getWishlistItems().length
    },
    [refreshWishlist],
  )

  const value = useMemo(
    () => ({
      cartCount,
      wishlistCount,
      wishlistItems,
      cartBump,
      isInWishlist,
      addToCart,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      triggerCartBump,
      syncFromStorage,
    }),
    [
      cartCount,
      wishlistCount,
      wishlistItems,
      cartBump,
      isInWishlist,
      addToCart,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      triggerCartBump,
      syncFromStorage,
    ],
  )

  return <ShoppingContext.Provider value={value}>{children}</ShoppingContext.Provider>
}

export function useShopping() {
  const context = useContext(ShoppingContext)
  if (!context) {
    throw new Error('useShopping must be used within a ShoppingProvider')
  }
  return context
}
