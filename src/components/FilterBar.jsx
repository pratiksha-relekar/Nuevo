import { ChevronDown } from 'lucide-react'
import { sortOptions } from '../data/products'
import './FilterBar.css'

export default function FilterBar({
  sortBy,
  onSortChange,
  resultCount,
  categoryName,
  city,
}) {
  return (
    <div className="filter-bar">
      <p className="result-count">
        <strong>{resultCount.toLocaleString('en-IN')}</strong> products in{' '}
        <strong>{categoryName}</strong>
        {city && <> across <strong>{city}</strong></>}
      </p>
      <div className="filter-controls">
        <label className="filter-group">
          <span className="filter-label">Sort by:</span>
          <div className="filter-select-wrap">
            <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
              {sortOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="filter-chevron" />
          </div>
        </label>
      </div>
    </div>
  )
}
