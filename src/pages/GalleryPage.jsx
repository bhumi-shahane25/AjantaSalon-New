import { salonData } from '../data/salonData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Gallery from '../components/Gallery'

export default function GalleryPage() {
  const { name } = salonData.brand

  useScrollReveal()

  return (
    <div className="gallery-page-root page-transition">
      {/* Subpage Editorial Banner */}
      <section className="subpage-editorial-banner">
        <div className="container">
          <span className="section-eyebrow">PORTFOLIO & SALON INTERIOR</span>
          <h1 className="subpage-title">
            Client Work & Salon Gallery
          </h1>
          <p className="subpage-subtitle">
            Client haircuts, dimensional hair coloring, styling, and salon interior stations on Sharanpur Road, Nashik.
          </p>
        </div>
      </section>

      {/* Main Filterable Gallery with Lightbox (hide duplicate header) */}
      <Gallery hideHeader={true} />
    </div>
  )
}
