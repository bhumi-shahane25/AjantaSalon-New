import { salonData } from '../data/salonData'
import './HairColourShowcase.css'

export default function HairColourShowcase({ hideVoucherCard = false }) {
  const { whatsappNumber } = salonData.contact

  const productStandards = [
    {
      category: 'HAIR SCIENCE',
      title: "L'Oréal & Matrix",
      tagline: 'Precision hair colouring, bonding & nourishing spas',
      description:
        'Formulations engineered to maintain keratin integrity, lock in multidimensional hues, and deliver soft, reflective shine without harsh dryness.',
      points: ['No harsh ammonia burn', 'High pigment retention', 'Deep conditioning bonding'],
    },
    {
      category: 'SKIN & DERMAL CARE',
      title: 'Lotus & O3+',
      tagline: 'Botanical extracts, brightening cleansers & gentle facials',
      description:
        'Dermatologically evaluated clean facial rituals tailored for Indian skin tones, addressing pigmentation, seasonal tanning, and barrier replenishment.',
      points: ['Botanical soothing actives', 'Deep cellular hydration', 'Hygienic single-dose kits'],
    },
    {
      category: 'KERATIN & SMOOTHING',
      title: 'Keratin Infusions',
      tagline: 'Thermal silk press, rebonding & moisture glaze',
      description:
        'Calibrated heat protection and keratin restoration creating manageable, frizz-resistant hair that stays smooth through Nashik’s climate.',
      points: ['Humidity defense', 'Mirror-like sleekness', 'Gentle cuticle sealing'],
    },
  ]

  return (
    <section id="predaj" className="ss-cosmetics-section" aria-label="Professional Salon Formulations">
      <div className="ss-inner">
        <div className="ss-cosmetics-header text-center reveal">
          <h2 className="ss-cosmetics-title">Formulations</h2>
          <p className="ss-cosmetics-subtitle">
            Certified salon-grade formulations sourced from authorized distributors for reliable colour results and clean skin care.
          </p>
        </div>

        {/* Reference 2-Column Bordered Partner Grid (.partners + #153931 boxes) */}
        <div className="ss-partners-grid reveal reveal-delay-1">
          {productStandards.map((item, idx) => (
            <article key={idx} className="ss-partner-card">
              <div className="partner-logo-box">
                <span className="partner-category">{item.category}</span>
                <h3 className="partner-brand">{item.title}</h3>
              </div>

              <p className="partner-desc">{item.description}</p>

              <ul className="partner-points">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx} className="point-row">
                    <span className="point-dash" aria-hidden="true">&mdash;</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello Ajanta's Salon, I would like to enquire about ${item.title} treatments.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-link"
              >
                <span>Enquire Formulations</span>
              </a>
            </article>
          ))}
        </div>

        {!hideVoucherCard && (
          <div className="ss-voucher-inline reveal reveal-delay-2">
            <span className="voucher-eyebrow">GIFT VOUCHERS</span>
            <h3 className="voucher-title">Salon &amp; Grooming Gift Cards</h3>
            <p className="voucher-text">
              Looking to treat someone special? We arrange custom gift vouchers in any value, redeemable for haircuts, restorative spas, facials, or pre-bridal care.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Ajanta's Salon, I would like to inquire about gifting a salon grooming package or voucher."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-link"
            >
              <span>Inquire About Gift Vouchers</span>
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
