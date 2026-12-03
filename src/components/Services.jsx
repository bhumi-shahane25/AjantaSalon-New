import { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './Services.css'

export default function Services() {
  const { services } = salonData
  const { whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  const [activeTab, setActiveTab] = useState('all')

  const tabFilters = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair & Colour' },
    { id: 'skin', label: 'Skin & Grooming' },
    { id: 'bridal', label: 'Bridal & Nails' },
  ]

  const getFilteredServices = () => {
    if (activeTab === 'hair') {
      return services.filter((s) => s.id.includes('hair'))
    }
    if (activeTab === 'skin') {
      return services.filter((s) => s.id.includes('skin') || s.id.includes('spa'))
    }
    if (activeTab === 'bridal') {
      return services.filter((s) => s.id.includes('makeup') || s.id.includes('nail'))
    }
    return services
  }

  const filteredServices = getFilteredServices()

  const handleServiceWhatsApp = (serviceTitle, enquiryMsg) => {
    const text = encodeURIComponent(
      enquiryMsg || `Hello Ajanta's Salon, I would like to enquire about ${serviceTitle}.`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleBookService = (service) => {
    navigate('/contact', { scrollTo: 'appointment', service: service.title })
  }

  return (
    <section id="services" className="ss-treatments-section" aria-label="Salon Treatments and Services">
      <div className="ss-inner">
        {/* Filter Tabs (Reference .tab-js-menu rectangular hairline grid) */}
        <div className="ss-treatments-filter-wrap reveal">
          <div className="ss-services-tab-grid" role="tablist">
            {tabFilters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`ss-services-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reference .content-box.treatment alternating editorial blocks */}
        <div className="ss-treatments-detail-list">
          {filteredServices.map((service, idx) => (
            <article key={service.id} className="ss-treatment-block reveal">
              <div className="treatment-block-head">
                <span className="treatment-block-tag">0{idx + 1} &bull; {service.tag}</span>
                <h2 className="treatment-block-title">{service.title}</h2>
                <p className="treatment-block-summary">
                  <span className="editorial-lead">{service.tag}. </span>
                  {service.summary}
                </p>
              </div>

              <div className={`treatment-block-photo ${service.fullPortrait ? 'is-full-portrait' : ''}`}>
                <ImageWithFallback
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  className="treatment-photo-img"
                  objectFit={service.objectFit || 'cover'}
                  objectPosition={service.objectPosition || 'center center'}
                  priority={idx < 2}
                />
              </div>

              {/* Reference .treatment-info ul with 12x2px #6A3332 dash bullets */}
              <ul className="treatment-dash-list">
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {/* Reference bordered action strip (matching .treatment-price bordered box) */}
              <div className="treatment-action-strip">
                <button
                  type="button"
                  className="treatment-action-btn primary"
                  onClick={() => handleBookService(service)}
                >
                  <span>Book {service.title}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="treatment-action-btn"
                  onClick={() => handleServiceWhatsApp(service.title, service.enquiryMessage)}
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Consultation Strip */}
        <div className="ss-treatments-help reveal">
          <p>
            Unsure which hair colour technique or facial best suits your skin? Speak directly with our stylists.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello Ajanta's Salon, I would like guidance on choosing the right hair or skincare service."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ss-link wine"
          >
            <span>Ask for a Complimentary Consultation</span>
            <ArrowRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
