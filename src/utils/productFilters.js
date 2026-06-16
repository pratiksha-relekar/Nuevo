export function getProductBrand(product) {
  const title = product.title.toLowerCase()

  if (title.includes('macbook')) return 'Apple'
  if (title.includes('thinkcentre')) return 'Lenovo'
  if (title.includes('hp ') || title.includes('laser')) return 'HP'
  if (title.includes('gaming')) return 'ASUS'
  if (title.includes('inkjet') || title.includes('scanner')) return 'Epson'
  if (title.includes('4k') || title.includes('smart tv') || title.includes('led tv')) return 'Samsung'
  if (title.includes('interactive display')) return 'LG'

  return 'Dell'
}

export function getProductSpecs(product) {
  const title = product.title.toLowerCase()
  const specs = []

  if (title.includes('i7')) specs.push('Intel i7')
  if (title.includes('i5')) specs.push('Intel i5')
  if (title.includes('32gb')) specs.push('32GB RAM')
  if (title.includes('16gb')) specs.push('16GB RAM')
  if (title.includes('4k')) specs.push('4K Display')

  if (specs.length === 0) specs.push('8GB RAM')

  return specs
}

export function productMatchesSpec(product, spec) {
  return getProductSpecs(product).includes(spec)
}

function buildCategoryMap(categories = []) {
  return Object.fromEntries(categories.map((category) => [category.id, category]))
}

export function productMatchesSearch(product, query, categories = []) {
  const q = query.trim().toLowerCase()
  if (!q) return true

  if (product.title.toLowerCase().includes(q)) return true

  const categoryMap = buildCategoryMap(categories)
  const category = categoryMap[product.category]
  if (category?.name.toLowerCase().includes(q)) return true
  if (product.category.toLowerCase().includes(q)) return true

  if (getProductBrand(product).toLowerCase().includes(q)) return true

  return getProductSpecs(product).some((spec) => spec.toLowerCase().includes(q))
}

export function filterProductsBySearch(items, query, categories = []) {
  if (!query?.trim()) return items
  return items.filter((product) => productMatchesSearch(product, query, categories))
}
