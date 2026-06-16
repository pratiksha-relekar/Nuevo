import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Phone, Globe, CheckCircle } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import './Contact.css'

const contactPoints = [
  'Have questions or need custom rentals?',
  'Our team is ready to assist.',
]

const initialForm = { name: '', email: '', phone: '', message: '' }

function validateContactForm(form) {
  const errors = {}
  const trimmedName = form.name.trim()
  const trimmedEmail = form.email.trim()
  const trimmedPhone = form.phone.trim()
  const trimmedMessage = form.message.trim()

  if (!trimmedName) {
    errors.name = 'Please enter your full name.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (trimmedPhone && !/^\d{10}$/.test(trimmedPhone.replace(/\D/g, ''))) {
    errors.phone = 'Please enter a valid 10-digit phone number.'
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.'
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [showLoginModal, setShowLoginModal] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setSubmitStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateContactForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitStatus(null)
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 800))

      const existing = JSON.parse(localStorage.getItem('nuevo_contact_messages') || '[]')
      localStorage.setItem('nuevo_contact_messages', JSON.stringify([payload, ...existing]))

      setForm(initialForm)
      setErrors({})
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
    navigate('/dashboard')
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserName('')
  }

  return (
    <div className="contact-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />

      <section className="contact-hero">
        <div className="contact-hero-inner">
          <h1>Contact Us</h1>
          <ul className="contact-hero-points">
            {contactPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <main className="contact-content">
        <div className="contact-inner">
          <div className="contact-info">
            <h2>Reach Us</h2>

            <ul className="contact-details">
              <li>
                <Phone size={20} />
                <div>
                  <strong>Phone</strong>
                  <a href="tel:8080808964">8080808964</a>
                </div>
              </li>
              <li>
                <Globe size={20} />
                <div>
                  <strong>Website</strong>
                  <a href="https://www.nuevorental.com" target="_blank" rel="noopener noreferrer">
                    www.nuevorental.com
                  </a>
                </div>
              </li>
              <li>
                <Mail size={20} />
                <div>
                  <strong>Email</strong>
                  <a href="mailto:support@nuevorental.com">support@nuevorental.com</a>
                </div>
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send a Message</h2>

            {submitStatus === 'success' && (
              <div className="contact-alert contact-alert-success" role="status">
                <CheckCircle size={18} />
                <p>
                  Thank you! Your message has been sent. Our team will get back to you shortly.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="contact-alert contact-alert-error" role="alert">
                <p>Something went wrong. Please try again or email us at support@nuevorental.com.</p>
              </div>
            )}

            <label htmlFor="contact-name">
              Full Name
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <span id="contact-name-error" className="contact-field-error">
                  {errors.name}
                </span>
              )}
            </label>
            <label htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && (
                <span id="contact-email-error" className="contact-field-error">
                  {errors.email}
                </span>
              )}
            </label>
            <label htmlFor="contact-phone">
              Phone
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="8080808964"
                value={form.phone}
                onChange={handleChange('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              />
              {errors.phone && (
                <span id="contact-phone-error" className="contact-field-error">
                  {errors.phone}
                </span>
              )}
            </label>
            <label htmlFor="contact-message">
              Message
              <textarea
                id="contact-message"
                name="message"
                placeholder="How can we help you?"
                rows={5}
                value={form.message}
                onChange={handleChange('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && (
                <span id="contact-message-error" className="contact-field-error">
                  {errors.message}
                </span>
              )}
            </label>
            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </main>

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
