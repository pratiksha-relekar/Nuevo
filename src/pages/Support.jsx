import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Headphones,
  Check,
  ArrowRight,
  Mail,
  Wrench,
  RefreshCw,
  ArrowUpCircle,
  MapPin,
  Calendar,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import './Support.css'

const contentLines = [
  'Facing an issue? Need upgrade or relocation?',
  'Raise a ticket from your dashboard or contact support.',
]

const supportServices = [
  { title: 'Repair Support', icon: Wrench },
  { title: 'Replacement Requests', icon: RefreshCw },
  { title: 'Upgrade Requests', icon: ArrowUpCircle },
  { title: 'Relocation Help', icon: MapPin },
  { title: 'Pickup Scheduling', icon: Calendar },
]

export default function Support() {
  const navigate = useNavigate()
  const servicesRef = useRef(null)
  const ctaRef = useRef(null)
  const [servicesVisible, setServicesVisible] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(false)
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

    observe(servicesRef.current, setServicesVisible)
    observe(ctaRef.current, setCtaVisible)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleLogin = (user) => {
    setIsLoggedIn(true)
    setUserName(user.name || 'User')
    setShowLoginModal(false)
    navigate('/dashboard')
  }

  return (
    <div className="support-page">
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

      <section className="support-hero">
        <div className="support-hero-bg" aria-hidden="true" />
        <div className="support-hero-inner">
          <div className="support-hero-badge">
            <Headphones size={18} />
            Customer Support
          </div>
          <h1>We&apos;re Here to Help</h1>
          <div className="support-hero-content">
            {contentLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="support-hero-cta">
            <Link to="/dashboard#support" className="support-btn support-btn-primary">
              Raise Support Ticket
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="support-btn support-btn-outline">
              <Mail size={18} />
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={servicesRef}
        className={`support-services ${servicesVisible ? 'is-visible' : ''}`}
      >
        <div className="support-services-inner">
          <h2>Support Services</h2>
          <div className="support-services-grid">
            {supportServices.map((service, index) => {
              const Icon = service.icon
              return (
                <article
                  key={service.title}
                  className="support-service-card"
                  style={{ '--service-delay': `${index * 0.08}s` }}
                >
                  <span className="support-service-check" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <div className="support-service-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{service.title}</h3>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        ref={ctaRef}
        className={`support-cta-section ${ctaVisible ? 'is-visible' : ''}`}
      >
        <div className="support-cta-inner">
          <h2>Need assistance right now?</h2>
          <p>
            Log in to your dashboard to raise a ticket, or reach our support team
            directly for quick help.
          </p>
          <div className="support-cta-actions">
            <Link to="/dashboard#support" className="support-btn support-btn-primary">
              Raise Support Ticket
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="support-btn support-btn-secondary">
              Contact Support
            </Link>
          </div>
          <p className="support-cta-contact">
            Call <a href="tel:8080808964">8080808964</a>
            {' · '}
            Email <a href="mailto:support@nuevorental.com">support@nuevorental.com</a>
          </p>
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
