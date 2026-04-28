import React from 'react'

const skills = [
  'React', 'HTML/CSS', 'JavaScript', 'Figma',
  'Tailwind', 'Node.js', 'Git', 'Vite',
]

const stats = [
  { number: '12+', label: 'Projects Built' },
  { number: '3',   label: 'Years Coding' },
  { number: '5',   label: 'Happy Clients' },
  { number: '∞',   label: 'Cups of Coffee' },
]

export default function About() {
  return (
    <section id="about">
      <div className="section-label">About Me</div>
      <h2 className="section-heading">
        Turning ideas into<br />interactive realities
      </h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a front-end developer with a passion for building user interfaces
            that are both functional and visually compelling. I believe great
            design is invisible — it just works.
          </p>
          <p>
            When I'm not coding, I'm exploring new design systems, contributing
            to open source, and drinking too much coffee.
          </p>
          <div className="skills-list">
            {skills.map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        <div className="about-stats">
          {stats.map(({ number, label }) => (
            <div key={label} className="stat-box">
              <div className="stat-number">{number}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
