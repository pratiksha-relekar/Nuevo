import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Star,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import { getProductById, getCategoryById } from '../data/products'
import {
  rentalDurations,
  getReviewCount,
  getProductTag,
  getBrandLabel,
  formatDetailPrice,
  getMonthlyPrice,
  getRentProductsCategoryUrl,
} from '../utils/productHelpers'
import './ProductDetail.css'

const FALLBACK_IMAGE = '/images/products/laptop-3.jpg'

function StarRating({ rating }) {
  return (
    <div className="detail-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < Math.floor(rating)
        const half = !filled && index < rating
        return (
          <Star
            key={index}
            size={18}
            className={filled ? 'filled' : half ? 'half' : ''}
            fill={filled || half ? 'currentColor' : 'none'}
          />
        )
      })}
    </div>
  )
}

function ProductDetailBody({
  product,
  isLoggedIn,
  onLoginRequired,
  onAddToCart,
  wishlisted,
  onToggleWishlist,
}) {
  const category = getCategoryById(product.category)
  const categoryUrl = getRentProductsCategoryUrl(product.category)
  const categoryName = category?.name ?? 'Products'
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [months, setMonths] = useState(24)
  const [addedToCart, setAddedToCart] = useState(false)

  const galleryImages = product.images.length > 1
    ? product.images
    : [product.images[0], product.images[0], product.images[0], product.images[0]]

  const monthlyPrice = getMonthlyPrice(product, months)
  const reviewCount = getReviewCount(product.id)

  const handleAddToCart = () => {
    onAddToCart?.(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2500)
  }

  const handleWishlist = () => {
    if (!isLoggedIn) {
      onLoginRequired()
      return
    }
    onToggleWishlist?.()
  }

  return (
    <>
      <Link to={categoryUrl} className="product-detail-back">
        <ArrowLeft size={18} />
        Back to {categoryName}
      </Link>

      <nav className="product-detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={categoryUrl}>{categoryName}</Link>
        <span>/</span>
        <span className="current">{product.title}</span>
      </nav>

      <div className="product-detail-layout">
        <section className="product-detail-gallery">
          <div className="product-detail-main-image">
            <img
              src={galleryImages[selectedImage] ?? FALLBACK_IMAGE}
              alt={product.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE
              }}
            />
          </div>
          <div className="product-detail-thumbs">
            {galleryImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                className={`product-detail-thumb ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={image}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE
                  }}
                />
              </button>
            ))}
          </div>
        </section>

        <section className="product-detail-info">
          <h1>{product.title}</h1>

          <div className="product-detail-rating-row">
            <StarRating rating={product.rating} />
            <span>({reviewCount} Customer Reviews)</span>
          </div>

          <p className="product-detail-price">
            {formatDetailPrice(monthlyPrice)}
            <span>/Month</span>
          </p>

          <div className="product-detail-options">
            <div className="detail-option">
              <label htmlFor="product-quantity">Quantity</label>
              <div className="detail-quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={16} />
                </button>
                <span id="product-quantity">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="detail-option">
              <label htmlFor="product-months">Months</label>
              <div className="detail-months-select">
                <select
                  id="product-months"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                >
                  {rentalDurations.map((option) => (
                    <option key={option.months} value={option.months}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
          </div>

          <ul className="product-detail-meta">
            <li>
              <strong>Delivery</strong>
              <span>{String(product.deliveryDays).padStart(2, '0')} days</span>
            </li>
            <li>
              <strong>Stock</strong>
              <span className="in-stock">Available</span>
            </li>
            <li>
              <strong>Total Deposit</strong>
              <span>{formatDetailPrice(0)}</span>
            </li>
            <li>
              <strong>Category</strong>
              <span>{category?.name ?? 'Electronics'}</span>
            </li>
            <li>
              <strong>Brand</strong>
              <span>{getBrandLabel(product)}</span>
            </li>
            <li>
              <strong>Tags</strong>
              <span>{getProductTag(product)}</span>
            </li>
          </ul>

          <div className="product-detail-actions">
            <button type="button" className="detail-add-cart" onClick={handleAddToCart}>
              <ShoppingBag size={18} />
              Add To Cart
            </button>
            <button
              type="button"
              className={`detail-wishlist ${wishlisted ? 'active' : ''}`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={handleWishlist}
            >
              <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {addedToCart && (
            <p className="detail-cart-message" role="status">
              Added to cart — {quantity} item(s) for {months} month(s).
            </p>
          )}
        </section>
      </div>
    </>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump, addToCart, toggleWishlist, isInWishlist } = useShopping()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const headerProps = {
    selectedCity: 'Pune',
    onCityChange: () => {},
    searchQuery: '',
    onSearchChange: () => {},
    isLoggedIn,
    userName,
    onLogout: logout,
    wishlistCount,
    cartCount,
    cartBump,
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <Header {...headerProps} />
        <main className="product-detail-missing">
          <h1>Product not found</h1>
          <p>The item you are looking for is unavailable.</p>
          <Link to="/rent-products" className="detail-back-link">
            Browse all products
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="product-detail-page">
      <Header {...headerProps} />

      <main className="product-detail-content">
        <ProductDetailBody
          key={product.id}
          product={product}
          isLoggedIn={isLoggedIn}
          onLoginRequired={() => navigate('/login')}
          onAddToCart={addToCart}
          wishlisted={isInWishlist(product.id)}
          onToggleWishlist={() => toggleWishlist(product)}
        />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
