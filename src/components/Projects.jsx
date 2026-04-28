import React from 'react'

const projects = [
  {
    num: '01',
    title: 'TaskFlow — Project Manager',
    desc: 'A full-featured Kanban-style project management app with drag-and-drop boards, real-time collaboration, and customizable workflows. Built with React and a Node.js backend.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    emoji: '📋',
    featured: true,
    github: '#',
    live: '#',
  },
  {
    num: '02',
    title: 'WeatherNow',
    desc: 'A minimal weather dashboard using the OpenWeather API with location search, 7-day forecasts, and animated weather icons.',
    tags: ['React', 'API', 'CSS'],
    featured: false,
    github: '#',
    live: '#',
  },
  {
    num: '03',
    title: 'Budget Buddy',
    desc: 'A personal finance tracker with expense categorization, monthly charts, and spending insights — all stored locally.',
    tags: ['JavaScript', 'Chart.js', 'LocalStorage'],
    featured: false,
    github: '#',
    live: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">Projects</div>
      <h2 className="section-heading">Selected work</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            key={project.num}
            className={`project-card ${project.featured ? 'featured' : ''}`}
          >
            <div>
              <div className="project-num">{project.num}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.github} className="project-link">GitHub →</a>
                <a href={project.live} className="project-link">Live Site →</a>
              </div>
            </div>
            {project.featured && (
              <div className="project-visual">{project.emoji}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
