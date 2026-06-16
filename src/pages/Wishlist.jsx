import { Link } from 'react-router-dom'
import { Heart, Trash2, ArrowRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import { getWishlistItems } from '../utils/shopping'
import { getProductById } from '../data/products'
import './Wishlist.css'

const FALLBACK_IMAGE = '/images/products/laptop-3.jpg'

function formatPrice(amount) {
  return `₹ ${amount.toLocaleString('en-IN')}`
}

export default function Wishlist() {
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump, removeFromWishlist } = useShopping()
  const wishlistItems = getWishlistItems()

  const items = wishlistItems.map((item) => {
    const product = getProductById(item.productId)
    return {
      ...item,
      image: item.image || product?.images?.[0] || FALLBACK_IMAGE,
      title: product?.title ?? item.title,
      price: product?.rentalPrice ?? item.price,
    }
  })

  return (
    <div className="wishlist-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={logout}
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartBump={cartBump}
      />

      <section className="wishlist-hero">
        <div className="wishlist-hero-inner">
          <div className="wishlist-hero-icon" aria-hidden="true">
            <Heart size={28} fill="currentColor" />
          </div>
          <h1>My Wishlist</h1>
          <p>
            {items.length > 0
              ? `${items.length} saved product${items.length !== 1 ? 's' : ''} ready to rent`
              : 'Save products you like and rent them anytime'}
          </p>
        </div>
      </section>

      <main className="wishlist-content">
        <div className="wishlist-inner">
          {items.length > 0 ? (
            <ul className="wishlist-grid">
              {items.map((item) => (
                <li key={item.productId} className="wishlist-card">
                  <Link to={`/product/${item.productId}`} className="wishlist-card-image">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE
                      }}
                    />
                  </Link>

                  <div className="wishlist-card-body">
                    <Link to={`/product/${item.productId}`} className="wishlist-card-title">
                      {item.title}
                    </Link>
                    <p className="wishlist-card-price">
                      {formatPrice(item.price)}
                      <span>/month</span>
                    </p>
                    <div className="wishlist-card-actions">
                      <Link
                        to={`/product/${item.productId}`}
                        className="wishlist-rent-btn"
                      >
                        Rent Now
                        <ArrowRight size={16} />
                      </Link>
                      <button
                        type="button"
                        className="wishlist-remove-btn"
                        onClick={() => removeFromWishlist(item.productId)}
                        aria-label={`Remove ${item.title} from wishlist`}
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="wishlist-empty">
              <Heart size={48} strokeWidth={1.5} />
              <h2>Your wishlist is empty</h2>
              <p>Browse products and tap the heart icon to save items here.</p>
              <Link to="/rent-products" className="wishlist-browse-btn">
                Browse Products
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
