import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Check, Search } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import './Locations.css'

const activeCities = [
  'Pune',
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
]

const pincodePrefixes = [
  { prefix: '411', city: 'Pune' },
  { prefix: '400', city: 'Mumbai' },
  { prefix: '401', city: 'Mumbai' },
  { prefix: '110', city: 'Delhi NCR' },
  { prefix: '201', city: 'Delhi NCR' },
  { prefix: '560', city: 'Bengaluru' },
  { prefix: '500', city: 'Hyderabad' },
  { prefix: '600', city: 'Chennai' },
  { prefix: '700', city: 'Kolkata' },
  { prefix: '380', city: 'Ahmedabad' },
  { prefix: '302', city: 'Jaipur' },
]

function checkPincodeAvailability(pincode) {
  const normalized = pincode.replace(/\D/g, '')
  if (normalized.length !== 6) return null

  const match = pincodePrefixes.find((entry) => normalized.startsWith(entry.prefix))
  if (match) {
    return { available: true, city: match.city }
  }

  return { available: false }
}

export default function Locations() {
  const navigate = useNavigate()
  const citiesRef = useRef(null)
  const pincodeRef = useRef(null)
  const [citiesVisible, setCitiesVisible] = useState(false)
  const [pincodeVisible, setPincodeVisible] = useState(false)
  const [pincode, setPincode] = useState('')
  const [pincodeResult, setPincodeResult] = useState(null)
  const [pincodeError, setPincodeError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    const observers = []

    const observe = (el, setter) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true)
            observer.disconnect()
          }
        },
        { threshold: 0.2 },
      )
      observer.observe(el)
      observers.push(observer)
    }

    observe(citiesRef.current, setCitiesVisible)
    observe(pincodeRef.current, setPincodeVisible)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handlePincodeCheck = (e) => {
    e.preventDefault()
    setPincodeError('')
    setPincodeResult(null)

    const normalized = pincode.replace(/\D/g, '')
    if (normalized.length !== 6) {
      setPincodeError('Please enter a valid 6-digit pin code.')
      return
    }

    setPincodeResult(checkPincodeAvailability(normalized))
  }

  const handleLogin = (user) => {
    setIsLoggedIn(true)
    setUserName(user.name || 'User')
    setShowLoginModal(false)
    navigate('/dashboard')
  }

  return (
    <div className="locations-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={() => {
          setIsLoggedIn(false)
          setUserName('')
        }}
      />

      <section className="locations-hero">
        <div className="locations-hero-bg" aria-hidden="true" />
        <div className="locations-hero-inner">
          <div className="locations-hero-badge">
            <MapPin size={18} />
            Service Locations
          </div>
          <h1>Available Across Major Indian Cities</h1>
          <p>
            We currently serve major metro cities with fast delivery and support.
          </p>
        </div>
      </section>

      <section
        ref={citiesRef}
        className={`locations-cities ${citiesVisible ? 'is-visible' : ''}`}
      >
        <div className="locations-cities-inner">
          <h2>Active Cities</h2>
          <div className="locations-cities-grid">
            {activeCities.map((city, index) => (
              <article
                key={city}
                className="locations-city-card"
                style={{ '--city-delay': `${index * 0.06}s` }}
              >
                <span className="locations-city-check" aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span>{city}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={pincodeRef}
        className={`locations-pincode ${pincodeVisible ? 'is-visible' : ''}`}
      >
        <div className="locations-pincode-inner">
          <h2>Check Availability</h2>
          <p>Enter your pin code to check availability.</p>

          <form className="locations-pincode-form" onSubmit={handlePincodeCheck}>
            <label htmlFor="pincode-input" className="sr-only">
              Pin code
            </label>
            <div className="locations-pincode-input-wrap">
              <Search size={18} />
              <input
                id="pincode-input"
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit pin code"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                  setPincodeError('')
                  setPincodeResult(null)
                }}
                maxLength={6}
              />
            </div>
            <button type="submit" className="locations-check-btn">
              Check Availability
            </button>
          </form>

          {pincodeError && (
            <p className="locations-pincode-message locations-pincode-error" role="alert">
              {pincodeError}
            </p>
          )}

          {pincodeResult?.available && (
            <p className="locations-pincode-message locations-pincode-success" role="status">
              Great news! Delivery is available in <strong>{pincodeResult.city}</strong>.
            </p>
          )}

          {pincodeResult && !pincodeResult.available && (
            <p className="locations-pincode-message locations-pincode-unavailable" role="status">
              We are not in your area yet. Contact us — we may still be able to help.
            </p>
          )}
        </div>
      </section>

      <Footer />
      <FloatingActions />

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  )
}
