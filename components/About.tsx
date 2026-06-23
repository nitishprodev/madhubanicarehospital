const stats = [
  { icon: '🏥', val: 'Public Health', desc: 'Government-recognized facility' },
  { icon: '⭐', val: '4.7 / 5 Stars', desc: '21 verified Google reviews' },
  { icon: '🕐', val: '24 Hours Open', desc: '365 days, no holidays' },
  { icon: '💚', val: 'Affordable Care', desc: 'Low fees for every family' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-stat-list">
              {stats.map((s) => (
                <div className="about-stat-item" key={s.val}>
                  <div className="about-stat-icon">{s.icon}</div>
                  <div>
                    <div className="about-stat-val">{s.val}</div>
                    <div className="about-stat-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-text">
            <div className="section-label">About Us</div>
            <h2 className="section-title">Serving Madhubani with heart, since day one</h2>
            <p>
              Madhubani Care Hospital is a <strong>Public Health Department facility</strong> committed
              to delivering <strong>accessible, affordable, and quality healthcare</strong> to every
              family in Madhubani and surrounding areas of Bihar.
            </p>
            <p>
              We understand that healthcare costs are a real concern for families in Tier-2 and Tier-3
              towns. That&apos;s why we keep our{' '}
              <strong>consultation fees low, bed charges affordable</strong>, and our doors open{' '}
              <strong>24 hours a day, 7 days a week</strong> — so no emergency ever goes unattended.
            </p>
            <p>
              Our <strong>Gynaecology &amp; Maternity department</strong> is our flagship specialty —
              providing expert, compassionate care to women and new mothers across the district. Our
              experienced team of doctors and nursing staff treat every patient as family.
            </p>
            <div className="about-pills">
              <span className="about-pill">📍 Laheriya Ganj, Madhubani</span>
              <span className="about-pill">🏛️ Public Health Dept.</span>
              <span className="about-pill">🩺 Multi-Specialty</span>
              <span className="about-pill">💰 Affordable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
