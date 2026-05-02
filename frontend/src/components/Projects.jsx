import React from 'react'
import { motion } from 'motion/react'
import { FaReact, FaNodeJs, FaProjectDiagram, FaGithub } from 'react-icons/fa'
import { SiPostgresql, SiMongodb, SiVite, SiExpress, SiPrisma } from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'
import { FaJs } from 'react-icons/fa'
import { FaExternalLinkAlt } from 'react-icons/fa'
import floatchat from '../assets/floatchat.png'
import mind2 from '../assets/mind2.png'
import privacy from '../assets/privacy.png'
import resumecheck from '../assets/resumecheck.png'

const projects = [
  {
    title: 'Float Chat',
    status: 'Completed',
    description: 'An AI-powered conversational tool that lets users query and visualize oceanographic (ARGO NetCDF) and agricultural datasets using natural language. Built with GenAI, structured databases, and interactive dashboards.',
    image: floatchat,
    liveLink: 'https://privacy-guard-rho.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Privacy-Guard',
    techIcons: [
      { icon: FaReact, color: '#22d3ee' },
      { icon: FaNodeJs, color: '#16a34a' },
      { icon: SiPostgresql, color: '#0369a1' },
      { icon: SiExpress, color: '#6b7280' },
    ],
  },
  {
    title: 'MindWeave',
    status: 'Completed',
    description: 'An AI-powered concept-mapping platform for brainstorming, organizing, and visualizing ideas in real time. Built with Prisma, PostgreSQL, and Gemini AI with Excalidraw-style zoomable layouts.',
    image: mind2,
    liveLink: 'https://mindweave-theta.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Mind-Weave',
    techIcons: [
      { icon: FaReact, color: '#22d3ee' },
      { icon: SiPrisma, color: '#60a5fa' },
      { icon: SiPostgresql, color: '#0369a1' },
      { icon: FaNodeJs, color: '#16a34a' },
    ],
  },
  {
    title: 'Privacy Guard',
    status: 'Completed',
    description: 'A full-stack security tool for generating strong passwords, checking data breaches, managing app permissions, and more. Features a password vault, disposable email, fake-data generator, and a modern dashboard.',
    image: privacy,
    liveLink: 'https://privacy-guard-rho.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Privacy-Guard',
    techIcons: [
      { icon: FaReact, color: '#22d3ee' },
      { icon: SiMongodb, color: '#16a34a' },
      { icon: RiTailwindCssFill, color: '#0891b2' },
      { icon: FaJs, color: '#eab308' },
    ],
  },
  {
    title: 'Resume Checker',
    status: 'Completed',
    description: 'A web tool that analyzes resumes for ATS compatibility, skill matching, and formatting issues. Provides instant, actionable feedback for job seekers using React and modern frontend technologies.',
    image: resumecheck,
    liveLink: 'https://resume-checker-rouge.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/ResumeChecker',
    techIcons: [
      { icon: FaReact, color: '#22d3ee' },
      { icon: SiVite, color: '#a855f7' },
      { icon: RiTailwindCssFill, color: '#0891b2' },
      { icon: FaJs, color: '#eab308' },
    ],
  },
]

const ProjectCard = ({ proj, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 * index }}
      style={{
        background: '#fafafa',
        borderRadius: '14px',
        border: '1.5px solid var(--border)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.2s, border-color 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'
        e.currentTarget.style.borderColor = '#9ca3af'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {/* Screenshot */}
      <div style={{ height: '180px', overflow: 'hidden', background: '#e5e7eb' }}>
        <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Content */}
      <div style={{ padding: '1.1rem 1.25rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {/* Title + links */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
            {proj.title}
          </h3>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {proj.liveLink && (
              <a href={proj.liveLink} target="_blank" rel="noopener noreferrer">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.3rem 0.7rem',
                  border: '1.5px solid var(--border)',
                  borderRadius: '100px',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  background: '#fff',
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#6b7280'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <FaExternalLinkAlt size={10} /> Live
                </div>
              </a>
            )}
            {proj.githubLink && (
              <a href={proj.githubLink} target="_blank" rel="noopener noreferrer">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.3rem 0.7rem',
                  border: '1.5px solid var(--border)',
                  borderRadius: '100px',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  background: '#fff',
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#6b7280'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <FaGithub size={11} /> Code
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
          {proj.description}
        </p>

        {/* Tech icons */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
          {proj.techIcons.map(({ icon: Icon, color }, i) => (
            <Icon key={i} size={22} color={color} title="" />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  return (
    <motion.div
      id="projects"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '1.75rem',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <h2 style={{
        fontSize: '1.15rem',
        fontWeight: '700',
        color: 'var(--text-primary)',
        marginBottom: '1.25rem',
      }}>
        Things I've built
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1rem',
      }}>
        {projects.map((proj, i) => (
          <ProjectCard key={proj.title} proj={proj} index={i} />
        ))}
      </div>
    </motion.div>
  )
}

export default Projects
