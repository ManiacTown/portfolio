import React from 'react'

export default function Navbar({ dark, toggleTheme }) {
  return (
    <nav>
      <a href="#hero" className="nav-logo">AM.</a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <button className="theme-btn" onClick={toggleTheme}>
          <span>{dark ? '🌙' : '☀️'}</span>
          <span>{dark ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </nav>
  )
}
