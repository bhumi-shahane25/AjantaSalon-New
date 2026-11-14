import { Clock, Users, ShieldCheck, Award } from 'lucide-react'
import { salonData } from '../data/salonData'
import './TrustStrip.css'

export default function TrustStrip() {
  const { trustHighlights } = salonData

  return (
    <section className="ss-trust-strip" aria-label="Salon Heritage and Standards">
      <div className="container">
        <div className="ss-trust-grid reveal">
          {trustHighlights.map((item, idx) => (
            <div key={idx} className={`ss-trust-card reveal-delay-${idx + 1}`}>
              <span className="trust-idx">0{idx + 1}</span>
              <h3 className="trust-card-title">{item.title}</h3>
              <p className="trust-card-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
