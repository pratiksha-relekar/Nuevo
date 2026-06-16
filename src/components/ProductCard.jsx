import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Camera, Heart, BadgeCheck } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import './ProductCard.css'

const FALLBACK_IMAGE = '/images/products/laptop-3.jpg'

const LISTED_LABELS = ['TODAY', 'YESTERDAY', 'MAY 12', 'MAY 10', 'APR 28', 'APR 15']

function formatPrice(amount) {
  return `₹ ${amount.toLocaleString('en-IN')}`
}

function getListedLabel(id) {
  return LISTED_LABELS[id % LISTED_LABELS.length]
}

function ProductImage({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImgSrc(FALLBACK_IMAGE)}
    />
  )
}

export default function ProductCard({ product, city = 'Pune' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn } = useAuth()
  const { isInWishlist, toggleWishlist } = useShopping()
  const wishlisted = isInWishlist(product.id)

  const { id, title, images, rentalPrice, refurbished } = product
  const photoCount = images.length
  const isFeatured = id % 4 === 0

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isLoggedIn) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`)
      return
    }

    toggleWishlist(product)
  }

  return (
    <Link to={`/product/${id}`} className="listing-card-link">
      <article className="listing-card">
        <div className="listing-image-wrap">
          <ProductImage src={images[0]} alt={title} />

          <span className="listing-photo-count">
            <Camera size={12} />
            {photoCount}
          </span>

          <button
            type="button"
            className={`listing-wishlist-btn ${wishlisted ? 'active' : ''}`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
            onClick={handleWishlist}
          >
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>

          {refurbished && (
            <span className="listing-verified-badge">
              <BadgeCheck size={14} />
              Verified User
            </span>
          )}

          {isFeatured && <span className="listing-featured-badge">FEATURED</span>}
        </div>

        <div className="listing-body">
          <p className="listing-price">
            {formatPrice(rentalPrice)}
            <span className="listing-period">/month</span>
          </p>
          <h3 className="listing-title" title={title}>
            {title}
          </h3>
          <div className="listing-footer">
            <span className="listing-location">{city.toUpperCase()}</span>
            <span className="listing-date">{getListedLabel(id)}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
