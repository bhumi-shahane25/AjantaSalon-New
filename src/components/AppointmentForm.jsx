import { useState, useEffect } from 'react'
import { Calendar, Send, Phone, AlertCircle, CheckCircle2, Clock, MapPin } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './AppointmentForm.css'

export default function AppointmentForm() {
  const { primaryPhoneDisplay, primaryPhoneTel, secondaryPhoneDisplay, secondaryPhoneTel, whatsappNumber, instagramUrl, instagramHandle } = salonData.contact
  const { serviceCategories, timeSlots, disclaimer } = salonData.appointmentForm
  const { selectedService } = useNavigation()

  // Match selected service titles with the form's category options
  const findMatchingService = (svcTitle) => {
    if (!svcTitle) return serviceCategories[0] || 'Haircut & Styling (He & She)'
    const exact = serviceCategories.find((s) => s.toLowerCase() === svcTitle.toLowerCase())
    if (exact) return exact

    const mapping = {
      'haircuts & styling': 'Haircut & Styling (He & She)',
      'hair treatments & colour': 'Hair Colouring & Highlights',
      'skin & facial care': 'Skin Cleanup & Herbal Facials',
      'makeup & bridal artistry': 'Bridal & Engagement Makeup',
      'nails & extensions': 'Nail Art & Extensions',
      'manicure, pedicure & spa': 'Manicure, Pedicure & Body Spa',
      'bridal styling & special occasions': 'Bridal & Engagement Makeup',
      'bridal styling': 'Bridal & Engagement Makeup',
      'bridal & occasion styling': 'Bridal & Engagement Makeup',
      'academy': 'Beauty Academy Courses Enquiry',
    }
    const mapped = mapping[svcTitle.toLowerCase().trim()]
    if (mapped && serviceCategories.includes(mapped)) return mapped

    const partial = serviceCategories.find((s) =>
      s.toLowerCase().includes(svcTitle.toLowerCase()) ||
      svcTitle.toLowerCase().includes(s.toLowerCase().split(' ')[0])
    )
    if (partial) return partial

    return serviceCategories[0] || svcTitle
  }

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: findMatchingService(selectedService),
    date: '',
    time: timeSlots[0] || 'Morning (10:30 AM - 01:00 PM)',
    message: '',
  })

  // Synchronize form service if selectedService changes dynamically
  useEffect(() => {
    if (selectedService) {
      const matched = findMatchingService(selectedService)
      setFormData((prev) => ({ ...prev, service: matched }))
    }
  }, [selectedService])

  const [submissionState, setSubmissionState] = useState('idle')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const appointmentText =
      `*New Appointment Request — Ajanta's Salon*\n\n` +
      `• *Client Name:* ${formData.name || 'Not specified'}\n` +
      `• *Contact Number:* ${formData.phone || 'Not specified'}\n` +
      `• *Service Requested:* ${formData.service}\n` +
      `• *Preferred Date:* ${formData.date || 'Flexible / Earliest Available'}\n` +
      `• *Preferred Time Slot:* ${formData.time}\n` +
      (formData.message ? `• *Notes / Specific Requests:* ${formData.message}\n` : '') +
      `\n_Sent from Ajanta's Salon for He & She Website_`

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(appointmentText)}`
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    setSubmissionState('prepared')
  }

  return (
    <section id="appointment" className="ss-appointment-section" aria-label="Book an Appointment">
      <div className="container">
        <div className="ss-appointment-grid">
          {/* Main Appointment Form */}
          <div className="ss-form-card reveal">
            <div className="form-card-header">
              <span className="section-eyebrow">RESERVATIONS</span>
              <h2 className="form-card-title">
                Book an Appointment
              </h2>
              <p className="form-card-subtitle">
                Send a quick booking request or speak with our front desk on Sharanpur Road. We confirm slot availability promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="ss-appointment-form">
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="name" className="field-label">
                    Your Full Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ananya Sharma"
                    className="field-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="phone" className="field-label">
                    Contact Number <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="service" className="field-label">
                  Selected Service or Ritual <span className="required">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="field-select"
                >
                  {serviceCategories.map((svc, idx) => (
                    <option key={idx} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="date" className="field-label">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="time" className="field-label">
                    Preferred Time Slot
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="field-select"
                  >
                    {timeSlots.map((slot, idx) => (
                      <option key={idx} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="message" className="field-label">
                  Special Notes or Requirements (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hair length, specific concerns, or occasion details..."
                  className="field-textarea"
                />
              </div>

              <div className="form-disclaimer">
                <AlertCircle size={15} className="disclaimer-icon" aria-hidden="true" />
                <p>{disclaimer}</p>
              </div>

              <button type="submit" className="btn btn-primary btn-lg form-submit-btn">
                <Send size={15} aria-hidden="true" />
                <span>Send Enquiry via WhatsApp</span>
              </button>

              {submissionState === 'prepared' && (
                <div className="form-success-banner" role="status">
                  <CheckCircle2 size={16} />
                  <span>Enquiry created in WhatsApp. We will confirm your slot shortly.</span>
                </div>
              )}
            </form>
          </div>

          {/* Sidebar Info */}
          <aside className="ss-appointment-sidebar reveal reveal-delay-1">
            <div className="sidebar-card telephone-card">
              <span className="card-eyebrow">DIRECT CONTACT</span>
              <h3>Need Immediate Slot Confirmation?</h3>
              <p>
                For same-day visits or urgent inquiries, speak directly with our front desk in Nashik.
              </p>
              <div className="card-actions">
                <a href={`tel:${primaryPhoneTel}`} className="btn btn-primary btn-sm">
                  <Phone size={13} />
                  <span>{primaryPhoneDisplay}</span>
                </a>
                <a href={`tel:${secondaryPhoneTel}`} className="btn btn-secondary btn-sm">
                  <Phone size={13} />
                  <span>{secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="sidebar-card">
              <span className="card-eyebrow">LOCATION</span>
              <h3>Visit the Studio</h3>
              <p>
                Near SBI ATM, Near Shraddha Hospital, Behind Kulkarni Garden, Sharanpur Road, Nashik 422005
              </p>
              <div className="opening-badge">
                <Clock size={14} />
                <span>Tue - Sun: 10:00 AM – 8:30 PM</span>
              </div>
            </div>

            <div className="sidebar-card insta-card">
              <span className="card-eyebrow">INSTAGRAM</span>
              <h3>Follow Our Work</h3>
              <p>
                Discover client transformations, haircutting tutorials, and bridal inspirations on Instagram.
              </p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>Visit {instagramHandle}</span>
                <InstagramIcon size={14} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
