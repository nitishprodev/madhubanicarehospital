export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-pattern"></div>
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">⭐ Rated 4.7/5 · Madhubani&apos;s Trusted Hospital</div>
          <h1>
            Affordable, Trusted Healthcare —<em> Open 24 Hours</em>
          </h1>
          <p>
            Madhubani&apos;s most trusted hospital for you and your family. Quality care with low
            fees, expert doctors, and round-the-clock service — right here in Laheriya Ganj.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-amber btn-lg">📅 Book Appointment</a>
            <a href="tel:+919525952041" className="btn btn-outline-white btn-lg">📞 Call: 095259 52041</a>
          </div>
          <div className="trust-badges">
            <div className="trust-badge"><span className="icon">⭐</span> 4.7/5 Rating</div>
            <div className="trust-badge"><span className="icon">🕐</span> Open 24/7</div>
            <div className="trust-badge"><span className="icon">💚</span> Affordable Fees</div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-open-now">
            <div className="pulse"></div>
            Open Right Now — Doctors Available 24 Hours
          </div>
          <div className="hero-stat-grid">
            <div className="hero-stat">
              <span className="num">4.7⭐</span>
              <span className="label">Patient Rating</span>
            </div>
            <div className="hero-stat">
              <span className="num">24/7</span>
              <span className="label">Always Open</span>
            </div>
            <div className="hero-stat">
              <span className="num">Low</span>
              <span className="label">Consultation Fees</span>
            </div>
            <div className="hero-stat">
              <span className="num">Multi</span>
              <span className="label">Speciality</span>
            </div>
          </div>
          <div className="hero-departments">
            <span className="dept-tag highlight">★ Gynaecology</span>
            <span className="dept-tag">General Medicine</span>
            <span className="dept-tag">Emergency Care</span>
            <span className="dept-tag">Paediatrics</span>
            <span className="dept-tag">Diagnostics</span>
          </div>
        </div>
      </div>
    </section>
  )
}
