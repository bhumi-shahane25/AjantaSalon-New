import { ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react'
import { salonData } from '../data/salonData'
import './HairColourShowcase.css'

export default function HairColourShowcase() {
  const { whatsappNumber } = salonData.contact

  const productStandards = [
    {
      category: 'HAIR SCIENCE',
      title: 'L’Oréal Professionnel & Matrix',
      tagline: 'Precision hair colouring, bonding agents & nourishing spas',
      description: 'Formulations engineered to maintain keratin integrity, lock in multidimensional hues, and deliver soft, reflective shine without harsh dryness.',
      points: ['No harsh ammonia burn', 'High pigment retention', 'Deep conditioning bonding'],
    },
    {
      category: 'SKIN & DERMAL CARE',
      title: 'Lotus Professional & O3+',
      tagline: 'Botanical extracts, brightening cleansers & gentle facials',
      description: 'Dermatologically evaluated clean facial rituals tailored for Indian skin tones, addressing pigmentation, seasonal tanning, and barrier replenishment.',
      points: ['Botanical soothing actives', 'Deep cellular hydration', 'Hygienic single-dose kits'],
    },
    {
      category: 'KERATIN & SMOOTHING',
      title: 'Professional Keratin Infusions',
      tagline: 'Thermal silk press, rebonding & moisture glaze',
      description: 'Calibrated heat protection and keratin restoration creating manageable, frizz-resistant hair that stays smooth through Nashik’s climate.',
      points: ['Humidity defense', 'Mirror-like sleekness', 'Gentle cuticle sealing'],
    },
  ]

  return (
    <section className="ss-cosmetics-section" aria-label="Professional Salon Formulations & Standards">
      <div className="container">
        {/* Section Header */}
        <div className="ss-cosmetics-header text-center reveal">
          <span className="section-eyebrow">PROFESSIONAL PRODUCTS</span>
          <h2 className="ss-cosmetics-title">
            Formulations We Trust
          </h2>
          <p className="ss-cosmetics-subtitle">
            We work exclusively with certified salon-grade formulations sourced from authorized distributors. Reliable color results, healthy hair texture, and clean skin care.
          </p>
        </div>

        {/* 3-Column Product Standards Layout */}
        <div className="ss-partners-grid reveal reveal-delay-1">
          {productStandards.map((item, idx) => (
            <div key={idx} className="ss-partner-card">
              <div className="partner-card-header">
                <span className="partner-category">{item.category}</span>
                <h3 className="partner-brand">{item.title}</h3>
                <p className="partner-tagline">{item.tagline}</p>
              </div>

              <p className="partner-desc">{item.description}</p>

              <div className="partner-points">
                {item.points.map((pt, pIdx) => (
                  <div key={pIdx} className="point-row">
                    <span className="point-dash" aria-hidden="true">—</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Gift Voucher / Occasion Section */}
        <div className="ss-voucher-card reveal reveal-delay-2">
          <div className="voucher-content">
            <span className="voucher-eyebrow">GIFT VOUCHERS</span>
            <h3 className="voucher-title">Salon & Grooming Gift Cards</h3>
            <p className="voucher-text">
              Looking to treat someone special? We arrange custom gift vouchers in any value, redeemable for haircuts, restorative spas, facials, or pre-bridal care.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Ajanta's Salon, I would like to inquire about gifting a salon grooming package or voucher."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              Inquire About Gift Vouchers
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
