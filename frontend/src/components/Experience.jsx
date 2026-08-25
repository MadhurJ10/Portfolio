import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FiChevronDown } from 'react-icons/fi'
import eduWireLogo from '../assets/Edu-wire-log.png'
import sheryiansLogo from '../assets/companyLogo.webp'

const experiences = [
  {
    company: 'Edu-Wire',
    role: 'Full Stack Developer Intern',
    period: 'Feb 2026 – Apr 2026',
    location: 'Bhopal, Madhya Pradesh, India',
    logo: eduWireLogo,
    description:
      'Architected a multi-tenant Real Estate ERP from scratch with org-level tenancy, data isolation, and 25+ modules. Designed a dynamic module-wise RBAC system, built RESTful APIs with Node.js & Express, integrated Redis caching, and deployed via Docker + CI/CD on AWS EC2.',
  },
  {
    company: 'Sheryians Pvt. Ltd.',
    role: 'Full Stack Developer Intern',
    period: 'Sept 2025 – Dec 2025',
    location: 'Bhopal, Madhya Pradesh, India',
    logo: sheryiansLogo,
    description:
      'Engineered scalable backend services with Node.js, Express, and MongoDB — refactored JWT authentication and middleware, securing 20+ endpoints. Built AI-driven workflows with LangChain to automate test generation, cutting manual content creation time by 50%. Designed an async Redis event queue to decouple email notifications from the main thread and eliminate blocking under high traffic.',
  },
]

const ExpItem = ({ exp }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="exp-item" onClick={() => setOpen(o => !o)}>
      <div className="exp-header">
        <div className="exp-left">
          <div className="exp-logo">
            <img src={exp.logo} alt={exp.company} />
          </div>
          <div>
            <p className="exp-company">{exp.company}</p>
            <p className="exp-role">{exp.role}</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <div className="exp-right">
            <p className="exp-period">{exp.period}</p>
            <p className="exp-location">{exp.location}</p>
          </div>
          <motion.div
            className="exp-chevron"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.22 }}
          >
            <FiChevronDown size={17} />
          </motion.div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p className="exp-desc">{exp.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const Experience = () => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
  >
    <div className="card-body">
      <h2 className="card-title">Experience</h2>
      <div className="exp-list">
        {experiences.map(exp => <ExpItem key={exp.company} exp={exp} />)}
      </div>
    </div>
  </motion.div>
)

export default Experience
