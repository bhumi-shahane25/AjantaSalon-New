import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './FeaturedServices.css'

export default function FeaturedServices() {
  const { services } = salonData
  const { navigate } = useNavigation()
  const [activeTab, setActiveTab] = useState('salon')

  // Tab 1: Hair, Skin & Grooming services; Tab 2: Bridal, Nails & Signature offerings
  const salonTabItems = [
    ...services.slice(0, 3).map((s) => ({
      title: s.title,
      tag: s.tag,
      path: '/services',
      serviceTitle: s.title,
    })),
    {
      title: services[5]?.title || 'Manicure, Pedicure & Spa',
      tag: services[5]?.tag || 'Wellness',
      path: '/services',
      serviceTitle: services[5]?.title,
    },
    {
      title: "Men's Precision Haircuts & Beard Grooming",
      tag: 'He',
      path: '/services',
      serviceTitle: 'Haircuts & Styling',
    },
    {
      title: 'Keratin Smoothing, Balayage & Hair Spa',
      tag: 'Hair Chemistry',
      path: '/services',
      serviceTitle: 'Hair Treatments & Colour',
    },
  ]

  const bridalTabItems = [
    {
      title: services[3]?.title || 'Makeup & Bridal Artistry',
      tag: services[3]?.tag || 'Celebrations',
      path: '/services',
      serviceTitle: services[3]?.title,
    },
    {
      title: services[4]?.title || 'Nails & Extensions',
      tag: services[4]?.tag || 'Nail Lounge',
      path: '/services',
      serviceTitle: services[4]?.title,
    },
    {
      title: salonData.signature.title,
      tag: 'Signature',
      path: '/services',
      serviceTitle: 'Bridal & Engagement Makeup',
    },
  ]

  const displayedItems = activeTab === 'salon' ? salonTabItems : bridalTabItems

  const handleRowClick = (e, item) => {
    e.preventDefault()
    navigate(item.path, { service: item.serviceTitle })
  }

  return (
    <>
      <section id="osetrenia" className="ss-treatments-home" aria-label="Salon Services">
        <div className="ss-inner">
          <div className="treatments-head text-center reveal">
            <h2 className="treatments-h2">Salon Services</h2>
            <p className="treatments-sub">
              Attentive hair, beauty, and grooming rituals tailored for both women and men.
            </p>
          </div>

          {/* Salón Soňa 2-Tab Box (50% | 50%) */}
          <div className="ss-tab-menu-box reveal reveal-delay-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'salon'}
              className={`ss-tab-trigger ${activeTab === 'salon' ? 'active' : ''}`}
              onClick={() => setActiveTab('salon')}
            >
              Hair, Skin &amp; Spa
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bridal'}
              className={`ss-tab-trigger ${activeTab === 'bridal' ? 'active' : ''}`}
              onClick={() => setActiveTab('bridal')}
            >
              Bridal &amp; Nails
            </button>
          </div>

          {/* 2-Column Hairline Link Grid (Reference a.link.treatment.arrow) */}
          <div className="ss-treatments-columns reveal reveal-delay-2">
            {displayedItems.map((item, idx) => (
              <a
                key={idx}
                href={item.path}
                className="ss-treatment-link"
                onClick={(e) => handleRowClick(e, item)}
              >
                <span className="ss-treatment-link-text">{item.title}</span>
                <span className="ss-treatment-link-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </a>
            ))}
          </div>

          <div className="treatments-footer-cta text-center reveal reveal-delay-3">
            <a
              href="/services"
              className="ss-link wine"
              onClick={(e) => {
                e.preventDefault()
                navigate('/services')
              }}
            >
              <span>Explore Complete Services Menu</span>
              <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Reference 150px Parallax Visual Divider Band */}
      <div
        className="ss-parallax-divider"
        role="img"
        aria-label="Ajanta's Salon spa manicure & relaxation therapy"
      />
    </>
  )
}
