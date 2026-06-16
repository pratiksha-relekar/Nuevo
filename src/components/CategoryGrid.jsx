import { Check } from 'lucide-react'
import { categories } from '../data/products'
import './CategoryGrid.css'

export default function CategoryGrid({ city, selectedCategory, onCategoryChange }) {
  return (
    <section className="category-section">
      <h2 className="category-heading">Rent Electronics in {city}</h2>
      <div className="category-grid">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${isActive ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat.id)}
            >
              {isActive && (
                <span className="category-check" aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
              )}
              <div className="category-image">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <span className="category-name">{cat.name}</span>
              <span className="category-count">{cat.count} Items</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
