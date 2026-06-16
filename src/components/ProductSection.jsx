import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import ProductCard from './ProductCard'
import { getRentProductsCategoryUrl } from '../utils/productHelpers'
import './ProductSection.css'

export default function ProductSection({ category, products, city }) {
  if (!products.length) return null

  return (
    <section className="product-section">
      <div className="product-section-header">
        <div className="product-section-title-wrap">
          <div className="product-section-title-row">
            <Sparkles size={18} className="section-icon" />
            <h2 className="product-section-title">{category.name}</h2>
            <span className="product-section-count">{products.length}+</span>
          </div>
          {category.subtitle && (
            <p className="product-section-subtitle">{category.subtitle}</p>
          )}
        </div>
        <Link
          to={getRentProductsCategoryUrl(category.id)}
          className="product-section-see-all"
        >
          See all
        </Link>
      </div>

      <div className="product-section-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} city={city} />
        ))}
      </div>
    </section>
  )
}
