import { useState } from 'react'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { categories } from '../data/products'
import { cities, budgetChips, rentalPlans } from '../data/constants'
import { rentBrands, rentSpecs } from '../data/constants'
import './RentProductsFilter.css'

const filterSections = [
  { id: 'category', label: 'Category' },
  { id: 'city', label: 'City' },
  { id: 'duration', label: 'Duration' },
  { id: 'price', label: 'Price Range' },
  { id: 'brand', label: 'Brand' },
  { id: 'specs', label: 'RAM / Specs' },
]

export default function RentProductsFilter({
  selectedCategory,
  onCategoryChange,
  selectedCity,
  onCityChange,
  selectedDuration,
  onDurationChange,
  budgetMin,
  budgetMax,
  onBudgetMinChange,
  onBudgetMaxChange,
  onBudgetApply,
  activeBudgetChip,
  onBudgetChipSelect,
  selectedBrand,
  onBrandChange,
  selectedSpec,
  onSpecChange,
  totalProducts,
  filteredCount,
  onClearFilters,
}) {
  const [openSections, setOpenSections] = useState({
    category: true,
    city: true,
    duration: true,
    price: true,
    brand: false,
    specs: false,
  })

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <aside className="rent-filter">
      <div className="rent-filter-head">
        <h2>Filters</h2>
        <p>{filteredCount} of {totalProducts} products</p>
        <button type="button" className="rent-filter-clear" onClick={onClearFilters}>
          Clear all
        </button>
      </div>

      <ul className="rent-filter-labels">
        {filterSections.map((section) => (
          <li key={section.id}>
            <Check size={14} strokeWidth={3} />
            {section.label}
          </li>
        ))}
      </ul>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('category')}
        >
          <span>Category</span>
          {openSections.category ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.category && (
          <div className="rent-filter-section-body">
            <button
              type="button"
              className={`rent-filter-option ${!selectedCategory ? 'active' : ''}`}
              onClick={() => onCategoryChange(null)}
            >
              All Categories
              <span>({totalProducts})</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`rent-filter-option ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.name}
                <span>({cat.count})</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('city')}
        >
          <span>City</span>
          {openSections.city ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.city && (
          <div className="rent-filter-section-body rent-filter-chips-wrap">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                className={`rent-filter-chip ${selectedCity === city ? 'active' : ''}`}
                onClick={() => onCityChange(city)}
              >
                {city}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('duration')}
        >
          <span>Duration</span>
          {openSections.duration ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.duration && (
          <div className="rent-filter-section-body">
            {rentalPlans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                className={`rent-filter-option ${selectedDuration === plan.id ? 'active' : ''}`}
                onClick={() => onDurationChange(plan.id)}
              >
                {plan.duration}
                {plan.discount > 0 && <span>Save {plan.discount}%</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('price')}
        >
          <span>Price Range</span>
          {openSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.price && (
          <div className="rent-filter-section-body">
            <div className="rent-budget-inputs">
              <input
                type="number"
                placeholder="Min"
                value={budgetMin}
                onChange={(e) => onBudgetMinChange(e.target.value)}
                min="0"
              />
              <span>to</span>
              <input
                type="number"
                placeholder="Max"
                value={budgetMax}
                onChange={(e) => onBudgetMaxChange(e.target.value)}
                min="0"
              />
            </div>
            <button type="button" className="rent-budget-apply" onClick={onBudgetApply}>
              Apply
            </button>
            <div className="rent-filter-chips-wrap">
              {budgetChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`rent-filter-chip ${activeBudgetChip === chip.id ? 'active' : ''}`}
                  onClick={() => onBudgetChipSelect(chip.id)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('brand')}
        >
          <span>Brand</span>
          {openSections.brand ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.brand && (
          <div className="rent-filter-section-body rent-filter-chips-wrap">
            <button
              type="button"
              className={`rent-filter-chip ${!selectedBrand ? 'active' : ''}`}
              onClick={() => onBrandChange(null)}
            >
              All Brands
            </button>
            {rentBrands.map((brand) => (
              <button
                key={brand}
                type="button"
                className={`rent-filter-chip ${selectedBrand === brand ? 'active' : ''}`}
                onClick={() => onBrandChange(brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rent-filter-section">
        <button
          type="button"
          className="rent-filter-section-header"
          onClick={() => toggleSection('specs')}
        >
          <span>RAM / Specs</span>
          {openSections.specs ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.specs && (
          <div className="rent-filter-section-body rent-filter-chips-wrap">
            <button
              type="button"
              className={`rent-filter-chip ${!selectedSpec ? 'active' : ''}`}
              onClick={() => onSpecChange(null)}
            >
              All Specs
            </button>
            {rentSpecs.map((spec) => (
              <button
                key={spec}
                type="button"
                className={`rent-filter-chip ${selectedSpec === spec ? 'active' : ''}`}
                onClick={() => onSpecChange(spec)}
              >
                {spec}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
