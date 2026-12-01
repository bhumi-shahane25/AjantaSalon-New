import { useScrollReveal } from '../hooks/useScrollReveal'
import Gallery from '../components/Gallery'

export default function GalleryPage() {
  useScrollReveal()

  return (
    <div className="gallery-page-root page-transition">
      <div className="subpage-mobile-window" aria-hidden="true" />

      {/* Subpage Editorial Banner (#EDC9BD Peach) */}
      <section className="subpage-editorial-banner">
        <div className="ss-inner">
          <span className="section-eyebrow">PORTFOLIO &amp; SALON INTERIOR</span>
          <h1 className="subpage-title">
            Client Work &amp; Salon Gallery
          </h1>
          <p className="subpage-subtitle">
            Client haircuts, dimensional hair colouring, bridal artistry, skin &amp; nail care, and salon interior stations on Sharanpur Road, Nashik.
          </p>
        </div>
      </section>

      {/* Main Filterable Gallery with Lightbox (#6A3332 Burgundy) */}
      <Gallery hideHeader={true} />
    </div>
  )
}
