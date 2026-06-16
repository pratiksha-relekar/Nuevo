import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { bannerSlides } from '../data/bannerSlides'
import './HeroBanner.css'

const AUTO_PLAY_MS = 5000

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goTo = useCallback((index) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrent(index)
    setTimeout(() => setIsTransitioning(false), 600)
  }, [isTransitioning])

  const next = useCallback(() => {
    goTo((current + 1) % bannerSlides.length)
  }, [current, goTo])

  const prev = useCallback(() => {
    goTo((current - 1 + bannerSlides.length) % bannerSlides.length)
  }, [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, AUTO_PLAY_MS)
    return () => clearInterval(timer)
  }, [next])

  const slide = bannerSlides[current]

  return (
    <section className="hero-carousel" aria-label="Featured promotions">
      <div className="hero-carousel-track">
        {bannerSlides.map((s, i) => (
          <div
            key={s.id}
            className={`hero-slide ${i === current ? 'active' : ''}`}
            aria-hidden={i !== current}
          >
            <img src={s.image} alt="" className="hero-slide-bg" />
            <div className="hero-slide-overlay" />
          </div>
        ))}
      </div>

      <div className="hero-carousel-content">
        <div className="hero-carousel-inner" key={current}>
          <span className="hero-tag">{slide.tag}</span>
          <h1 className="hero-title">{slide.title}</h1>
          <p className="hero-subtitle">{slide.subtitle}</p>
          <a href={slide.link} className="hero-cta">
            {slide.cta}
          </a>
        </div>
      </div>

      <button
        type="button"
        className="hero-nav hero-nav-prev"
        onClick={prev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        className="hero-nav hero-nav-next"
        onClick={next}
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div className="hero-dots">
        {bannerSlides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
