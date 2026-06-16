import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Home, Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import {
  getStoredUser,
  setStoredUser,
  loginWithEmail,
  registerWithEmail,
} from '../utils/auth'
import './Login.css'

const loginFormInitial = { email: '', password: '' }
const signupFormInitial = { name: '', email: '', password: '', confirmPassword: '' }

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function validateLoginForm(form) {
  const errors = {}
  const email = form.email.trim()
  const password = form.password

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!password) {
    errors.password = 'Please enter your password.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

function validateSignupForm(form) {
  const errors = validateLoginForm(form)
  const name = form.name.trim()
  const confirmPassword = form.confirmPassword

  if (!name) {
    errors.name = 'Please enter your full name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get('redirect') || '/dashboard'
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(loginFormInitial)
  const [signupForm, setSignupForm] = useState(signupFormInitial)
  const [formErrors, setFormErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [showSignupPassword, setShowSignupPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    const existingUser = getStoredUser()
    if (existingUser) {
      navigate(redirectTo, { replace: true })
    }
  }, [navigate, redirectTo])

  const completeLogin = (user) => {
    setStoredUser(user)
    navigate(redirectTo, { replace: true })
  }

  const handleGoogleLogin = () => {
    completeLogin({
      name: 'Google User',
      email: 'user@gmail.com',
      provider: 'google',
      loggedInAt: new Date().toISOString(),
    })
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setFormErrors({})
    setFormError('')
  }

  const handleLoginChange = (field) => (e) => {
    setLoginForm((prev) => ({ ...prev, [field]: e.target.value }))
    setFormErrors((prev) => ({ ...prev, [field]: '' }))
    setFormError('')
  }

  const handleSignupChange = (field) => (e) => {
    setSignupForm((prev) => ({ ...prev, [field]: e.target.value }))
    setFormErrors((prev) => ({ ...prev, [field]: '' }))
    setFormError('')
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateLoginForm(loginForm)
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors)
      setFormError('')
      return
    }

    setIsSubmitting(true)
    setFormError('')

    await new Promise((resolve) => setTimeout(resolve, 500))

    const result = loginWithEmail(loginForm.email, loginForm.password)
    setIsSubmitting(false)

    if (result.error) {
      setFormError(result.error)
      return
    }

    completeLogin(result.user)
  }

  const handleSignupSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateSignupForm(signupForm)
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors)
      setFormError('')
      return
    }

    setIsSubmitting(true)
    setFormError('')

    await new Promise((resolve) => setTimeout(resolve, 500))

    const result = registerWithEmail(signupForm)
    setIsSubmitting(false)

    if (result.error) {
      setFormError(result.error)
      return
    }

    completeLogin(result.user)
  }

  return (
    <div className="login-page">
      <div className="login-page-bg" aria-hidden="true" />

      <Link to="/" className="login-home-btn">
        <Home size={18} />
        Home
      </Link>

      <main className="login-page-main">
        <div className="login-card">
          <div className="login-card-header">
            <span className="login-card-logo">nr</span>
            <h1>Login or Sign Up</h1>
            <p>
              Access your dashboard to manage orders, payments, KYC, and support.
            </p>
          </div>

          <div className="login-mode-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`login-mode-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`login-mode-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => switchMode('signup')}
            >
              Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <form className="login-email-form" onSubmit={handleLoginSubmit} noValidate>
              <label htmlFor="login-email">
                Email
                <div className="login-input-wrap">
                  <Mail size={16} aria-hidden="true" />
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={loginForm.email}
                    onChange={handleLoginChange('email')}
                    aria-invalid={Boolean(formErrors.email)}
                    autoComplete="email"
                  />
                </div>
                {formErrors.email && (
                  <span className="login-field-error">{formErrors.email}</span>
                )}
              </label>

              <label htmlFor="login-password">
                Password
                <div className="login-input-wrap">
                  <Lock size={16} aria-hidden="true" />
                  <input
                    id="login-password"
                    type={showLoginPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={handleLoginChange('password')}
                    aria-invalid={Boolean(formErrors.password)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                  >
                    {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {formErrors.password && (
                  <span className="login-field-error">{formErrors.password}</span>
                )}
              </label>

              {formError && (
                <p className="login-form-error" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form className="login-email-form" onSubmit={handleSignupSubmit} noValidate>
              <label htmlFor="signup-name">
                Full Name
                <div className="login-input-wrap">
                  <User size={16} aria-hidden="true" />
                  <input
                    id="signup-name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={signupForm.name}
                    onChange={handleSignupChange('name')}
                    aria-invalid={Boolean(formErrors.name)}
                    autoComplete="name"
                  />
                </div>
                {formErrors.name && (
                  <span className="login-field-error">{formErrors.name}</span>
                )}
              </label>

              <label htmlFor="signup-email">
                Email
                <div className="login-input-wrap">
                  <Mail size={16} aria-hidden="true" />
                  <input
                    id="signup-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={signupForm.email}
                    onChange={handleSignupChange('email')}
                    aria-invalid={Boolean(formErrors.email)}
                    autoComplete="email"
                  />
                </div>
                {formErrors.email && (
                  <span className="login-field-error">{formErrors.email}</span>
                )}
              </label>

              <label htmlFor="signup-password">
                Password
                <div className="login-input-wrap">
                  <Lock size={16} aria-hidden="true" />
                  <input
                    id="signup-password"
                    type={showSignupPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={signupForm.password}
                    onChange={handleSignupChange('password')}
                    aria-invalid={Boolean(formErrors.password)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowSignupPassword((prev) => !prev)}
                    aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
                  >
                    {showSignupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {formErrors.password && (
                  <span className="login-field-error">{formErrors.password}</span>
                )}
              </label>

              <label htmlFor="signup-confirm-password">
                Confirm Password
                <div className="login-input-wrap">
                  <Lock size={16} aria-hidden="true" />
                  <input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={signupForm.confirmPassword}
                    onChange={handleSignupChange('confirmPassword')}
                    aria-invalid={Boolean(formErrors.confirmPassword)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {formErrors.confirmPassword && (
                  <span className="login-field-error">{formErrors.confirmPassword}</span>
                )}
              </label>

              {formError && (
                <p className="login-form-error" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>
          )}

          <div className="login-divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className="login-google-btn"
            onClick={handleGoogleLogin}
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="login-terms">
            By continuing, you agree to Nuevo Rental&apos;s{' '}
            <Link to="/support">Terms</Link> and{' '}
            <Link to="/support">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  )
}
