export default function CtaBanner() {
  return (
    <div className="cta-banner">
      <div className="container">
        <h2>Need a doctor right now? We&apos;re here.</h2>
        <p>Open 24 hours — walk in or call us anytime. No appointment necessary for emergencies.</p>
        <div className="cta-btns">
          <a href="tel:+919525952041" className="btn btn-amber btn-lg">📞 Call: 095259 52041</a>
          <a href="#contact" className="btn btn-outline-white btn-lg">📅 Book Appointment</a>
          <a
            href="https://wa.me/919525952041"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-white btn-lg"
          >
            💬 WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  )
}
