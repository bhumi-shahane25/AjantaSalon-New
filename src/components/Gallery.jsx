import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Eye, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { salonData } from '../data/salonData'
import ImageWithFallback from './ImageWithFallback'
import './Gallery.css'

export default function Gallery({ hideHeader = false }) {
  const { gallery } = salonData
  const { instagramUrl, instagramHandle } = salonData.contact

  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  // Include all categories present in salonData.gallery so no authentic photo is hidden
  const categories = [
    'All',
    'Hair & Styling',
    "Men's Grooming",
    'Bridal & Occasion',
    'Skin Care',
    'Nails & Spa',
    'Salon Interior',
  ]

  const filteredItems = gallery.filter((item) => {
    if (activeFilter === 'All') return true
    return item.category === activeFilter
  })

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') nextLightbox()
      if (e.key === 'ArrowLeft') prevLightbox()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, filteredItems.length])

  // Disable background scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightboxIndex])

  const nextLightbox = () => {
    if (filteredItems.length === 0) return
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
  }

  const prevLightbox = () => {
    if (filteredItems.length === 0) return
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
  }

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null

  return (
    <section id="gallery" className="ss-gallery-section" aria-label="Ajanta's Salon Gallery Showcase">
      <div className="ss-inner">
        {!hideHeader ? (
          <div className="ss-gallery-header text-center reveal">
            <span className="gallery-eyebrow">SALON WORK</span>
            <h2 className="ss-gallery-title">
              Client Haircuts &amp; Salon Interiors
            </h2>
            <p className="ss-gallery-subtitle">
              Authentic client haircuts, hair colour transformations, and salon interior stations on Sharanpur Road, Nashik.
            </p>
          </div>
        ) : null}

        {/* Editorial Filter Tabs */}
        <div className="ss-gallery-filters-bar reveal">
          <div className="ss-gallery-filters" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`ss-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveFilter(cat)
                  setLightboxIndex(null)
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Editorial Photo Grid inside Split Right Column */}
        <div className="ss-gallery-grid reveal reveal-delay-1">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="ss-gallery-card"
              onClick={() => setLightboxIndex(idx)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setLightboxIndex(idx)
                }
              }}
              aria-label={`View photo: ${item.title}`}
            >
              <div className="ss-card-media">
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt || item.title}
                  className="ss-card-img"
                  objectPosition={item.objectPosition || 'center center'}
                  priority={idx < 6}
                />
                <div className="ss-card-overlay">
                  <div className="overlay-badge">
                    <Eye size={14} aria-hidden="true" />
                    <span>Expand</span>
                  </div>
                </div>
              </div>
              <div className="ss-card-caption">
                <span className="overlay-cat">{item.category}</span>
                <h3 className="overlay-title">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>

        {/* Instagram Link Strip */}
        <div className="ss-gallery-footer-strip reveal">
          <div className="insta-lead">
            <InstagramIcon size={18} />
            <span>Follow our daily salon stories &amp; guest transformations</span>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ss-link"
          >
            <span>Visit {instagramHandle}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentItem &&
        createPortal(
          <div
            className="ss-lightbox-modal"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            onClick={() => setLightboxIndex(null)}
          >
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              <button
                type="button"
                className="lightbox-nav-btn prev"
                onClick={prevLightbox}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                className="lightbox-nav-btn next"
                onClick={nextLightbox}
                aria-label="Next photograph"
              >
                <ChevronRight size={24} />
              </button>

              <div className="lightbox-figure">
                <img
                  src={currentItem.image}
                  alt={currentItem.alt || currentItem.title}
                  className="lightbox-img"
                />
                <div className="lightbox-caption">
                  <span className="lightbox-category">{currentItem.category}</span>
                  <h4 className="lightbox-title">{currentItem.title}</h4>
                  <span className="lightbox-counter">
                    {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
