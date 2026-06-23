'use client'

import { useState } from 'react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#" className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2H16V8H22V16H16V22H8V16H2V8H8Z" />
              </svg>
            </div>
            <div className="logo-text">
              Madhubani Care Hospital
              <span>Laheriya Ganj, Madhubani</span>
            </div>
          </a>

          <nav>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-cta">
            <a href="tel:+919525952041" className="btn btn-outline">📞 Call Now</a>
            <a href="#contact" className="btn btn-amber">Book Appointment</a>
          </div>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`}>
        <a href="#services" onClick={closeMobile}>Services</a>
        <a href="#reviews" onClick={closeMobile}>Reviews</a>
        <a href="#about" onClick={closeMobile}>About</a>
        <a href="#contact" onClick={closeMobile}>Contact</a>
        <div className="mobile-ctas">
          <a href="tel:+919525952041" className="btn btn-teal">📞 Call: 095259 52041</a>
          <a href="#contact" className="btn btn-amber" onClick={closeMobile}>📅 Book Appointment</a>
        </div>
      </div>
    </>
  )
}
