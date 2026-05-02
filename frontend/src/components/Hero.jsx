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

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      {/* ── Banner ── */}
      <div style={{ height: '150px', overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
        <img
          src={banner}
          alt="Banner"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
      </div>

      {/* ── Profile content ── */}
      <div style={{ padding: '0 1.75rem 2rem' }}>

        {/* Avatar pulled up to overlap the banner */}
        <div style={{ marginTop: '-44px', marginBottom: '1rem' }}>
          <div style={{
            width: '84px',
            height: '84px',
            borderRadius: '16px',
            border: '4px solid #ffffff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.14)',
            overflow: 'hidden',
            /* The pfp has a dark navy bg — match it so no halo */
            background: '#1e2a45',
          }}>
            <img
              src={pfp}
              alt="Madhur Bhawsar avatar"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',   /* show the full pixel-art cat */
              }}
            />
          </div>
        </div>

        {/* Name + verified badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            margin: 0,
          }}>
            Madhur Bhawsar
          </h1>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-label="Verified">
            <circle cx="12" cy="12" r="12" fill="#3b82f6" />
            <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.2"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Tagline */}
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
          Engineer&nbsp;•&nbsp;Developer&nbsp;•&nbsp;Builder
        </p>

        {/* Bio */}
        <p style={{
          fontSize: '0.95rem',
          color: 'var(--text-primary)',
          lineHeight: '1.75',
          maxWidth: '560px',
          marginBottom: '1.35rem',
        }}>
          Hey, I'm <strong>Madhur Bhawsar</strong>. A full-stack developer in my
          3rd year of B.Tech&nbsp;CSE&nbsp;(IoT), building modern web applications
          with React, Node.js, Express, MongoDB, and PostgreSQL — focused on{' '}
          <span style={{ fontWeight: 600 }}>shipping&nbsp;real&nbsp;results</span>.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.6rem' }}>

          {/* Resume */}
          <a href="https://drive.google.com/file/d/1B4Yy59n0X3z0W6GT4Om832PncgaToYoq/view?usp=sharing"
             target="_blank" rel="noopener noreferrer"
             style={{ textDecoration: 'none' }}>
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: '0.45rem',
                background: '#16a34a', color: '#fff',
                border: 'none', borderRadius: '9px',
                padding: '0.55rem 1.15rem',
                fontSize: '0.875rem', fontWeight: '600',
                cursor: 'pointer', transition: 'background 0.18s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#15803d'}
              onMouseLeave={e => e.currentTarget.style.background = '#16a34a'}
            >
              <FaRegFilePdf size={13} />
              Resume / CV
            </button>
          </a>

          {/* All Projects */}
          <a href="#projects" style={{ textDecoration: 'none' }}>
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: '0.45rem',
                background: 'transparent', color: 'var(--text-primary)',
                border: '1.5px solid var(--border)', borderRadius: '9px',
                padding: '0.55rem 1.15rem',
                fontSize: '0.875rem', fontWeight: '500',
                cursor: 'pointer', transition: 'border-color 0.18s, background 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#f8f9fa'; e.currentTarget.style.borderColor = '#9ca3af' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              {/* send icon */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              All Projects
            </button>
          </a>
        </div>

        {/* Social links */}
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
          Me on&nbsp;<strong style={{ color: 'var(--text-primary)' }}>Internet!</strong>
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
               style={{ textDecoration: 'none' }}>
              <span
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.38rem 0.9rem',
                  border: '1.5px solid var(--border)',
                  borderRadius: '100px',
                  fontSize: '0.8rem', fontWeight: '500',
                  color: 'var(--text-primary)',
                  background: '#fff',
                  cursor: 'pointer',
                  transition: 'border-color 0.18s, background 0.18s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f3f4f6'; e.currentTarget.style.borderColor = '#9ca3af' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = 'var(--border)' }}
              >
                <Icon size={13} />
                {label}
              </span>
            </a>
          ))}
        </div>

      </div>
    </motion.div>
  )
}

export default Hero
