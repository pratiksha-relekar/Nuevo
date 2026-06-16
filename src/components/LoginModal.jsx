import { useState } from 'react'
import { X, User, Mail, Lock } from 'lucide-react'
import './LoginModal.css'

export default function LoginModal({ onClose, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin({ email: email || 'user@nuevo.com', name: 'User' })
    onClose()
  }

  return (
    <div className="login-overlay" onClick={onClose} role="presentation">
      <div
        className="login-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="login-title"
      >
        <button type="button" className="login-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <div className="login-header">
          <div className="login-logo">nr</div>
          <h2 id="login-title">Welcome to Nuevo Rental</h2>
          <p>Login to access your dashboard — manage orders, payments, KYC, and support.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <Mail size={16} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="login-field">
            <Lock size={16} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button type="submit" className="login-submit">
            <User size={18} />
            Login
          </button>
        </form>
        <p className="login-hint">Demo: click Login to continue</p>
      </div>
    </div>
  )
}
