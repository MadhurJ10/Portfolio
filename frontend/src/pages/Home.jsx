import React from 'react'
import Hero from '../components/Hero'
import Education from '../components/Education'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import TechStack from '../components/TechStack'
import Contact from '../components/Contact'

const Home = () => {
  return (
    <main style={{ 
      maxWidth: '960px',
      margin: '0 auto',
      padding: '2.5rem 1.5rem 4rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
    }}>
      <Hero />
      <Education />
      <Experience />
      <Projects />
      <TechStack />
      <Contact />
    </main>
  )
}

export default Home
