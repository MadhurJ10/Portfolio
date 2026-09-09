import React from 'react'
import { motion } from 'motion/react'
import pfp from '../assets/pfp.jpg'
import banner from '../assets/banner.png'
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6'
import { FaRegFilePdf } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub,     label: 'GitHub',   href: 'https://github.com/MadhurJ10' },
  { icon: FaLinkedinIn, label: 'LinkedIn',  href: 'https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/' },
  { icon: FaXTwitter,   label: 'Twitter',   href: 'https://x.com/0xmadhur' },
  { icon: FaEnvelope,   label: 'Email',     href: 'mailto:madhurbhawsar7@gmail.com' },
]

const Hero = () => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
  >
    {/* Banner */}
    <div className="hero-banner">
      <img src={banner} alt="Hero banner" />
    </div>

    <div className="hero-body">
      {/* Avatar */}
      <div className="hero-avatar">
        <img src={pfp} alt="Madhur Bhawsar avatar" />
      </div>

      {/* Name + verified */}
      <div className="hero-name-row">
        <h1 className="hero-name">Madhur Bhawsar</h1>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-label="Verified">
          <circle cx="12" cy="12" r="12" fill="#3b82f6" />
          <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <p className="hero-tagline">Engineer&nbsp;•&nbsp;Developer&nbsp;•&nbsp;Builder</p>

      <p className="hero-bio">
        Hey, I'm <strong>Madhur Bhawsar</strong>. A full-stack developer in my 4th year
        of B.Tech&nbsp;CSE&nbsp;(IoT), building modern web apps with React, Node.js,
        Express, MongoDB, and PostgreSQL — focused on{' '}
        <span style={{ fontWeight: 600 }}>shipping real results</span>.
      </p>

      {/* CTA Buttons */}
      <div className="hero-ctas">
        <a href="https://drive.google.com/file/d/1B4Yy59n0X3z0W6GT4Om832PncgaToYoq/view?usp=sharing"
           target="_blank" rel="noopener noreferrer">
          <button className="btn-primary">
            <FaRegFilePdf size={13} /> Resume / CV
          </button>
        </a>
        <a href="#projects">
          <button className="btn-outline">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            All Projects
          </button>
        </a>
      </div>

      {/* Social links */}
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Me on&nbsp;<strong style={{ color: 'var(--text-primary)' }}>Internet!</strong>
      </p>
      <div className="social-pills">
        {socialLinks.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <span className="social-pill">
              <Icon size={13} /> {label}
            </span>
          </a>
        ))}
      </div>
    </div>
  </motion.div>
)

export default Hero
