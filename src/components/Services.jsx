import { useState } from 'react'
import { ArrowRight, MessageCircle, Check, Phone } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './Services.css'

export default function Services() {
  const { services } = salonData
  const { whatsappNumber, primaryPhoneDisplay } = salonData.contact
  const { navigate } = useNavigation()

  // Tabs inspired by ss.art4web.co (Hair Treatments & Salon, Skin Care & Wellness, Nails & Bridal)
  const [activeTab, setActiveTab] = useState('all')

  const tabFilters = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair & Colour' },
    { id: 'skin', label: 'Skin & Grooming' },
    { id: 'bridal', label: 'Bridal & Makeup' },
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
      <div className="container">
        {/* Section Header */}
        <div className="ss-treatments-header text-center reveal">
          <span className="section-eyebrow">WHAT WE OFFER</span>
          <h2 className="ss-treatments-title">
            Salon Services
          </h2>
          <p className="ss-treatments-subtitle">
            Attentive hair, beauty and skin care for women and men. Consultations are always personalized to your hair texture and skin tone.
          </p>

          {/* Minimalist Tab Navigation (Exact style of ss.art4web.co .tab-js-menu) */}
          <div className="ss-tab-menu" role="tablist">
            {tabFilters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`ss-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Treatments List (Inspired by ss.art4web.co treatment rows with hover preview and details) */}
        <div className="ss-treatments-list reveal reveal-delay-1">
          {filteredServices.map((service, idx) => (
            <article key={service.id} className="ss-treatment-row">
              <div className="treatment-main-info">
                <span className="treatment-number">0{idx + 1}</span>
                <div className="treatment-title-block">
                  <span className="treatment-tag">{service.tag}</span>
                  <h3 className="treatment-name">{service.title}</h3>
                  <p className="treatment-desc">{service.summary}</p>
                </div>
              </div>

              {/* Service Feature Tags */}
              <div className="treatment-items-wrap">
                <ul className="treatment-item-tags">
                  {service.items.slice(0, 4).map((item, i) => (
                    <li key={i}>
                      <span className="item-bullet" aria-hidden="true">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Genuine Salon Visual Preview Thumbnail */}
              <div className="treatment-thumb-box">
                <ImageWithFallback
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  className="treatment-thumb-img"
                  priority={idx < 4}
                />
              </div>

              {/* Direct Booking Actions */}
              <div className="treatment-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleBookService(service)}
                  aria-label={`Book ${service.title}`}
                >
                  Book Service
                </button>
                <button
                  type="button"
                  className="ss-wa-icon-btn"
                  onClick={() => handleServiceWhatsApp(service.title, service.enquiryMessage)}
                  aria-label={`Inquire about ${service.title} on WhatsApp`}
                >
                  <MessageCircle size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Assistance Strip */}
        <div className="ss-treatments-help">
          <p>
            Unsure which hair colour technique or facial best suits your skin? Speak directly with our stylists.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello Ajanta's Salon, I would like guidance on choosing the right hair or skincare service."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            <span>Ask for a Complimentary Consultation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
