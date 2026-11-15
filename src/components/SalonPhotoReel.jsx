import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './SalonPhotoReel.css'

export default function SalonPhotoReel() {
  const { navigate } = useNavigation()
  const scrollContainerRef = useRef(null)

  // Authentic salon interior photographs from Ajanta's Salon on Sharanpur Road
  const reelImages = [
    {
      src: '/images/salon/16.webp',
      alt: "Ajanta's Salon styling mirror stations and interior in Nashik",
      caption: 'Mirror Stations & Styling Chairs',
    },
    {
      src: '/images/salon/18.webp',
      alt: "Ajanta's Salon main hair studio and cutting floor",
      caption: 'Main Hair Studio & Floor',
    },
    {
      src: '/images/salon/15.webp',
      alt: "Ajanta's Salon private styling stations and lighting",
      caption: 'Private Grooming Stations',
    },
    {
      src: '/images/salon/19.webp',
      alt: "Ajanta's Salon hair wash and spa stations",
      caption: 'Hair Wash & Spa Area',
    },
    {
      src: '/images/salon/17.webp',
      alt: "Ajanta's Salon treatment room on Sharanpur Road",
      caption: 'Dedicated Treatment Suite',
    },
    {
      src: '/images/gallery/13.webp',
      alt: "Ajanta's Salon luxury hair wash lounges",
      caption: 'Reclining Shampoo Lounge',
    },
  ]

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.75
      scrollContainerRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  const handleViewGallery = (e) => {
    e.preventDefault()
    navigate('/gallery')
  }

  return (
    <section className="ss-photo-reel-section" aria-label="Salon Interior Photography">
      <div className="container">
        {/* Section Header with Left Heading and Right Arrow Navigation */}
        <div className="photo-reel-header reveal">
          <div className="photo-reel-title-wrap">
            <span className="section-eyebrow">SALON ATMOSPHERE</span>
            <h2 className="photo-reel-title">Inside Ajanta's Salon</h2>
            <p className="photo-reel-subtitle">
              Authentic photographs of our styling stations, wash lounges, and treatment suites on Sharanpur Road.
            </p>
          </div>

          <div className="photo-reel-controls">
            <button
              type="button"
              className="reel-arrow-btn"
              onClick={() => handleScroll('prev')}
              aria-label="Scroll previous photos"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="reel-arrow-btn"
              onClick={() => handleScroll('next')}
              aria-label="Scroll next photos"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Image Reel Track */}
      <div
        ref={scrollContainerRef}
        className="ss-photo-reel-container reveal reveal-delay-1"
        aria-label="Horizontal salon gallery reel"
      >
        <div className="ss-photo-reel-track">
          {reelImages.map((img, idx) => (
            <article key={idx} className="ss-reel-card">
              <div className="reel-card-img-box">
                <ImageWithFallback
                  src={img.src}
                  alt={img.alt}
                  className="reel-card-img"
                  priority={idx < 3}
                />
              </div>
              <div className="reel-card-meta">
                <span className="reel-card-num">0{idx + 1}.</span>
                <span className="reel-card-caption">{img.caption}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Footer Link to Full Gallery */}
      <div className="container">
        <div className="photo-reel-footer reveal reveal-delay-2">
          <a href="/gallery" className="editorial-link" onClick={handleViewGallery}>
            <span>View Full Portfolio & Client Transformations</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
