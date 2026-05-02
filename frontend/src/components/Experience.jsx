import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import eduWireLogo from '../assets/Edu-wire-log.png'
import sheryiansLogo from '../assets/companyLogo.webp'
import { FiChevronDown } from 'react-icons/fi'

const experiences = [
  {
    company: 'Edu-Wire',
    role: 'Full Stack Developer Intern',
    period: 'Feb 2026 – Apr 2026',
    location: 'Remote',
    logo: eduWireLogo,
    description: 'Built and maintained full-stack features for an EdTech platform using React, Node.js, and MongoDB. Worked on student dashboards, content management systems, and API integrations.',
  },
  {
    company: 'Sheryians Pvt. Ltd.',
    role: 'Full Stack Developer Intern',
    period: 'Sept 2025 – Dec 2025',
    location: 'Bhopal, Madhya Pradesh, India',
    logo: sheryiansLogo,
    description: 'Developed and deployed production-ready web applications. Collaborated with the team on building scalable REST APIs and improving existing codebases.',
  },
]

const ExperienceItem = ({ exp, delay }) => {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      style={{
        border: '1.5px solid var(--border)',
        borderRadius: '12px',
        padding: '1rem 1.25rem',
        background: '#fafafa',
        cursor: 'pointer',
        transition: 'border-color 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#9ca3af'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      onClick={() => setOpen(!open)}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        {/* Left: logo + info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1.5px solid var(--border)',
            flexShrink: 0,
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img src={exp.logo} alt={exp.company} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '4px' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                {exp.company}
              </h3>
            </div>
            <p style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
              {exp.role}
            </p>
          </div>
        </div>

        {/* Right: date + chevron */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exp.period}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{exp.location}</p>
          </div>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            style={{ color: 'var(--text-muted)' }}
          >
            <FiChevronDown size={18} />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              marginTop: '0.85rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border)',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.7',
            }}>
              {exp.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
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
        Experience
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {experiences.map((exp, i) => (
          <ExperienceItem key={exp.company} exp={exp} delay={0.05 * i} />
        ))}
      </div>
    </motion.div>
  )
}

export default Experience
