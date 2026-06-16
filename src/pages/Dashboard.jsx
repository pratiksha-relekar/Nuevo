import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Package,
  CreditCard,
  ShieldCheck,
  Headphones,
  ArrowUpCircle,
  Calendar,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import './Dashboard.css'

const dashboardSections = [
  {
    id: 'orders',
    title: 'My Orders',
    description: 'View active rentals, order history, and delivery status.',
    icon: Package,
  },
  {
    id: 'payments',
    title: 'Payments & Invoices',
    description: 'Track payments, download GST invoices, and billing history.',
    icon: CreditCard,
  },
  {
    id: 'kyc',
    title: 'KYC Status',
    description: 'Check verification status and complete pending KYC steps.',
    icon: ShieldCheck,
    href: '/verification',
  },
  {
    id: 'support',
    title: 'Support Tickets',
    description: 'Raise tickets and get help from our support team.',
    icon: Headphones,
  },
  {
    id: 'upgrade',
    title: 'Upgrade / Extend Rental',
    description: 'Extend your rental period or upgrade to a better device.',
    icon: ArrowUpCircle,
  },
  {
    id: 'pickup',
    title: 'Schedule Pickup',
    description: 'Book a convenient pickup when your rental period ends.',
    icon: Calendar,
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump } = useShopping()

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login?redirect=/dashboard', { replace: true })
    }
  }, [isLoggedIn, navigate])

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="dashboard-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        isLoggedIn
        userName={userName}
        onLogout={logout}
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartBump={cartBump}
      />

      <section className="dashboard-hero">
        <div className="dashboard-hero-inner">
          <h1>Dashboard</h1>
          <p className="dashboard-welcome">Welcome to your Nuevo Rental dashboard.</p>
          <p className="dashboard-subtext">
            Manage orders, payments, KYC, and support easily.
          </p>
        </div>
      </section>

      <main className="dashboard-content">
        <div className="dashboard-inner">
          <div className="dashboard-grid">
            {dashboardSections.map((section) => {
              const Icon = section.icon
              const content = (
                <>
                  <div className="dashboard-card-icon">
                    <Icon size={22} />
                  </div>
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </>
              )

              return section.href ? (
                <Link key={section.id} to={section.href} className="dashboard-card">
                  {content}
                </Link>
              ) : (
                <article key={section.id} id={section.id} className="dashboard-card">
                  {content}
                </article>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
