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
          <span className="section-eyebrow">PORTFOLIO & STUDIO INTERIOR</span>
          <h1 className="subpage-title">
            The Gallery of <span className="italic">Transformations</span>
          </h1>
          <p className="subpage-subtitle">
            Authentic photographs of client haircuts, radiant dimensional balayage, precision styling, and our salon interior on Sharanpur Road.
          </p>
        </div>
      </section>

      {/* Main Filterable Gallery with Lightbox */}
      <Gallery />
    </div>
  )
}
