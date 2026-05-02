import React, { useState } from 'react'
import { motion } from 'motion/react'
import {
  FaHtml5, FaBootstrap, FaJs, FaReact, FaNodeJs,
  FaDocker, FaGitAlt, FaGithub, FaJava
} from 'react-icons/fa'
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri'
import { TbBrandFramerMotion } from 'react-icons/tb'
import {
  SiPostman, SiRedux, SiExpress, SiSocketdotio,
  SiMongodb, SiPostgresql, SiPrisma, SiVite
} from 'react-icons/si'
import { PiFileCssFill } from 'react-icons/pi'
import { FaProjectDiagram } from 'react-icons/fa'

const skills = [
  { name: 'HTML', icon: FaHtml5, color: '#ea580c' },
  { name: 'CSS', icon: PiFileCssFill, color: '#3b82f6' },
  { name: 'JavaScript', icon: FaJs, color: '#eab308' },
  { name: 'React', icon: FaReact, color: '#22d3ee' },
  { name: 'Next.js', icon: RiNextjsFill, color: '#0f0f0f' },
  { name: 'Tailwind CSS', icon: RiTailwindCssFill, color: '#0891b2' },
  { name: 'Framer Motion', icon: TbBrandFramerMotion, color: '#7c3aed' },
  { name: 'Redux', icon: SiRedux, color: '#7e22ce' },
  { name: 'Node.js', icon: FaNodeJs, color: '#16a34a' },
  { name: 'Express.js', icon: SiExpress, color: '#6b7280' },
  { name: 'Prisma', icon: SiPrisma, color: '#60a5fa' },
  { name: 'REST API', icon: FaProjectDiagram, color: '#16a34a' },
  { name: 'WebSockets', icon: SiSocketdotio, color: '#374151' },
  { name: 'MongoDB', icon: SiMongodb, color: '#16a34a' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#0369a1' },
  { name: 'Postman', icon: SiPostman, color: '#ea580c' },
  { name: 'Docker', icon: FaDocker, color: '#2563eb' },
  { name: 'Git', icon: FaGitAlt, color: '#dc2626' },
  { name: 'GitHub', icon: FaGithub, color: '#0f0f0f' },
  { name: 'Java', icon: FaJava, color: '#ea580c' },
  { name: 'Bootstrap', icon: FaBootstrap, color: '#7c3aed' },
  { name: 'Vite', icon: SiVite, color: '#a855f7' },
]

const SkillPill = ({ skill }) => {
  const [hovered, setHovered] = useState(false)
  const Icon = skill.icon

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.35rem 0.8rem',
        border: `1.5px dashed ${hovered ? '#9ca3af' : '#d1d5db'}`,
        borderRadius: '100px',
        fontSize: '0.8rem',
        fontWeight: '500',
        color: 'var(--text-primary)',
        background: hovered ? '#f3f4f6' : '#fff',
        cursor: 'default',
        transition: 'all 0.2s ease',
        userSelect: 'none',
      }}
    >
      <Icon size={15} color={hovered ? skill.color : '#6b7280'} style={{ transition: 'color 0.2s' }} />
      {skill.name}
    </div>
  )
}

const TechStack = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 }}
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '1.75rem',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)' }}>
          My Skills &amp; Technologies
        </h2>
        <p style={{
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          fontStyle: 'italic',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
        }}>
          <span>←</span> hover me!
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {skills.map((skill) => (
          <SkillPill key={skill.name} skill={skill} />
        ))}
      </div>
    </motion.div>
  )
}

export default TechStack
