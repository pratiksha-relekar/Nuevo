import { rentalPlans } from '../data/constants'
import './TopRentalPlans.css'

export default function TopRentalPlans({ selectedPlan, onPlanSelect }) {
  return (
    <section className="top-rental-plans">
      <div className="plans-header">
        <h2>Top Rental Plans</h2>
        <p>Choose a duration that fits your needs — longer plans save more</p>
      </div>
      <div className="plans-grid">
        {rentalPlans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
            onClick={() => onPlanSelect(plan.id)}
          >
            {plan.popular && <span className="plan-badge">Most Popular</span>}
            <span className="plan-duration">{plan.duration}</span>
            {plan.discount > 0 && (
              <span className="plan-discount">Save {plan.discount}%</span>
            )}
            <span className="plan-desc">{plan.description}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
