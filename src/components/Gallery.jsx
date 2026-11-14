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

  const categories = ['All', 'Hair & Styling', "Men's Grooming", 'Salon Interior']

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
      <div className="container">
        {/* Section Header (Optional if subpage banner already present) */}
        {!hideHeader ? (
          <div className="ss-gallery-header text-center reveal">
            <span className="section-eyebrow">SALON WORK</span>
            <h2 className="ss-gallery-title">
              Client Haircuts & Salon Interiors
            </h2>
            <p className="ss-gallery-subtitle">
              Authentic client haircuts, hair color transformations, and salon interior stations on Sharanpur Road, Nashik.
            </p>

            {/* Filter Pills */}
            <div className="ss-gallery-filters" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`ss-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="ss-gallery-filters-bar text-center reveal">
            <div className="ss-gallery-filters" role="tablist">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`ss-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Editorial Grid */}
        <div className="ss-gallery-grid reveal reveal-delay-1">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className={`ss-gallery-card aspect-${item.aspect || 'portrait'}`}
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
                  style={{ objectPosition: item.objectPosition || 'center center' }}
                  priority={idx < 6}
                />
                <div className="ss-card-overlay">
                  <div className="overlay-badge">
                    <Eye size={16} aria-hidden="true" />
                    <span>Expand</span>
                  </div>
                  <div className="overlay-text">
                    <span className="overlay-cat">{item.category}</span>
                    <h3 className="overlay-title">{item.title}</h3>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Instagram Link Strip */}
        <div className="ss-gallery-footer-strip">
          <div className="insta-lead">
            <InstagramIcon size={20} />
            <span>Follow our daily salon stories & guest transformations</span>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            <span>Visit {instagramHandle}</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
       {currentItem && createPortal(       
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
