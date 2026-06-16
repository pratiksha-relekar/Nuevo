import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import RentProductsFilter from '../components/RentProductsFilter'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import { budgetChips, rentalPlans } from '../data/constants'
import {
  filterProductsBySearch,
  getProductBrand,
  productMatchesSpec,
} from '../utils/productFilters'
import './RentProducts.css'

const heroPoints = [
  'Browse reliable devices for every need — business, study, events or personal use.',
]

function filterProducts(items, filters, categoryList = categories) {
  let result = [...items]

  if (filters.search?.trim()) {
    result = filterProductsBySearch(result, filters.search, categoryList)
  }

  if (filters.category) {
    result = result.filter((p) => p.category === filters.category)
  }

  if (filters.brand) {
    result = result.filter((p) => getProductBrand(p) === filters.brand)
  }

  if (filters.spec) {
    result = result.filter((p) => productMatchesSpec(p, filters.spec))
  }

  const min = filters.budgetMin !== '' ? Number(filters.budgetMin) : null
  const max = filters.budgetMax !== '' ? Number(filters.budgetMax) : null

  if (min !== null && !Number.isNaN(min)) {
    result = result.filter((p) => p.rentalPrice >= min)
  }
  if (max !== null && !Number.isNaN(max)) {
    result = result.filter((p) => p.rentalPrice <= max)
  }

  return result
}

export default function RentProducts() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const introRef = useRef(null)
  const gridRef = useRef(null)
  const [introVisible, setIntroVisible] = useState(false)
  const [gridVisible, setGridVisible] = useState(false)

  const [selectedCity, setSelectedCity] = useState('Pune')
  const activeCategory = searchParams.get('category')
  const searchQuery = searchParams.get('q') ?? ''
  const [selectedDuration, setSelectedDuration] = useState('3m')
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [selectedSpec, setSelectedSpec] = useState(null)
  const [budgetMin, setBudgetMin] = useState('')
  const [budgetMax, setBudgetMax] = useState('')
  const [activeBudgetChip, setActiveBudgetChip] = useState(null)
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump, addToWishlist } = useShopping()

  useEffect(() => {
    const observers = []

    const observe = (el, setter) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true)
            observer.disconnect()
          }
        },
        { threshold: 0.15 },
      )
      observer.observe(el)
      observers.push(observer)
    }

    observe(introRef.current, setIntroVisible)
    observe(gridRef.current, setGridVisible)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const filteredProducts = useMemo(
    () =>
      filterProducts(products, {
        search: searchQuery,
        category: activeCategory,
        brand: selectedBrand,
        spec: selectedSpec,
        budgetMin,
        budgetMax,
      }),
    [searchQuery, activeCategory, selectedBrand, selectedSpec, budgetMin, budgetMax],
  )

  const activePlan = rentalPlans.find((p) => p.id === selectedDuration) ?? rentalPlans[1]

  const handleBudgetChipSelect = (chipId) => {
    const chip = budgetChips.find((c) => c.id === chipId)
    if (!chip) return
    setActiveBudgetChip(chipId)
    setBudgetMin(chip.min.toString())
    setBudgetMax(chip.max !== null ? chip.max.toString() : '')
  }

  const handleClearFilters = () => {
    setSelectedBrand(null)
    setSelectedSpec(null)
    setBudgetMin('')
    setBudgetMax('')
    setActiveBudgetChip(null)
    setSelectedDuration('3m')
    setSearchParams({})
  }

  const handleSearchChange = (value) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      const trimmed = value.trim()
      if (trimmed) next.set('q', trimmed)
      else next.delete('q')
      return next
    })
  }

  const handleCategoryChange = (category) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (category) next.set('category', category)
      else next.delete('category')
      return next
    })
  }

  const handleAddToWishlist = (product) => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }
    addToWishlist(product)
  }

  return (
    <div className="rent-products-page">
      <Header
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={logout}
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartBump={cartBump}
      />

      <section className="rent-hero">
        <div className="rent-hero-bg" aria-hidden="true" />
        <div className="rent-hero-inner">
          <p className="rent-hero-eyebrow">Rent Products</p>
          <h1>Rent Electronics That Power Your Work</h1>
          <ul className="rent-hero-points">
            {heroPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        ref={introRef}
        className={`rent-intro ${introVisible ? 'is-visible' : ''}`}
      >
        <div className="rent-intro-inner">
          <p>
            All devices are professionally tested, sanitized and ready to perform.
            Choose flexible plans and get doorstep delivery.
          </p>
        </div>
      </section>

      <main className="rent-content">
        <div className="rent-layout">
          <RentProductsFilter
            selectedCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            selectedDuration={selectedDuration}
            onDurationChange={setSelectedDuration}
            budgetMin={budgetMin}
            budgetMax={budgetMax}
            onBudgetMinChange={setBudgetMin}
            onBudgetMaxChange={setBudgetMax}
            onBudgetApply={() => setActiveBudgetChip(null)}
            activeBudgetChip={activeBudgetChip}
            onBudgetChipSelect={handleBudgetChipSelect}
            selectedBrand={selectedBrand}
            onBrandChange={setSelectedBrand}
            selectedSpec={selectedSpec}
            onSpecChange={setSelectedSpec}
            totalProducts={products.length}
            filteredCount={filteredProducts.length}
            onClearFilters={handleClearFilters}
          />

          <div
            ref={gridRef}
            className={`rent-products-main ${gridVisible ? 'is-visible' : ''}`}
          >
            <div className="rent-products-toolbar">
              <div>
                <h2>Available in {selectedCity}</h2>
                <p>
                  {activePlan.duration} plan
                  {activePlan.discount > 0 && ` · Save ${activePlan.discount}% on rent`}
                </p>
              </div>
              <span className="rent-results-count">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="rent-products-grid">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="rent-product-card-wrap"
                    style={{ '--card-delay': `${index * 0.05}s` }}
                  >
                    <ProductCard
                      product={product}
                      city={selectedCity}
                      onAddToWishlist={handleAddToWishlist}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rent-empty-state">
                <h3>No products match your filters</h3>
                <p>Try adjusting your search, category, brand, specs, or price range.</p>
                <button type="button" onClick={handleClearFilters}>
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
