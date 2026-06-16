import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import { getRentProductsCategoryUrl } from '../utils/productHelpers'
import './FeaturedCategories.css'

export default function FeaturedCategories() {
  return (
    <section className="featured-categories">
      <div className="featured-header">
        <h2>Featured Categories</h2>
        <p>Popular electronics available for rent in your city</p>
      </div>
      <div className="featured-grid">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={getRentProductsCategoryUrl(cat.id)}
            className="featured-card"
          >
            <div className="featured-image">
              <img src={cat.image} alt={cat.name} loading="lazy" />
            </div>
            <span className="featured-name">{cat.name}</span>
            <span className="featured-count">{cat.count} items</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
