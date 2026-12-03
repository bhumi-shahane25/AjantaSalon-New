import { useState, useEffect, useLayoutEffect } from 'react'
import { NavigationProvider, useNavigation } from './context/NavigationContext'
import { salonData } from './data/salonData'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

// Multi-Page Views
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

const ROUTE_STAGE_IMAGES = {
  '/': {
    src: '/images/salon/IMG_8780_upright.jpg',
    alt: "Client hair styling and luminous finish at Ajanta's Salon, Nashik",
    position: '48% 32%',
    mobileOrigin: '50% 0%',
    mobileScale: 1.25,
    mobileShiftY: -20,
    tabletScale: 1.22,
    tabletShiftY: -18,
  },
  '/about': {
    src: '/images/salon/18.webp',
    alt: "Ajanta's Salon interior styling floor on Sharanpur Road, Nashik",
    position: '45% 50%',
    mobileOrigin: '50% 0%',
    mobileScale: 1.28,
    mobileShiftY: -22,
    tabletScale: 1.22,
    tabletShiftY: -18,
  },
  '/services': {
    src: '/images/salon/IMG_8795_upright.jpg',
    alt: "Hair colour and styling craftsmanship at Ajanta's Salon, Nashik",
    position: '50% 40%',
    baseScale: 1.14,
    baseShiftX: -4.5,
    scrollShiftX: -2,
    origin: '50% 30%',
    mobileOrigin: '50% 0%',
    mobileScale: 1.36,
    mobileShiftY: -29,
    tabletScale: 1.28,
    tabletShiftY: -23,
  },
  '/gallery': {
    src: '/images/salon/IMG_5025.jpg',
    alt: "Traditional bridal artistry, floral hairstyle, and saree styling by Ajanta's Salon, Nashik",
    position: '50% 10%',
    baseScale: 1.26,
    baseShiftX: -12,
    scrollShiftX: -1,
    origin: '50% 22%',
  },
  '/contact': {
    src: '/images/salon/16.webp',
    alt: "Ajanta's Salon styling mirrors and wash lounge on Sharanpur Road",
    position: '50% 50%',
    mobileOrigin: '50% 0%',
    mobileScale: 1.28,
    mobileShiftY: -22,
    tabletScale: 1.22,
    tabletShiftY: -18,
  },
}

function AppContent() {
  const { currentPath } = useNavigation()
  const stageAsset = ROUTE_STAGE_IMAGES[currentPath] || ROUTE_STAGE_IMAGES['/']
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [preloaderMounted, setPreloaderMounted] = useState(true)
  const [stageTransform, setStageTransform] = useState('scale(1.04) translate3d(0, 0, 0)')

  const [stageOrigin, setStageOrigin] = useState(stageAsset.origin || '35% 30%')

  // Brief non-blocking entrance reveal inspired by ss.art4web.co preloader
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => setPreloaderDone(true), prefersReduced ? 0 : 260)
    const unmountTimer = setTimeout(() => setPreloaderMounted(false), prefersReduced ? 50 : 680)
    return () => {
      clearTimeout(timer)
      clearTimeout(unmountTimer)
    }
  }, [])

  // Subtle scroll-linked zoom & left-column framing on desktop (like ss.art4web.co canvas)
  useLayoutEffect(() => {
    let rafId = null
    const updateStage = () => {
      const y = window.scrollY || 0
      const progress = Math.min(y / 900, 1)
      const w = window.innerWidth
      const isDesktop = w > 1025
      const isMobile = w <= 640
      const isTablet = w > 640 && w <= 1025

      let baseScale = 1.04
      if (isDesktop) {
        baseScale = stageAsset.baseScale || 1.04
      } else if (isMobile && stageAsset.mobileScale) {
        baseScale = stageAsset.mobileScale
      } else if (isTablet && stageAsset.tabletScale) {
        baseScale = stageAsset.tabletScale
      }

      const scrollScale = stageAsset.baseScale ? 0.03 : 0.06
      const scale = baseScale + progress * scrollScale
      const baseShift = isDesktop ? (stageAsset.baseShiftX || 0) : 0
      const scrollDelta = stageAsset.scrollShiftX ?? -4.5
      const shiftX = isDesktop ? baseShift + progress * scrollDelta : 0
      const shiftY = isMobile
        ? (stageAsset.mobileShiftY || 0)
        : isTablet
          ? (stageAsset.tabletShiftY || 0)
          : 0

      const nextOrigin =
        (isMobile || isTablet) && stageAsset.mobileOrigin
          ? stageAsset.mobileOrigin
          : stageAsset.origin || '35% 30%'

      setStageOrigin(nextOrigin)
      setStageTransform(`translate3d(${shiftX.toFixed(2)}%, ${shiftY.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`)
      rafId = null
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStage)
      }
    }

    updateStage()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [
    currentPath,
    stageAsset.baseScale,
    stageAsset.baseShiftX,
    stageAsset.scrollShiftX,
    stageAsset.mobileOrigin,
    stageAsset.mobileScale,
    stageAsset.mobileShiftY,
    stageAsset.tabletScale,
    stageAsset.tabletShiftY,
    stageAsset.origin,
  ])

  // Route matching with clean normalization
  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage key="about" />
      case '/services':
        return <ServicesPage key="services" />
      case '/gallery':
        return <GalleryPage key="gallery" />
      case '/contact':
        return <ContactPage key="contact" />
      case '/':
      default:
        return <HomePage key="home" />
    }
  }

  return (
    <div className="ss-app-shell">
      {/* Initial Taupe Entrance Overlay */}
      {preloaderMounted && (
        <div className={`ss-preloader ${preloaderDone ? 'done' : ''}`} aria-hidden="true">
          <div className="ss-preloader-inner">
            <span className="ss-preloader-eyebrow">ESTD. {salonData.brand.establishmentYear} &bull; NASHIK</span>
            <div className="ss-preloader-brand">AJANTA'S SALON</div>
          </div>
        </div>
      )}

      {/* Fixed Visual Portrait / Studio Stage (Left 50% focus on Desktop, Top peek on Mobile) */}
      <div className="ss-stage" aria-hidden="true">
        <div
          key={currentPath}
          className="ss-stage-media"
          style={{
            transform: stageTransform,
            transformOrigin: stageOrigin,
          }}
        >
          <img
            src={stageAsset.src}
            alt={stageAsset.alt}
            className="ss-stage-img"
            style={{ objectPosition: stageAsset.position }}
            loading="eager"
          />
        </div>
        <div className="ss-stage-scrim" />
      </div>

      <div id="page">
        {/* Fixed Left 50% Editorial Sidebar Header (Desktop) / 94px Top Bar (<=1025px) */}
        <Navbar />

        {/* Right 50% Scrolling Editorial Content Column */}
        <main id="main-content" className="ss-content" role="main">
          {renderCurrentPage()}
          <Footer />
        </main>
      </div>

      {/* Floating WhatsApp shortcut and Mobile Sticky Booking Bar */}
      <FloatingActions />
    </div>
  )
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  )
}
