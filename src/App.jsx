import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : '')
  }, [dark])

  return (
    <>
      <Navbar dark={dark} toggleTheme={() => setDark(prev => !prev)} />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer>
        <p>Built with React & Vite · Deployed on Vercel · © 2025 Alex Mercer</p>
      </footer>
    </>
  )
}
