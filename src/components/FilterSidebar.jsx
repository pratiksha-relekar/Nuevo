import { Link } from 'react-router-dom'
import {
  Laptop,
  Monitor,
  Printer,
  Projector,
  Tv,
  Network,
  Keyboard,
  LayoutGrid,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'
import { categories } from '../data/products'
import { budgetChips } from '../data/constants'
import { getRentProductsCategoryUrl } from '../utils/productHelpers'
import './FilterSidebar.css'

const categoryIcons = {
  laptops: Laptop,
  desktops: Monitor,
  printers: Printer,
  projectors: Projector,
  tvs: Tv,
  networking: Network,
  accessories: Keyboard,
}

export default function FilterSidebar({
  budgetMin,
  budgetMax,
  onBudgetMinChange,
  onBudgetMaxChange,
  onBudgetApply,
  activeBudgetChip,
  onBudgetChipSelect,
  totalProducts,
}) {
  return (
    <aside className="filter-sidebar">
      <div className="sidebar-section">
        <div className="sidebar-section-header">
          <span>CATEGORIES</span>
          <ChevronUp size={16} />
        </div>
        <div className="sidebar-section-body">
          <Link
            to="/rent-products"
            className="sidebar-category-item all-categories"
          >
            <LayoutGrid size={18} className="cat-icon all" />
            <span className="cat-label">All Categories</span>
            <span className="cat-count">({totalProducts})</span>
          </Link>
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Laptop
            return (
              <Link
                key={cat.id}
                to={getRentProductsCategoryUrl(cat.id)}
                className={`sidebar-category-item cat-${cat.id}`}
              >
                <Icon size={18} className={`cat-icon cat-${cat.id}`} />
                <span className="cat-label">{cat.name}</span>
                <span className="cat-count">({cat.count})</span>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-header">
          <span>BUDGET</span>
          <ChevronDown size={16} />
        </div>
        <div className="sidebar-section-body">
          <div className="budget-inputs">
            <input
              type="number"
              placeholder="Min"
              value={budgetMin}
              onChange={(e) => onBudgetMinChange(e.target.value)}
              min="0"
            />
            <span className="budget-to">to</span>
            <input
              type="number"
              placeholder="Max"
              value={budgetMax}
              onChange={(e) => onBudgetMaxChange(e.target.value)}
              min="0"
            />
          </div>
          <button type="button" className="budget-apply-btn" onClick={onBudgetApply}>
            Apply
          </button>
          <div className="budget-chips">
            {budgetChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`budget-chip ${activeBudgetChip === chip.id ? 'active' : ''}`}
                onClick={() => onBudgetChipSelect(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
