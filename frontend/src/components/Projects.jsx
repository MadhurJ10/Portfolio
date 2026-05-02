import React from 'react'
import { motion } from 'motion/react'
import { FaReact, FaNodeJs, FaGithub } from 'react-icons/fa'
import { SiPostgresql, SiMongodb, SiVite, SiExpress, SiPrisma } from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'
import { FaJs } from 'react-icons/fa'
import { FaExternalLinkAlt } from 'react-icons/fa'
import { FaProjectDiagram } from 'react-icons/fa'

import floatchat from '../assets/floatchat.png'
import mind2 from '../assets/mind2.png'
import privacy from '../assets/privacy.png'
import resumecheck from '../assets/resumecheck.png'

const projects = [
  {
    title: 'Float Chat',
    description:
      'An AI-powered tool that lets users query and visualize oceanographic (ARGO NetCDF) and agricultural datasets using natural language, GenAI, and interactive dashboards.',
    image: floatchat,
    liveLink: 'https://privacy-guard-rho.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Privacy-Guard',
    techIcons: [
      { icon: FaReact,       color: '#22d3ee' },
      { icon: FaNodeJs,      color: '#16a34a' },
      { icon: SiPostgresql,  color: '#0369a1' },
      { icon: SiExpress,     color: '#6b7280'  },
    ],
  },
  {
    title: 'MindWeave',
    description:
      'An AI-powered concept-mapping platform for brainstorming and visualizing ideas in real time. Built with Prisma, PostgreSQL, and Gemini AI with Excalidraw-style layouts.',
    image: mind2,
    liveLink: 'https://mindweave-theta.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Mind-Weave',
    techIcons: [
      { icon: FaReact,      color: '#22d3ee' },
      { icon: SiPrisma,     color: '#60a5fa' },
      { icon: SiPostgresql, color: '#0369a1' },
      { icon: FaNodeJs,     color: '#16a34a' },
    ],
  },
  {
    title: 'Privacy Guard',
    description:
      'A full-stack security tool for generating strong passwords, checking breaches, managing permissions, and more — featuring a password vault and modern dashboard.',
    image: privacy,
    liveLink: 'https://privacy-guard-rho.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/Privacy-Guard',
    techIcons: [
      { icon: FaReact,          color: '#22d3ee' },
      { icon: SiMongodb,        color: '#16a34a' },
      { icon: RiTailwindCssFill,color: '#0891b2' },
      { icon: FaJs,             color: '#eab308' },
    ],
  },
  {
    title: 'Resume Checker',
    description:
      'A web tool that analyzes resumes for ATS compatibility, skill matching, and formatting issues — providing instant actionable feedback for job seekers.',
    image: resumecheck,
    liveLink: 'https://resume-checker-rouge.vercel.app/',
    githubLink: 'https://github.com/MadhurJ10/ResumeChecker',
    techIcons: [
      { icon: FaReact,          color: '#22d3ee' },
      { icon: SiVite,           color: '#a855f7' },
      { icon: RiTailwindCssFill,color: '#0891b2' },
      { icon: FaJs,             color: '#eab308' },
    ],
  },
]

const ProjCard = ({ proj, index }) => (
  <motion.div
    className="proj-card"
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: 0.06 * index }}
  >
    <div className="proj-thumb">
      <img src={proj.image} alt={proj.title} />
    </div>
    <div className="proj-body">
      <div className="proj-title-row">
        <span className="proj-title">{proj.title}</span>
        <div className="proj-links">
          {proj.liveLink && (
            <a href={proj.liveLink} target="_blank" rel="noopener noreferrer">
              <span className="proj-link-pill">
                <FaExternalLinkAlt size={9} /> Live
              </span>
            </a>
          )}
          {proj.githubLink && (
            <a href={proj.githubLink} target="_blank" rel="noopener noreferrer">
              <span className="proj-link-pill">
                <FaGithub size={11} /> Code
              </span>
            </a>
          )}
        </div>
      </div>
      <p className="proj-desc">{proj.description}</p>
      <div className="proj-icons">
        {proj.techIcons.map(({ icon: Icon, color }, i) => (
          <Icon key={i} size={21} color={color} />
        ))}
      </div>
    </div>
  </motion.div>
)

const Projects = () => (
  <motion.div
    id="projects"
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.22 }}
  >
    <div className="card-body">
      <h2 className="card-title">Things I've built</h2>
      <div className="projects-grid">
        {projects.map((proj, i) => (
          <ProjCard key={proj.title} proj={proj} index={i} />
        ))}
      </div>
    </div>
  </motion.div>
)

export default Projects
