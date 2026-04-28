import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-label centered">Contact</div>
      <h2 className="section-heading">Let's work together</h2>
      <p className="contact-subtitle">
        Have a project in mind or just want to say hello? My inbox is always open.
      </p>
      <a href="mailto:alex@example.com" className="contact-email">
        alex@example.com
      </a>
      <div className="social-links">
        <a href="https://github.com" className="social-link" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com" className="social-link" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://twitter.com" className="social-link" target="_blank" rel="noreferrer">Twitter</a>
      </div>
    </section>
  )
}
