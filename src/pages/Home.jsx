import { useMemo, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import HeroBanner from '../components/HeroBanner'
import FeaturedCategories from '../components/FeaturedCategories'
import TopRentalPlans from '../components/TopRentalPlans'
import FilterSidebar from '../components/FilterSidebar'
import FilterBar from '../components/FilterBar'
import ProductSection from '../components/ProductSection'
import HowItWorks from '../components/HowItWorks'
import GitHubStarsSection from '../components/GitHubStarsSection'
import CorporateCTA from '../components/CorporateCTA'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import { products, categories } from '../data/products'
import { budgetChips } from '../data/constants'
import { filterProductsBySearch } from '../utils/productFilters'
import './Home.css'

function filterAndSort(items, { search, sortBy, category, budgetMin, budgetMax }) {
  let result = [...items]

  if (search.trim()) {
    result = filterProductsBySearch(result, search, categories)
  }

  if (category) {
    result = result.filter((p) => p.category === category)
  }

  const min = budgetMin !== '' ? Number(budgetMin) : null
  const max = budgetMax !== '' ? Number(budgetMax) : null

  if (min !== null && !Number.isNaN(min)) {
    result = result.filter((p) => p.rentalPrice >= min)
  }
  if (max !== null && !Number.isNaN(max)) {
    result = result.filter((p) => p.rentalPrice <= max)
  }

  switch (sortBy) {
    case 'Price: Low to High':
      result.sort((a, b) => a.rentalPrice - b.rentalPrice)
      break
    case 'Price: High to Low':
      result.sort((a, b) => b.rentalPrice - a.rentalPrice)
      break
    case 'Newest First':
      result.sort((a, b) => b.id - a.id)
      break
    case 'Top Rated':
      result.sort((a, b) => b.rating - a.rating)
      break
    default:
      break
  }

  return result
}

export default function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump, addToWishlist } = useShopping()
  const [selectedCity, setSelectedCity] = useState('Pune')
  const [searchQuery, setSearchQuery] = useState('')
  const selectedCategory = null
  const [sortBy, setSortBy] = useState('Featured')
  const [selectedPlan, setSelectedPlan] = useState('3m')
  const [budgetMin, setBudgetMin] = useState('')
  const [budgetMax, setBudgetMax] = useState('')
  const [activeBudgetChip, setActiveBudgetChip] = useState(null)

  const filteredProducts = useMemo(
    () =>
      filterAndSort(products, {
        search: searchQuery,
        sortBy,
        category: selectedCategory,
        budgetMin,
        budgetMax,
      }),
    [searchQuery, sortBy, selectedCategory, budgetMin, budgetMax],
  )

  const productSections = useMemo(() => {
    if (selectedCategory) {
      const cat = categories.find((c) => c.id === selectedCategory)
      return cat ? [{ category: cat, products: filteredProducts }] : []
    }

    return categories
      .map((cat) => ({
        category: cat,
        products: filterAndSort(products, {
          search: searchQuery,
          sortBy,
          category: cat.id,
          budgetMin,
          budgetMax,
        }),
      }))
      .filter((s) => s.products.length > 0)
  }, [selectedCategory, filteredProducts, searchQuery, sortBy, budgetMin, budgetMax])

  const handleBudgetApply = () => {
    setActiveBudgetChip(null)
  }

  const handleBudgetChipSelect = (chipId) => {
    const chip = budgetChips.find((c) => c.id === chipId)
    if (!chip) return
    setActiveBudgetChip(chipId)
    setBudgetMin(chip.min.toString())
    setBudgetMax(chip.max !== null ? chip.max.toString() : '')
  }

  const handleAddToWishlist = (product) => {
    if (!isLoggedIn) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`)
      return
    }
    addToWishlist(product)
  }

  const handleLogout = () => {
    logout()
  }

  const categoryLabel = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)?.name ?? 'All'
    : 'All Categories'

  const totalResults = productSections.reduce((sum, s) => sum + s.products.length, 0)

  return (
    <div className="home">
      <Header
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={handleLogout}
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartBump={cartBump}
      />

      <HeroBanner />

      <main className="main-content">
        <FeaturedCategories />

        <TopRentalPlans selectedPlan={selectedPlan} onPlanSelect={setSelectedPlan} />

        <div className="home-layout">
          <FilterSidebar
            budgetMin={budgetMin}
            budgetMax={budgetMax}
            onBudgetMinChange={setBudgetMin}
            onBudgetMaxChange={setBudgetMax}
            onBudgetApply={handleBudgetApply}
            activeBudgetChip={activeBudgetChip}
            onBudgetChipSelect={handleBudgetChipSelect}
            totalProducts={products.length}
          />

          <div className="home-main">
            <FilterBar
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={totalResults}
              categoryName={categoryLabel ?? 'All'}
              city={selectedCity}
            />

            {productSections.length > 0 ? (
              <div className="products-listing">
                {productSections.map(({ category, products: sectionProducts }) => (
                  <ProductSection
                    key={category.id}
                    category={category}
                    products={sectionProducts}
                    city={selectedCity}
                    onAddToWishlist={handleAddToWishlist}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No products found. Try adjusting your search, category, or budget.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <HowItWorks />
      <GitHubStarsSection />
      <CorporateCTA />

      <Footer />

      <FloatingActions />
    </div>
  )
}
