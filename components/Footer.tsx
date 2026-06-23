export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-logo-wrap">
            <div className="footer-logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2H16V8H22V16H16V22H8V16H2V8H8Z" />
              </svg>
            </div>
            <div className="footer-logo-text">Madhubani Care Hospital</div>
          </div>
          <p className="footer-about">
            A Public Health Department facility dedicated to providing affordable, quality healthcare
            to every family in Madhubani and surrounding Bihar districts. Open 24 hours — always
            here when you need us.
          </p>
          <div className="footer-contact-mini">
            <a href="tel:+919525952041">📞 095259 52041</a>
            <a href="https://wa.me/919525952041" target="_blank" rel="noopener noreferrer">
              💬 WhatsApp: +91 95259 52041
            </a>
            <a href="https://maps.google.com/?q=Madhubani+Care+Hospital" target="_blank" rel="noopener noreferrer">
              📍 003 Rajnagar Rd, Laheriya Ganj, Madhubani 847222
            </a>
          </div>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Gynaecology &amp; Maternity</a></li>
            <li><a href="#services">General Medicine</a></li>
            <li><a href="#services">Emergency Care</a></li>
            <li><a href="#services">Diagnostics</a></li>
            <li><a href="#services">Paediatrics</a></li>
            <li><a href="#services">Surgery</a></li>
          </ul>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#why">Why Choose Us</a></li>
            <li><a href="#reviews">Patient Reviews</a></li>
            <li><a href="#about">About Hospital</a></li>
            <li><a href="#contact">Contact &amp; Location</a></li>
            <li><a href="tel:+919525952041">Call Now</a></li>
            <li><a href="https://wa.me/919525952041" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 Madhubani Care Hospital. All rights reserved.</span>
        <span>🕐 Open 24/7 · ⭐ Rated 4.7/5 · 📍 Madhubani, Bihar</span>
      </div>
    </footer>
  )
}
