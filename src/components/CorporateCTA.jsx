import { useEffect, useRef, useState } from 'react'
import { Building2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './CorporateCTA.css'

export default function CorporateCTA() {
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
      ref={sectionRef}
      className={`corporate-cta ${visible ? 'is-visible' : ''}`}
    >
      <div className="corporate-cta-inner">
        <div className="corporate-cta-shine" aria-hidden="true" />
        <div className="corporate-content">
          <Building2 size={40} className="corporate-icon" />
          <div className="corporate-copy">
            <h2>Corporate & Bulk Rental Enquiry</h2>
            <p>
              Need laptops, desktops, or IT equipment for your team? Get custom pricing,
              bulk delivery, and dedicated account support for businesses.
            </p>
          </div>
        </div>
        <Link to="/corporate" className="corporate-btn">
          Get a Quote
          <ArrowRight size={18} className="corporate-btn-arrow" />
        </Link>
      </div>
    </section>
  )
}
