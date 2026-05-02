import React, { useState } from 'react'
import { motion } from 'motion/react'
import {
  FaHtml5, FaBootstrap, FaJs, FaReact, FaNodeJs,
  FaDocker, FaGitAlt, FaGithub, FaJava, FaProjectDiagram,
} from 'react-icons/fa'
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri'
import { TbBrandFramerMotion } from 'react-icons/tb'
import {
  SiPostman, SiRedux, SiExpress, SiSocketdotio,
  SiMongodb, SiPostgresql, SiPrisma, SiVite,
} from 'react-icons/si'
import { PiFileCssFill } from 'react-icons/pi'

const skills = [
  { name: 'HTML',          icon: FaHtml5,           color: '#ea580c' },
  { name: 'CSS',           icon: PiFileCssFill,     color: '#3b82f6' },
  { name: 'JavaScript',    icon: FaJs,              color: '#eab308' },
  { name: 'React',         icon: FaReact,           color: '#22d3ee' },
  { name: 'Next.js',       icon: RiNextjsFill,      color: '#6b7280' },
  { name: 'Tailwind CSS',  icon: RiTailwindCssFill, color: '#0891b2' },
  { name: 'Framer Motion', icon: TbBrandFramerMotion,color: '#7c3aed' },
  { name: 'Redux',         icon: SiRedux,           color: '#7e22ce' },
  { name: 'Node.js',       icon: FaNodeJs,          color: '#16a34a' },
  { name: 'Express.js',    icon: SiExpress,         color: '#6b7280' },
  { name: 'Prisma',        icon: SiPrisma,          color: '#60a5fa' },
  { name: 'REST API',      icon: FaProjectDiagram,  color: '#16a34a' },
  { name: 'WebSockets',    icon: SiSocketdotio,     color: '#374151' },
  { name: 'MongoDB',       icon: SiMongodb,         color: '#16a34a' },
  { name: 'PostgreSQL',    icon: SiPostgresql,      color: '#0369a1' },
  { name: 'Postman',       icon: SiPostman,         color: '#ea580c' },
  { name: 'Docker',        icon: FaDocker,          color: '#2563eb' },
  { name: 'Git',           icon: FaGitAlt,          color: '#dc2626' },
  { name: 'GitHub',        icon: FaGithub,          color: '#6b7280' },
  { name: 'Java',          icon: FaJava,            color: '#ea580c' },
  { name: 'Bootstrap',     icon: FaBootstrap,       color: '#7c3aed' },
  { name: 'Vite',          icon: SiVite,            color: '#a855f7' },
]

const Pill = ({ skill }) => {
  const [hovered, setHovered] = useState(false)
  const Icon = skill.icon
  return (
    <span
      className="skill-pill"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Icon size={14} color={hovered ? skill.color : undefined} style={{ transition: 'color 0.18s' }} />
      {skill.name}
    </span>
  )
}

const TechStack = () => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
  >
    <div className="card-body">
      <div className="skills-header">
        <h2 className="card-title" style={{ marginBottom: 0 }}>My Skills &amp; Technologies</h2>
        <span className="skills-hint">← hover me!</span>
      </div>
      <div className="skills-grid">
        {skills.map(s => <Pill key={s.name} skill={s} />)}
      </div>
    </div>
  </motion.div>
)

export default TechStack
