import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getMenuActiveIndex, menuBarItems } from '../data/menuBarItems'
import './MenuBarNav.css'

export default function MenuBarNav() {
  const location = useLocation()
  const itemRefs = useRef([])
  const activeIndex = getMenuActiveIndex(location.pathname)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const [readyToAnimate, setReadyToAnimate] = useState(false)

  const measureIndicator = useCallback((index) => {
    const item = itemRefs.current[index]
    if (!item) return

    setIndicator({
      left: item.offsetLeft,
      width: item.getBoundingClientRect().width,
    })
  }, [])

  useLayoutEffect(() => {
    measureIndicator(activeIndex)
    const frame = window.requestAnimationFrame(() => {
      setReadyToAnimate(true)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeIndex, measureIndicator])

  useEffect(() => {
    const handleResize = () => measureIndicator(activeIndex)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeIndex, measureIndicator])

  return (
    <div className="menu-bar-nav-wrap">
      <nav className="menu-bar-nav" aria-label="Main navigation">
        <div className="menu-bar-pills">
          {menuBarItems.map((item, index) => (
            <Link
              key={item.to}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              to={item.to}
              className={`menu-bar-item ${activeIndex === index ? 'active' : ''}`}
              aria-current={activeIndex === index ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}

          <div className="menu-bar-indicator-track" aria-hidden="true">
            <div
              className={`menu-bar-indicator ${readyToAnimate ? 'is-animated' : 'is-initial'}`}
              style={{
                left: `${indicator.left}px`,
                width: `${indicator.width}px`,
              }}
            />
          </div>
        </div>
      </nav>
    </div>
  )
}
