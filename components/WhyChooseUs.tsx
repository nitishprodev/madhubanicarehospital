const reasons = [
  {
    icon: '💰',
    title: 'Low Consultation Fees',
    desc: 'Quality care at prices that don\'t burden your family. We keep consultation affordable for everyone.',
  },
  {
    icon: '🛏️',
    title: 'Affordable Bed Charges',
    desc: 'Low daily bed charges so your stay is about recovery, not financial worry.',
  },
  {
    icon: '👩‍⚕️',
    title: 'Expert Gynaecology Department',
    desc: 'Our most trusted specialty — caring for mothers, daughters, and families across Madhubani district.',
  },
  {
    icon: '🕐',
    title: 'Round-the-Clock Availability',
    desc: 'Emergencies don\'t wait for business hours. We\'re here for you every hour, every day of the year.',
  },
  {
    icon: '🩺',
    title: 'Caring, Experienced Doctors',
    desc: 'Our team listens, explains, and genuinely cares — building long-term trust with every family.',
  },
  {
    icon: '🏥',
    title: 'Community-First Hospital',
    desc: 'Madhubani Care Hospital was built to serve this community. Your health is our purpose.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section section-alt" id="why">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Why Families Trust Us</div>
          <h2 className="section-title">
            Healthcare you can afford.<br />Doctors you can trust.
          </h2>
          <p className="section-sub">
            We believe every family in Madhubani deserves quality medical care — without worrying about the cost.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((r) => (
            <div className="why-card" key={r.title}>
              <div className="why-icon">{r.icon}</div>
              <div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
