export const menuBarItems = [
  { label: 'Home', to: '/' },
  { label: 'Rent Products', to: '/rent-products' },
  { label: 'Corporate', to: '/corporate' },
  { label: 'Locations', to: '/locations' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Support', to: '/support' },
  { label: 'Track Order', to: '/track-order' },
]

export function getMenuActiveIndex(pathname) {
  if (pathname === '/') {
    return menuBarItems.findIndex((item) => item.to === '/')
  }

  if (pathname.startsWith('/product/')) {
    return menuBarItems.findIndex((item) => item.to === '/rent-products')
  }

  const exactIndex = menuBarItems.findIndex((item) => item.to === pathname)
  if (exactIndex >= 0) return exactIndex

  const prefixIndex = menuBarItems.findIndex(
    (item) => item.to !== '/' && pathname.startsWith(item.to),
  )
  return prefixIndex >= 0 ? prefixIndex : 0
}
