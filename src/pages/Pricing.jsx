import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  TrendingDown,
  Sparkles,
  Building2,
  PartyPopper,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import { rentalPlans } from '../data/constants'
import './Pricing.css'

const BASE_MONTHLY = 3000

const contentPoints = [
  'Choose rental durations that suit your budget.',
  'Short-term rentals for events.',
  'Long-term plans for businesses & professionals.',
  'Longer duration = Lower monthly cost.',
]

const planMeta = {
  '1m': { icon: PartyPopper, tag: 'Events & short-term', useCase: 'Perfect for events' },
  '3m': { icon: Calendar, tag: 'Flexible rental', useCase: 'Popular choice' },
  '6m': { icon: Building2, tag: 'Business ready', useCase: 'For growing teams' },
  '12m': { icon: TrendingDown, tag: 'Best value', useCase: 'Lowest monthly cost' },
}

function getMonthlyPrice(discount) {
  return Math.round(BASE_MONTHLY * (1 - discount / 100))
}

export default function Pricing() {
  const navigate = useNavigate()
  const plansRef = useRef(null)
  const savingsRef = useRef(null)
  const [plansVisible, setPlansVisible] = useState(false)
  const [savingsVisible, setSavingsVisible] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('3m')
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
        { threshold: 0.15 },
      )
      observer.observe(el)
      observers.push(observer)
    }

    observe(plansRef.current, setPlansVisible)
    observe(savingsRef.current, setSavingsVisible)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleLogin = (user) => {
    setIsLoggedIn(true)
    setUserName(user.name || 'User')
    setShowLoginModal(false)
    navigate('/dashboard')
  }

  return (
    <div className="pricing-page">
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

      <section className="pricing-hero">
        <div className="pricing-orb pricing-orb-1" aria-hidden="true" />
        <div className="pricing-orb pricing-orb-2" aria-hidden="true" />
        <div className="pricing-hero-inner">
          <div className="pricing-hero-badge">
            <Sparkles size={16} />
            Transparent Pricing
          </div>
          <h1>Flexible Plans for Every Need</h1>
          <ul className="pricing-hero-points">
            {contentPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="pricing-hero-cta">
            <a href="#pricing-plans" className="pricing-btn pricing-btn-primary">
              View Plans
              <ArrowRight size={18} />
            </a>
            <Link to="/corporate" className="pricing-btn pricing-btn-glass">
              Get Quote
            </Link>
          </div>
        </div>
      </section>

      <section
        id="pricing-plans"
        ref={plansRef}
        className={`pricing-plans ${plansVisible ? 'is-visible' : ''}`}
      >
        <div className="pricing-plans-inner">
          <div className="pricing-plans-header">
            <h2>Rental Duration Plans</h2>
            <p>Pick a plan — pay less per month when you rent longer</p>
          </div>

          <div className="pricing-cards">
            {rentalPlans.map((plan, index) => {
              const meta = planMeta[plan.id]
              const Icon = meta.icon
              const monthly = getMonthlyPrice(plan.discount)
              const isSelected = selectedPlan === plan.id

              return (
                <button
                  key={plan.id}
                  type="button"
                  className={`pricing-card ${isSelected ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
                  style={{ '--card-delay': `${index * 0.1}s` }}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && <span className="pricing-card-badge">Most Popular</span>}
                  <div className="pricing-card-icon">
                    <Icon size={22} />
                  </div>
                  <span className="pricing-card-tag">{meta.tag}</span>
                  <h3>{plan.duration}</h3>
                  <p className="pricing-card-use">{meta.useCase}</p>
                  <div className="pricing-card-price">
                    <span className="pricing-amount">₹{monthly.toLocaleString('en-IN')}</span>
                    <span className="pricing-period">/month</span>
                  </div>
                  {plan.discount > 0 ? (
                    <span className="pricing-card-save">Save {plan.discount}% vs 1-month</span>
                  ) : (
                    <span className="pricing-card-save muted">Standard monthly rate</span>
                  )}
                  <span className="pricing-card-desc">{plan.description}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section
        ref={savingsRef}
        className={`pricing-savings ${savingsVisible ? 'is-visible' : ''}`}
      >
        <div className="pricing-savings-inner">
          <h2>Longer Duration = Lower Monthly Cost</h2>
          <p>Example based on a ₹{BASE_MONTHLY.toLocaleString('en-IN')}/month device rental</p>

          <div className="pricing-bars">
            {rentalPlans.map((plan, index) => {
              const monthly = getMonthlyPrice(plan.discount)
              const width = (monthly / BASE_MONTHLY) * 100

              return (
                <div
                  key={plan.id}
                  className="pricing-bar-row"
                  style={{ '--bar-delay': `${index * 0.12}s` }}
                >
                  <span className="pricing-bar-label">{plan.duration}</span>
                  <div className="pricing-bar-track">
                    <div
                      className="pricing-bar-fill"
                      style={{ '--bar-width': `${width}%` }}
                    />
                  </div>
                  <span className="pricing-bar-value">₹{monthly.toLocaleString('en-IN')}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pricing-bottom-cta">
        <div className="pricing-bottom-inner">
          <h2>Ready to get started?</h2>
          <p>Browse devices and apply your preferred rental plan at checkout.</p>
          <div className="pricing-bottom-actions">
            <Link to="/rent-products" className="pricing-btn pricing-btn-primary">
              View Plans
              <ArrowRight size={18} />
            </Link>
            <Link to="/corporate" className="pricing-btn pricing-btn-outline">
              Get Quote
            </Link>
          </div>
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
