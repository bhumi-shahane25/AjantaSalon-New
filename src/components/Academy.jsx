import { GraduationCap, MessageCircle, Check, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import './Academy.css'

export default function Academy() {
  const { title, subtitle, description, courses, enquiryMessage } = salonData.academy
  const { whatsappNumber } = salonData.contact

  const handleAcademyWhatsApp = (courseTitle) => {
    const text = encodeURIComponent(
      courseTitle
        ? `Hello Ajanta's Academy, I am interested in knowing more about the ${courseTitle} training program.`
        : enquiryMessage
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="ss-academy-section" aria-label="Ajanta's Beauty Academy">
      <div className="container">
        {/* Section Header */}
        <div className="ss-academy-header text-center reveal">
          <span className="section-eyebrow">ACADEMY & TRAINING</span>
          <h2 className="ss-academy-title">
            Ajanta's Beauty Academy
          </h2>
          <p className="ss-academy-subtitle">
            Vocational training in haircutting, beauty therapy, and professional bridal makeup artistry. Learn hands-on salon techniques from stylists with over 17 years of experience in Nashik.
          </p>
        </div>

        {/* 3-Column Courses Grid — Editorial curriculum layout */}
        <div className="ss-courses-grid reveal reveal-delay-1">
          {courses.map((course, idx) => (
            <div key={course.id || idx} className="ss-course-card">
              <div className="course-card-top">
                <span className="course-number">0{idx + 1}</span>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-focus">{course.focus}</p>
              </div>

              <div className="course-card-bottom">
                <div className="course-suitable">
                  <span className="suitable-label">SUITABLE FOR</span>
                  <p>{course.suitableFor}</p>
                </div>

                <button
                  type="button"
                  className="editorial-link course-enquire-btn"
                  onClick={() => handleAcademyWhatsApp(course.title)}
                >
                  <span>Enquire Course Details</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
