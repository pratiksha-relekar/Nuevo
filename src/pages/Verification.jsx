import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Upload,
  User,
  MapPin,
  FileCheck,
  CheckCircle,
  ChevronRight,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import LoginModal from '../components/LoginModal'
import './Verification.css'

const kycSteps = [
  { id: 1, label: 'Personal Details', icon: User },
  { id: 2, label: 'ID Proof', icon: FileCheck },
  { id: 3, label: 'Address Proof', icon: MapPin },
  { id: 4, label: 'Verification', icon: CheckCircle },
]

export default function Verification() {
  const [selectedCity, setSelectedCity] = useState('Pune')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [userName, setUserName] = useState('User')
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    aadhaar: '',
    address: '',
    city: '',
    pinCode: '',
  })

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleNextStep = () => {
    if (currentStep < 4) setCurrentStep((s) => s + 1)
  }

  return (
    <div className="verification-page">
      <Header
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={() => setIsLoggedIn(false)}
        wishlistCount={0}
        cartCount={0}
      />

      <div className="verification-banner">
        <div className="verification-banner-inner">
          <h1>Secure &amp; Quick KYC Verification</h1>
          <nav className="verification-breadcrumb">
            <Link to="/">Home</Link>
            <span>&gt;&gt;</span>
            <span className="active">Verification</span>
          </nav>
        </div>
      </div>

      <main className="verification-content">
        <div className="verification-layout">
          <div className="verification-main">
            <div className="kyc-intro">
              <ul className="kyc-intro-list">
                <li>To ensure safe rentals, basic KYC is required.</li>
                <li>Upload valid ID and complete verification in minutes.</li>
                <li>All data is encrypted and secure.</li>
              </ul>
            </div>

            <div className="kyc-progress">
              {kycSteps.map((step) => {
                const Icon = step.icon
                const isActive = currentStep === step.id
                const isDone = currentStep > step.id
                return (
                  <div
                    key={step.id}
                    className={`kyc-step-indicator ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  >
                    <div className="kyc-step-circle">
                      {isDone ? <CheckCircle size={18} /> : <Icon size={18} />}
                    </div>
                    <span>{step.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="kyc-form-card">
              {currentStep === 1 && (
                <>
                  <h2>Personal Details</h2>
                  <p>Enter your basic information for KYC verification</p>
                  <div className="kyc-form-grid">
                    <label>
                      Full Name
                      <input
                        type="text"
                        placeholder="As per ID proof"
                        value={formData.fullName}
                        onChange={handleInputChange('fullName')}
                      />
                    </label>
                    <label>
                      Email
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleInputChange('email')}
                      />
                    </label>
                    <label>
                      Phone Number
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange('phone')}
                      />
                    </label>
                    <label>
                      Aadhaar Number
                      <input
                        type="text"
                        placeholder="XXXX XXXX XXXX"
                        value={formData.aadhaar}
                        onChange={handleInputChange('aadhaar')}
                        maxLength={14}
                      />
                    </label>
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <h2>Upload ID Proof</h2>
                  <p>Upload a clear photo of your Aadhaar, PAN, or Driving License</p>
                  <div className="upload-zone">
                    <Upload size={32} />
                    <span>Drag & drop or click to upload</span>
                    <span className="upload-hint">PDF, JPG, PNG — max 5MB</span>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <h2>Address Proof</h2>
                  <p>Provide your delivery address and upload address proof</p>
                  <div className="kyc-form-grid">
                    <label className="full-width">
                      Full Address
                      <input
                        type="text"
                        placeholder="House no., street, area"
                        value={formData.address}
                        onChange={handleInputChange('address')}
                      />
                    </label>
                    <label>
                      City
                      <input
                        type="text"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleInputChange('city')}
                      />
                    </label>
                    <label>
                      Pin Code
                      <input
                        type="text"
                        placeholder="411001"
                        value={formData.pinCode}
                        onChange={handleInputChange('pinCode')}
                        maxLength={6}
                      />
                    </label>
                  </div>
                  <div className="upload-zone">
                    <Upload size={32} />
                    <span>Upload address proof (utility bill / rent agreement)</span>
                  </div>
                </>
              )}

              {currentStep === 4 && (
                <>
                  <h2>Review & Submit</h2>
                  <p>Verify your details before submitting for KYC approval</p>
                  <div className="review-summary">
                    <div className="review-row">
                      <span>Name</span>
                      <strong>{formData.fullName || '—'}</strong>
                    </div>
                    <div className="review-row">
                      <span>Email</span>
                      <strong>{formData.email || '—'}</strong>
                    </div>
                    <div className="review-row">
                      <span>Phone</span>
                      <strong>{formData.phone || '—'}</strong>
                    </div>
                    <div className="review-row">
                      <span>Address</span>
                      <strong>{formData.address || '—'}</strong>
                    </div>
                  </div>
                  <p className="verification-note">
                    Verification typically completes within 24 hours. You will be notified via email.
                  </p>
                </>
              )}

              <div className="kyc-form-actions">
                {currentStep > 1 && (
                  <button
                    type="button"
                    className="kyc-btn secondary"
                    onClick={() => setCurrentStep((s) => s - 1)}
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  className="kyc-btn primary"
                  onClick={handleNextStep}
                >
                  {currentStep === 4 ? 'Submit for Verification' : 'Continue'}
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <FloatingActions />

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={(user) => {
            setIsLoggedIn(true)
            setUserName(user.name || 'User')
          }}
        />
      )}
    </div>
  )
}
