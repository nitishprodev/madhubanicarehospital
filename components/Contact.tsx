export default function Contact() {
  return (
    <section className="section section-teal" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label white">Find Us</div>
          <h2 className="section-title white">Location &amp; Contact</h2>
          <p className="section-sub white">
            We&apos;re easy to find — near the Indian Petrol Pump on Rajnagar Road, Laheriya Ganj.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <div>
                  <div className="contact-item-label">Address</div>
                  <div className="contact-item-val">
                    003, Rajnagar Rd, near Indian Petrol Pump,<br />
                    Laheriya Ganj, Madhubani, Bihar 847222
                  </div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📞</div>
                <div>
                  <div className="contact-item-label">Phone</div>
                  <div className="contact-item-val">
                    <a href="tel:+919525952041">095259 52041</a>
                  </div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">🕐</div>
                <div>
                  <div className="contact-item-label">Hours</div>
                  <div className="contact-item-val">Open 24 Hours · 7 Days a Week · 365 Days</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">💬</div>
                <div>
                  <div className="contact-item-label">WhatsApp</div>
                  <div className="contact-item-val">
                    <a href="https://wa.me/919525952041" target="_blank" rel="noopener noreferrer">
                      +91 95259 52041
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-ctas">
              <a
                href="https://maps.google.com/?q=003+Rajnagar+Rd+Laheriya+Ganj+Madhubani+Bihar+847222"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-amber btn-lg"
              >
                🗺️ Get Directions
              </a>
              <a href="tel:+919525952041" className="btn btn-outline-white btn-lg">📞 Call Now</a>
            </div>
          </div>

          <div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.888017538163!2d86.07251!3d26.36279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed1e5c3b6e1b3f%3A0x8f3e4e4b7a3e2f1d!2sLaheriya+Ganj%2C+Madhubani%2C+Bihar+847222!5e0!3m2!1sen!2sin!4v1699000000000"
                width="600"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Madhubani Care Hospital Location"
              />
            </div>
            <div style={{
              marginTop: '12px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '8px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <div className="pulse" style={{ background: '#10b981' }}></div>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', fontWeight: 600 }}>
                Open Right Now — Walk-ins welcome anytime
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
