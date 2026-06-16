import { Star } from 'lucide-react'
import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { demoStargazers } from '../data/demoStargazers'
import './GitHubStarsAnimation.css'

const TRANSITION_DURATION = 0.3
const EASE_OUT_CUBIC = [0.215, 0.61, 0.355, 1]
const COUNTDOWN_DURATION = 2000
const AVATAR_COUNT = 5
const STAGGER_DELAY = 0.05

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function GitHubStarsAnimation({
  owner = 'educlopez',
  repo = 'smoothui',
  stargazers: providedStargazers,
  starCount: providedStarCount,
  apiEndpoint,
  className = '',
  avatarClassName = '',
  countClassName = '',
  showAvatars = true,
  maxAvatars = AVATAR_COUNT,
}) {
  const hasProvidedData = Boolean(providedStargazers && providedStarCount !== undefined)
  const [stargazers, setStargazers] = useState(() => providedStargazers || demoStargazers)
  const [starCount, setStarCount] = useState(() => providedStarCount ?? 248)
  const [displayCount, setDisplayCount] = useState(0)
  const [isLoading, setIsLoading] = useState(!hasProvidedData)
  const [error, setError] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const countSpring = useSpring(0, {
    stiffness: 100,
    damping: 30,
  })

  useEffect(() => {
    if (hasProvidedData) return undefined

    let cancelled = false

    const fetchData = async () => {
      try {
        setIsLoading(true)
        setError(false)

        if (apiEndpoint) {
          const response = await fetch(`${apiEndpoint}?owner=${owner}&repo=${repo}`)
          if (response.ok) {
            const data = await response.json()
            if (!cancelled) {
              if (data.stargazers) {
                setStargazers(data.stargazers.slice(0, maxAvatars))
              }
              if (data.stars !== undefined) {
                setStarCount(data.stars)
              }
              setIsLoading(false)
            }
            return
          }
        }

        const headers = { Accept: 'application/vnd.github.v3+json' }
        const [repoResponse, stargazersResponse] = await Promise.all([
          fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers }),
          fetch(
            `https://api.github.com/repos/${owner}/${repo}/stargazers?per_page=${maxAvatars}`,
            { headers },
          ),
        ])

        if (cancelled) return

        if (repoResponse.ok) {
          try {
            const repoData = await repoResponse.json()
            setStarCount(repoData.stargazers_count || 248)
          } catch {
            setStarCount(248)
          }
        }

        if (stargazersResponse.ok) {
          try {
            const stargazersData = await stargazersResponse.json()
            if (stargazersData.length > 0) {
              setStargazers(stargazersData.slice(0, maxAvatars))
            }
          } catch {
            // keep demo avatars
          }
        }
      } catch {
        if (!cancelled) setError(true)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    fetchData()
    return () => {
      cancelled = true
    }
  }, [owner, repo, apiEndpoint, maxAvatars, hasProvidedData])

  useEffect(() => {
    if (shouldReduceMotion || starCount === 0) return undefined

    const startTime = Date.now()
    const endValue = starCount

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / COUNTDOWN_DURATION, 1)
      const eased = 1 - (1 - progress) ** 3
      const current = Math.floor(endValue * eased)
      setDisplayCount(current)
      countSpring.set(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayCount(endValue)
        countSpring.set(endValue)
      }
    }

    animate()
    return undefined
  }, [starCount, countSpring, shouldReduceMotion])

  const shownCount = shouldReduceMotion ? starCount : displayCount

  if (isLoading) {
    return (
      <div className={cn('github-stars github-stars-loading', className)}>
        <div className="github-stars-skeleton-avatar" />
        <div className="github-stars-skeleton-count" />
      </div>
    )
  }

  if (error && starCount === 0) {
    return null
  }

  const visibleAvatars = stargazers.slice(0, maxAvatars)

  return (
    <div className={cn('github-stars', className)}>
      {showAvatars && visibleAvatars.length > 0 && (
        <div className="github-stars-avatars">
          {visibleAvatars.map((stargazer, index) => (
            <motion.a
              key={stargazer.login}
              href={stargazer.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${stargazer.login}'s profile`}
              className={cn('github-stars-avatar', avatarClassName)}
              style={{ marginLeft: index > 0 ? '-8px' : '0' }}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.8, x: -20 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, x: 0 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: TRANSITION_DURATION,
                      delay: index * STAGGER_DELAY,
                      ease: EASE_OUT_CUBIC,
                    }
              }
              whileHover={shouldReduceMotion ? {} : { scale: 1.1, zIndex: 20 }}
            >
              <img src={stargazer.avatar_url} alt={`${stargazer.login}'s avatar`} />
            </motion.a>
          ))}
        </div>
      )}

      <motion.div
        className={cn('github-stars-count', countClassName)}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: TRANSITION_DURATION, ease: EASE_OUT_CUBIC }
        }
      >
        <Star size={16} className="github-stars-icon" />
        <motion.span
          className="github-stars-number"
          animate={shouldReduceMotion ? { scale: 1 } : { scale: [1, 1.1, 1] }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.3, ease: EASE_OUT_CUBIC }
          }
        >
          {shownCount.toLocaleString()}
        </motion.span>
        <span className="github-stars-label">
          {shownCount === 1 ? 'star' : 'stars'}
        </span>
      </motion.div>
    </div>
  )
}
