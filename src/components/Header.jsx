import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  ChevronDown,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from 'lucide-react'
import { cities } from '../data/constants'
import MenuBarNav from './MenuBarNav'
import { menuBarItems } from '../data/menuBarItems'
import './Header.css'

export default function Header({
  selectedCity,
  onCityChange,
  searchQuery,
  onSearchChange,
  isLoggedIn = false,
  userName = 'User',
  onLogout,
  onWishlistClick,
  onCartClick,
  wishlistCount = 0,
  cartCount = 0,
  cartBump = false,
}) {
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [localSearch, setLocalSearch] = useState(searchQuery ?? '')

  useEffect(() => {
    setLocalSearch(searchQuery ?? '')
  }, [searchQuery])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  const handleSearchChange = (value) => {
    setLocalSearch(value)
    onSearchChange?.(value)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const query = localSearch.trim()
    if (!query) return
    navigate(`/rent-products?q=${encodeURIComponent(query)}`)
  }

  const handleWishlistClick = () => {
    if (onWishlistClick) {
      onWishlistClick()
      return
    }
    navigate('/wishlist')
  }

  const handleCartClick = () => {
    if (onCartClick) {
      onCartClick()
      return
    }
    navigate(isLoggedIn ? '/dashboard#orders' : '/login?redirect=/dashboard')
  }

  const showWishlistBadge = wishlistCount > 0
  const showCartBadge = cartCount > 0

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-icon">nr</span>
            <span className="logo-text">nuevo rental</span>
          </Link>

          <div className="location-select">
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              aria-label="Select city"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="select-chevron" />
          </div>

          <form className="search-bar" onSubmit={handleSearchSubmit}>
            <Search size={18} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search for products"
              value={localSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="Search for products"
            />
          </form>

          <div className="header-actions">
            <button
              type="button"
              className={`action-btn wishlist-btn ${showWishlistBadge ? 'has-items' : ''}`}
              aria-label={`Wishlist${showWishlistBadge ? `, ${wishlistCount} items` : ''}`}
              onClick={handleWishlistClick}
            >
              <Heart size={22} fill={showWishlistBadge ? 'currentColor' : 'none'} />
              {showWishlistBadge && <span className="badge">{wishlistCount}</span>}
            </button>

            <button
              type="button"
              className={`action-btn cart-btn ${cartBump ? 'cart-bump' : ''}`}
              aria-label={`Cart${showCartBadge ? `, ${cartCount} items` : ''}`}
              onClick={handleCartClick}
            >
              <span className="cart-icon-wrap">
                <ShoppingBag size={22} />
                <span className="cart-pulse-ring" aria-hidden="true" />
              </span>
              {showCartBadge && <span className="badge">{cartCount}</span>}
            </button>

            {isLoggedIn ? (
              <div
                className="profile-dropdown hide-mobile"
                onMouseEnter={() => setProfileOpen(true)}
                onMouseLeave={() => setProfileOpen(false)}
              >
                <button type="button" className="profile-btn" aria-label="Account">
                  <div className="avatar">
                    <User size={18} />
                  </div>
                  <ChevronDown size={14} />
                </button>
                {profileOpen && (
                  <div className="profile-menu">
                    <p className="profile-greeting">Hello, {userName}!</p>
                    <button type="button" onClick={onLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="login-btn">
                <User size={18} />
                <span className="login-text">Login</span>
              </Link>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <MenuBarNav />

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <p className="mobile-menu-label">Menu</p>
          {menuBarItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-menu-link"
              onClick={closeMobileMenu}
            >
              {item.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <>
              <p className="mobile-menu-label mobile-menu-greeting">Hello, {userName}!</p>
              <button
                type="button"
                className="mobile-menu-link logout"
                onClick={() => {
                  onLogout?.()
                  closeMobileMenu()
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="mobile-menu-link" onClick={closeMobileMenu}>
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
