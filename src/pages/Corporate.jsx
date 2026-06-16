import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Building2, ArrowRight, Phone } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import './Corporate.css'

const corporateRentalFeatures = [
  '10+ units pricing',
  'PO support',
  'GST invoice',
  'Account manager',
]

const contentPoints = [
  'Equip your team without heavy investments.',
  'Rent laptops, desktops, printers, and IT equipment for offices, projects or events.',
]

const expertPhone = '8080808964'

const initialQuoteForm = {
  company: '',
  name: '',
  email: '',
  phone: '',
  requirements: '',
}

function validateQuoteForm(form) {
  const errors = {}
  const company = form.company.trim()
  const name = form.name.trim()
  const email = form.email.trim()
  const phone = form.phone.trim()
  const requirements = form.requirements.trim()

  if (!company) errors.company = 'Please enter your company name.'
  if (!name) errors.name = 'Please enter a contact person name.'
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!phone) {
    errors.phone = 'Please enter your phone number.'
  } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Please enter a valid 10-digit phone number.'
  }
  if (!requirements) {
    errors.requirements = 'Please describe your requirements.'
  } else if (requirements.length < 10) {
    errors.requirements = 'Requirements must be at least 10 characters.'
  }

  return errors
}

export default function Corporate() {
  const quoteFormRef = useRef(null)
  const benefitsRef = useRef(null)
  const ctaRef = useRef(null)
  const [benefitsVisible, setBenefitsVisible] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(false)
  const [quoteForm, setQuoteForm] = useState(initialQuoteForm)
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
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

    observe(benefitsRef.current, setBenefitsVisible)
    observe(ctaRef.current, setCtaVisible)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollToQuoteForm = () => {
    quoteFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const firstInput = quoteFormRef.current?.querySelector('input')
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 400)
    }
  }

  const handleQuoteChange = (field) => (e) => {
    setQuoteForm((prev) => ({ ...prev, [field]: e.target.value }))
    setFormErrors((prev) => ({ ...prev, [field]: '' }))
    setSubmitStatus(null)
  }

  const handleQuoteSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateQuoteForm(quoteForm)
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors)
      setSubmitStatus(null)
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    const payload = {
      company: quoteForm.company.trim(),
      name: quoteForm.name.trim(),
      email: quoteForm.email.trim(),
      phone: quoteForm.phone.trim(),
      requirements: quoteForm.requirements.trim(),
      type: 'corporate-quote',
      submittedAt: new Date().toISOString(),
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 800))

      const existing = JSON.parse(localStorage.getItem('nuevo_corporate_quotes') || '[]')
      localStorage.setItem('nuevo_corporate_quotes', JSON.stringify([payload, ...existing]))

      setQuoteForm(initialQuoteForm)
      setFormErrors({})
      setSubmitStatus('success')
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogin = (user) => {
    setIsLoggedIn(true)
    setUserName(user.name || 'User')
    setShowLoginModal(false)
  }

  return (
    <div className="corporate-page">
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

      <section className="corporate-hero">
        <div className="corporate-hero-bg" aria-hidden="true" />
        <div className="corporate-hero-inner">
          <div className="corporate-hero-badge">
            <Building2 size={18} />
            Corporate Rentals
          </div>
          <h1>Smart Rental Solutions for Businesses</h1>
          <ul className="corporate-hero-points">
            {contentPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="corporate-hero-actions">
            <button
              type="button"
              className="corporate-btn corporate-btn-primary"
              onClick={scrollToQuoteForm}
            >
              Request Quote
              <ArrowRight size={18} />
            </button>
            <a href={`tel:${expertPhone}`} className="corporate-btn corporate-btn-outline">
              <Phone size={18} />
              Talk to Expert
            </a>
          </div>
        </div>
      </section>

      <section
        ref={benefitsRef}
        className={`corporate-benefits ${benefitsVisible ? 'is-visible' : ''}`}
      >
        <div className="corporate-benefits-inner">
          <h2>Corporate Rentals</h2>
          <p className="corporate-benefits-intro">
            Scale your team with flexible corporate rental plans — built for businesses
            ordering 10 or more units.
          </p>
          <ul className="corporate-benefits-list">
            {corporateRentalFeatures.map((feature, index) => (
              <li
                key={feature}
                className="corporate-benefit-card"
                style={{ '--benefit-delay': `${index * 0.08}s` }}
              >
                <span className="corporate-benefit-check" aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="corporate-cta-banner">
        <div className="corporate-cta-banner-inner">
          <h2>Get Started with Corporate Rentals</h2>
          <div className="corporate-cta-banner-actions">
            <button
              type="button"
              className="corporate-btn corporate-btn-primary"
              onClick={scrollToQuoteForm}
            >
              Request Quote
              <ArrowRight size={18} />
            </button>
            <a href={`tel:${expertPhone}`} className="corporate-btn corporate-btn-outline">
              <Phone size={18} />
              Talk to Expert
            </a>
          </div>
        </div>
      </section>

      <section
        ref={ctaRef}
        className={`corporate-cta-section ${ctaVisible ? 'is-visible' : ''}`}
      >
        <div className="corporate-cta-inner">
          <div className="corporate-cta-copy">
            <h2>Request Quote</h2>
            <p>
              Tell us your requirements and get a tailored corporate quote with
              10+ units pricing, PO support, GST invoice, and a dedicated account manager.
            </p>
            <ul className="corporate-quote-highlights">
              {corporateRentalFeatures.map((feature) => (
                <li key={feature}>
                  <Check size={14} strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="corporate-cta-buttons">
              <button
                type="button"
                className="corporate-btn corporate-btn-primary"
                onClick={scrollToQuoteForm}
              >
                Request Quote
                <ArrowRight size={18} />
              </button>
              <a href={`tel:${expertPhone}`} className="corporate-btn corporate-btn-outline">
                <Phone size={18} />
                Talk to Expert
              </a>
            </div>
            <p className="corporate-cta-note">
              Or call{' '}
              <a href={`tel:${expertPhone}`}>{expertPhone}</a>
              {' · '}
              Email{' '}
              <a href="mailto:support@nuevorental.com">support@nuevorental.com</a>
            </p>
          </div>

          <form
            id="corporate-quote-form"
            ref={quoteFormRef}
            className="corporate-quote-form"
            onSubmit={handleQuoteSubmit}
            noValidate
          >
            <h3>Request Quote</h3>
            <p className="corporate-form-intro">
              Fill in your details for bulk rental pricing, PO processing, and GST invoicing.
            </p>

            {submitStatus === 'success' && (
              <p className="corporate-quote-success" role="status">
                Thank you! Our team will contact you shortly with a custom quote.
              </p>
            )}

            {submitStatus === 'error' && (
              <p className="corporate-quote-error" role="alert">
                Something went wrong. Please try again or call {expertPhone}.
              </p>
            )}

            <label htmlFor="corp-company">
              Company Name
              <input
                id="corp-company"
                type="text"
                name="company"
                placeholder="Your company"
                value={quoteForm.company}
                onChange={handleQuoteChange('company')}
                aria-invalid={Boolean(formErrors.company)}
              />
              {formErrors.company && (
                <span className="corporate-field-error">{formErrors.company}</span>
              )}
            </label>
            <label htmlFor="corp-name">
              Contact Person
              <input
                id="corp-name"
                type="text"
                name="name"
                placeholder="Full name"
                value={quoteForm.name}
                onChange={handleQuoteChange('name')}
                aria-invalid={Boolean(formErrors.name)}
              />
              {formErrors.name && (
                <span className="corporate-field-error">{formErrors.name}</span>
              )}
            </label>
            <label htmlFor="corp-email">
              Email
              <input
                id="corp-email"
                type="email"
                name="email"
                placeholder="you@company.com"
                value={quoteForm.email}
                onChange={handleQuoteChange('email')}
                aria-invalid={Boolean(formErrors.email)}
              />
              {formErrors.email && (
                <span className="corporate-field-error">{formErrors.email}</span>
              )}
            </label>
            <label htmlFor="corp-phone">
              Phone
              <input
                id="corp-phone"
                type="tel"
                name="phone"
                placeholder={expertPhone}
                value={quoteForm.phone}
                onChange={handleQuoteChange('phone')}
                aria-invalid={Boolean(formErrors.phone)}
              />
              {formErrors.phone && (
                <span className="corporate-field-error">{formErrors.phone}</span>
              )}
            </label>
            <label htmlFor="corp-requirements">
              Requirements
              <textarea
                id="corp-requirements"
                name="requirements"
                placeholder="Number of devices, duration, city, etc."
                rows={4}
                value={quoteForm.requirements}
                onChange={handleQuoteChange('requirements')}
                aria-invalid={Boolean(formErrors.requirements)}
              />
              {formErrors.requirements && (
                <span className="corporate-field-error">{formErrors.requirements}</span>
              )}
            </label>
            <button
              type="submit"
              className="corporate-btn corporate-btn-primary corporate-form-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
            <p className="corporate-form-alt">
              Prefer to browse first?{' '}
              <Link to="/rent-products">View rent products</Link>
            </p>
          </form>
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
