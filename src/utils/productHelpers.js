import { getProductBrand } from './productFilters'

export const rentalDurations = [
  { months: 1, label: '1 Month(s)' },
  { months: 3, label: '3 Month(s)' },
  { months: 6, label: '6 Month(s)' },
  { months: 12, label: '12 Month(s)' },
  { months: 24, label: '24 Month(s)' },
]

export function getReviewCount(productId) {
  return 100 + productId * 17
}

export function getProductTag(product) {
  if (product.refurbished) return 'As good as new'
  return 'Business grade'
}

export function getBrandLabel(product) {
  const brand = getProductBrand(product)
  return `${brand}, HP, Lenovo - Nuevo Rental`
}

export function formatDetailPrice(amount) {
  return `₹ ${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function getMonthlyPrice(product, months) {
  const discounts = { 1: 0, 3: 0.1, 6: 0.15, 12: 0.2, 24: 0.25 }
  const discount = discounts[months] ?? 0
  return Math.round(product.rentalPrice * (1 - discount))
}

export function getRentProductsCategoryUrl(categoryId) {
  if (!categoryId) return '/rent-products'
  return `/rent-products?category=${encodeURIComponent(categoryId)}`
}
