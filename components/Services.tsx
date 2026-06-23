const services = [
  {
    icon: '👩‍⚕️',
    title: 'Gynaecology & Maternity',
    desc: 'Expert women\'s health care — pregnancy, delivery, and post-natal support from our most trusted department.',
    featured: true,
    badge: 'Specialty',
  },
  {
    icon: '🩺',
    title: 'General Medicine',
    desc: 'Experienced physicians for fever, infections, chronic conditions, and all general health concerns.',
  },
  {
    icon: '🚨',
    title: 'Emergency & Trauma Care',
    desc: '24-hour emergency response. Our team is ready for accidents, acute illness, and critical situations.',
  },
  {
    icon: '🔬',
    title: 'Diagnostics & Pathology',
    desc: 'In-house lab and diagnostic services for accurate, fast results to support your treatment.',
  },
  {
    icon: '👶',
    title: 'Paediatrics',
    desc: 'Gentle, expert care for your children — from newborns to teens, by doctors who understand kids.',
  },
  {
    icon: '💉',
    title: 'Surgical Services',
    desc: 'Planned and emergency surgical procedures carried out with care and precision by our surgical team.',
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Departments &amp; Services</div>
          <h2 className="section-title">
            All the care your family needs,<br />under one roof
          </h2>
          <p className="section-sub">
            From routine check-ups to specialized treatment — we&apos;ve got you covered.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div className={`service-card${s.featured ? ' featured' : ''}`} key={s.title}>
              {s.badge && <div className="service-badge">{s.badge}</div>}
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="more-services">
          <a href="#contact">More Services — Contact Us to Know More →</a>
        </div>
      </div>
    </section>
  )
}
