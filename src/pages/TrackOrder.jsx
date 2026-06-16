import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  MapPin,
  Truck,
  Headphones,
  Search,
  Download,
  CalendarPlus,
  RotateCcw,
  ExternalLink,
  AlertCircle,
  Clock,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import { useAuth } from '../hooks/useAuth'
import { useShopping } from '../hooks/useShopping'
import { demoTrackOrder, findOrderById } from '../data/trackOrder'
import './TrackOrder.css'

function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function StatusBadge({ status }) {
  const className = status.toLowerCase().replace(/\s+/g, '-')
  return <span className={`track-status-badge track-status-${className}`}>{status}</span>
}

function PaymentBadge({ status }) {
  const className = status.toLowerCase()
  return <span className={`track-payment-badge track-payment-${className}`}>{status}</span>
}

function TimelineIcon({ status }) {
  if (status === 'completed') return '✅'
  if (status === 'active') return '🚚'
  return '○'
}

export default function TrackOrder() {
  const { isLoggedIn, userName, logout } = useAuth()
  const { cartCount, wishlistCount, cartBump } = useShopping()
  const [orderIdInput, setOrderIdInput] = useState(demoTrackOrder.orderId)
  const [order, setOrder] = useState(demoTrackOrder)
  const [searchError, setSearchError] = useState('')

  const handleTrackSearch = (e) => {
    e.preventDefault()
    const found = findOrderById(orderIdInput)
    if (!found) {
      setSearchError('Order not found. Try #NR123456')
      return
    }
    setSearchError('')
    setOrder(found)
  }

  return (
    <div className="track-order-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={logout}
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartBump={cartBump}
      />

      <section className="track-hero">
        <div className="track-hero-inner">
          <div className="track-hero-icon" aria-hidden="true">
            <Package size={28} />
          </div>
          <h1>Track Order</h1>
          <p>Enter your order ID to view rental status, delivery updates, and payment details.</p>

          <form className="track-search-form" onSubmit={handleTrackSearch}>
            <div className="track-search-input-wrap">
              <Search size={18} aria-hidden="true" />
              <input
                type="text"
                placeholder="Enter Order ID e.g. #NR123456"
                value={orderIdInput}
                onChange={(e) => {
                  setOrderIdInput(e.target.value)
                  setSearchError('')
                }}
              />
            </div>
            <button type="submit" className="track-search-btn">
              Track Order
            </button>
          </form>
          {searchError && (
            <p className="track-search-error" role="alert">
              {searchError}
            </p>
          )}
        </div>
      </section>

      <main className="track-content">
        <div className="track-layout">
          <section className="track-card track-order-summary">
            <div className="track-card-head">
              <h2>📦 Track Order</h2>
              <StatusBadge status={order.rentalStatus} />
            </div>

            <dl className="track-details-grid">
              <div>
                <dt>Order ID</dt>
                <dd>#{order.orderId}</dd>
              </div>
              <div>
                <dt>Product Name</dt>
                <dd>{order.productName}</dd>
              </div>
              <div>
                <dt>Rental Status</dt>
                <dd><StatusBadge status={order.rentalStatus} /></dd>
              </div>
              <div>
                <dt>Order Date</dt>
                <dd>{order.orderDate}</dd>
              </div>
              <div>
                <dt>Rental Period</dt>
                <dd>{order.rentalPeriod}</dd>
              </div>
              <div>
                <dt>Expected Delivery Date</dt>
                <dd>{order.expectedDeliveryDate}</dd>
              </div>
              <div className="track-details-full">
                <dt>Pickup / Delivery Address</dt>
                <dd>
                  <MapPin size={16} aria-hidden="true" />
                  {order.address}
                </dd>
              </div>
              <div>
                <dt>Security Deposit</dt>
                <dd>{formatCurrency(order.securityDeposit)}</dd>
              </div>
              <div>
                <dt>Rental Cost</dt>
                <dd>{formatCurrency(order.rentalCost)}</dd>
              </div>
              <div>
                <dt>Payment Status</dt>
                <dd><PaymentBadge status={order.paymentStatus} /></dd>
              </div>
            </dl>
          </section>

          <section className="track-card track-timeline-card">
            <h2>📍 Order Timeline</h2>
            <ol className="track-timeline">
              {order.timeline.map((step, index) => (
                <li
                  key={step.id}
                  className={`track-timeline-item track-timeline-${step.status}`}
                >
                  <span className="track-timeline-marker" aria-hidden="true">
                    <TimelineIcon status={step.status} />
                  </span>
                  <div className="track-timeline-body">
                    <p>{step.label}</p>
                    {step.status === 'active' && (
                      <span className="track-timeline-active-label">In progress</span>
                    )}
                  </div>
                  {index < order.timeline.length - 1 && (
                    <span className="track-timeline-line" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section className="track-card">
            <h2>👤 Customer Details</h2>
            <dl className="track-info-list">
              <div>
                <dt>Customer Name</dt>
                <dd>{order.customer.name}</dd>
              </div>
              <div>
                <dt>Contact Number</dt>
                <dd>
                  <a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email Address</dt>
                <dd>
                  <a href={`mailto:${order.customer.email}`}>{order.customer.email}</a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="track-card">
            <h2>🚚 Delivery Partner</h2>
            <dl className="track-info-list">
              <div>
                <dt>Courier Name</dt>
                <dd>{order.delivery.courierName}</dd>
              </div>
              <div>
                <dt>Tracking Number</dt>
                <dd className="track-mono">{order.delivery.trackingNumber}</dd>
              </div>
              <div>
                <dt>Live Tracking Link</dt>
                <dd>
                  <a
                    href={order.delivery.trackingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="track-external-link"
                  >
                    Track shipment live
                    <ExternalLink size={14} />
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="track-card track-support-card">
            <h2>🎧 Support</h2>
            <ul className="track-support-links">
              <li>
                <Link to="/contact">
                  <Headphones size={18} />
                  Contact Customer Support
                </Link>
              </li>
              <li>
                <Link to="/support">
                  <AlertCircle size={18} />
                  Report an Issue
                </Link>
              </li>
              <li>
                <Link to="/dashboard#upgrade">
                  <CalendarPlus size={18} />
                  Extend Rental Duration
                </Link>
              </li>
              <li>
                <button type="button" className="track-support-action">
                  <Clock size={18} />
                  Cancel Order (if eligible)
                </button>
              </li>
            </ul>
          </section>

          <section className="track-card track-actions-card">
            <h2>Quick Actions</h2>
            <div className="track-action-buttons">
              <a
                href={order.delivery.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="track-action-btn track-action-primary"
              >
                <Truck size={18} />
                Track Live
              </a>
              <button type="button" className="track-action-btn track-action-outline">
                <Download size={18} />
                Download Invoice
              </button>
              <Link to="/dashboard#upgrade" className="track-action-btn track-action-outline">
                <CalendarPlus size={18} />
                Extend Rental
              </Link>
              <button type="button" className="track-action-btn track-action-outline">
                <RotateCcw size={18} />
                Request Return
              </button>
              <Link to="/contact" className="track-action-btn track-action-outline">
                <Headphones size={18} />
                Contact Support
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
