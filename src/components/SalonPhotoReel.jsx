import { useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './SalonPhotoReel.css'

export default function SalonPhotoReel() {
  const { experienceYears } = salonData.brand
  const { navigate } = useNavigation()
  const scrollContainerRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0 })

  const reelImages = [
    {
      src: '/images/salon/16.webp',
      alt: "Ajanta's Salon styling mirror stations and interior in Nashik",
      caption: 'Mirror Stations & Wash Lounge',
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
      caption: 'Styling Mirrors & Chairs',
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
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.72
      scrollContainerRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  const handleMouseDown = (e) => {
    if (!scrollContainerRef.current) return
    setIsDragging(true)
    dragState.current = {
      startX: e.pageX - scrollContainerRef.current.offsetLeft,
      scrollLeft: scrollContainerRef.current.scrollLeft,
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollContainerRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollContainerRef.current.offsetLeft
    const walk = (x - dragState.current.startX) * 1.25
    scrollContainerRef.current.scrollLeft = dragState.current.scrollLeft - walk
  }

  const stopDragging = () => setIsDragging(false)

  const handleViewGallery = (e) => {
    e.preventDefault()
    navigate('/gallery')
  }

  return (
    <section className="ss-photo-reel-section" aria-label="Salon Interior Photography & Heritage">
      {/* 1. Draggable Horizontal Gallery Strip (Reference .about .gallery) */}
      <div className="ss-inner reel-controls-bar reveal">
        <span className="reel-bar-label">INSIDE AJANTA'S SALON &bull; SHARANPUR ROAD</span>
        <div className="photo-reel-controls">
          <button
            type="button"
            className="reel-arrow-btn"
            onClick={() => handleScroll('prev')}
            aria-label="Scroll previous photos"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="reel-arrow-btn"
            onClick={() => handleScroll('next')}
            aria-label="Scroll next photos"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className={`ss-photo-reel-container reveal reveal-delay-1 ${isDragging ? 'down' : ''}`}
        aria-label="Horizontal salon gallery reel"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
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

      {/* 2. Bottom Split Quote + Circular Framed Card (Exact Reference .about .bottom-section) */}
      <div className="ss-inner ss-about-bottom-split reveal reveal-delay-2">
        <div className="ss-quote-col">
          <div className="ss-quote-inner">
            <p>
              “Every client deserves honest advice, attentive time, and care that actually suits their hair texture and skin tone. We only use professional products we trust on ourselves.”
            </p>
            {/* Minimalist Editorial Signature Flourish */}
            <svg
              className="ss-signature-svg"
              viewBox="0 0 120 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 34C18 16 32 8 34 22C36 34 20 38 18 28C16 18 38 14 52 24C60 30 68 14 78 20C86 25 94 22 108 16"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="reel-gallery-link-wrap">
              <a href="/gallery" className="ss-link" onClick={handleViewGallery}>
                <span>View Full Portfolio &amp; Transformations</span>
                <ArrowRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="ss-anniversary-col">
          <div className="ss-anniversary-card">
            <div className="ss-anniversary-media">
              <img
                src="/images/salon/anniversary-client-landscape.jpg"
                alt="Client hairstyle and glossy hair finish at Ajanta's Salon"
                className="ss-anniversary-img"
                width="934"
                height="448"
                loading="eager"
                decoding="sync"
              />
            </div>
            <div className="ss-anniversary-meta">
              <span className="anniversary-card-name">AJANTA&rsquo;S SALON</span>
              <span className="anniversary-card-role">{experienceYears} YEARS IN NASHIK</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
