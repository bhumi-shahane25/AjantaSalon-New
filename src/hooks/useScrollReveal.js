import { useEffect } from 'react'

/**
 * useScrollReveal
 * Restrained, high-end scroll reveal animation.
 * Smoothly fades in and glides elements upward as they enter viewport.
 * Guarantees elements in view on mount are revealed immediately.
 * Respects prefers-reduced-motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    // 1. If user prefers reduced motion, reveal everything immediately
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-revealed')
      })
      return
    }

    // 2. Synchronous viewport check — reveals all above-fold & visible elements immediately
    const checkVisible = () => {
      const windowHeight = window.innerHeight || document.documentElement.clientHeight || 800
      document.querySelectorAll('.reveal:not(.is-revealed)').forEach((el) => {
        const rect = el.getBoundingClientRect()
        // If element is already in or above viewport
        if (rect.top <= windowHeight * 0.96) {
          el.classList.add('is-revealed')
        }
      })
    }

    // Run immediately on mount
    checkVisible()

    // 3. IntersectionObserver for smooth entry during scrolling
    let observer = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed')
              observer.unobserve(entry.target)
            }
          })
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px -20px 0px',
        }
      )

      document.querySelectorAll('.reveal:not(.is-revealed)').forEach((el) => {
        observer.observe(el)
      })
    }

    // 4. Also listen to scroll / resize as reliable fallback
    window.addEventListener('scroll', checkVisible, { passive: true })
    window.addEventListener('resize', checkVisible, { passive: true })

    // Safety fallback: reveal any remaining elements after 1.2s so content is never hidden
    const safetyTimer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-revealed)').forEach((el) => {
        el.classList.add('is-revealed')
      })
    }, 1200)

    return () => {
      clearTimeout(safetyTimer)
      window.removeEventListener('scroll', checkVisible)
      window.removeEventListener('resize', checkVisible)
      if (observer) observer.disconnect()
    }
  }, [])
}

