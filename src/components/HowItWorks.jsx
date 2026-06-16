import { useEffect, useRef, useState } from 'react'
import { Search, FileCheck, CreditCard, Truck } from 'lucide-react'
import { howItWorksSteps } from '../data/constants'
import './HowItWorks.css'

const stepIcons = [Search, FileCheck, CreditCard, Truck]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`how-it-works ${visible ? 'is-visible' : ''}`}
      ref={sectionRef}
    >
      <div className="how-it-works-inner">
        <h2>How It Works</h2>
        <p className="how-it-works-subtitle">
          Book → KYC → Pay → Deliver — your rental in 4 simple steps
        </p>

        <div className="steps-timeline">
          <div className="steps-track" aria-hidden="true">
            <div className="steps-track-line" />
          </div>

          <div className="steps-row">
            {howItWorksSteps.map((item, index) => {
              const Icon = stepIcons[index]
              return (
                <article
                  key={item.step}
                  className="step-card"
                  style={{ '--step-delay': `${index * 0.15}s` }}
                >
                  <div className="step-node-wrap">
                    <div className="step-node-ring" />
                    <div className="step-number">
                      <Icon size={20} strokeWidth={2.2} />
                      <span className="step-num-label">{item.step}</span>
                    </div>
                  </div>

                  <div className="step-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
