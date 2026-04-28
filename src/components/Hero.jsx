import React from 'react'

export default function Hero() {
  return (
    <div className="hero-section" id="hero">
      <div className="hero-inner">
        <span className="hero-tag">Available for work</span>
        <h1 className="hero-name">
          Alex <em>Mercer</em>
        </h1>
        <p className="hero-tagline">
          Front-end developer & UI designer crafting clean, purposeful digital experiences.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
        <div className="hero-scroll">
          <span className="scroll-line" />
          Scroll to explore
        </div>
      </div>
    </div>
  )
}
