import React from 'react'
import { motion } from 'motion/react'
import pfp from '../assets/pfp.jpg'
import banner from '../assets/banner.png'
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6'
import { FaRegFilePdf } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/MadhurJ10' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/' },
  { icon: FaXTwitter, label: 'Twitter', href: 'https://x.com/0xmadhur' },
  { icon: FaEnvelope, label: 'Email', href: 'mailto:madhurbhawsar7@gmail.com' },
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
      {/* Banner Image */}
      <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
        <img
          src={banner}
          alt="Banner"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Profile area */}
      <div style={{ padding: '0 1.75rem 1.75rem' }}>
        {/* Avatar - offset over banner */}
        <div style={{ marginTop: '-50px', marginBottom: '0.85rem' }}>
          <div style={{
            width: '88px',
            height: '88px',
            borderRadius: '14px',
            overflow: 'hidden',
            border: '4px solid #ffffff',
            boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
            background: '#f3f4f6',
          }}>
            <img src={pfp} alt="Madhur Bhawsar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
          </div>
        </div>

        {/* Name + verified */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Madhur Bhawsar
          </h1>
          {/* Blue verified badge */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="12" fill="#3b82f6" />
            <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Tagline */}
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
          Engineer • Developer • Builder
        </p>

        {/* Bio */}
        <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.7', maxWidth: '580px', marginBottom: '1.25rem' }}>
          Hey, I'm <strong>Madhur Bhawsar</strong>. A full-stack developer in my 3rd year of B.Tech CSE (IoT), building modern web applications with React, Node.js, Express, MongoDB, and PostgreSQL — focused on{' '}
          <span style={{ fontWeight: 500 }}>shipping real results</span>.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}>
          <a
            href="https://drive.google.com/file/d/1B4Yy59n0X3z0W6GT4Om832PncgaToYoq/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: '#16a34a',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#15803d'}
              onMouseLeave={e => e.currentTarget.style.background = '#16a34a'}
            >
              <FaRegFilePdf size={14} />
              Resume / CV
            </button>
          </a>

          <a href="#projects">
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '1.5px solid var(--border)',
              borderRadius: '8px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'border-color 0.2s, background 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#f8f9fa'; e.currentTarget.style.borderColor = '#9ca3af'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
              All Projects
            </button>
          </a>
        </div>

        {/* Social links */}
        <div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>
            Me on <strong style={{ color: 'var(--text-primary)' }}>Internet!</strong>
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.85rem',
                  border: '1.5px solid var(--border)',
                  borderRadius: '100px',
                  fontSize: '0.8rem',
                  fontWeight: '500',
                  color: 'var(--text-primary)',
                  background: '#fff',
                  transition: 'border-color 0.2s, background 0.2s',
                  cursor: 'pointer',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f3f4f6'; e.currentTarget.style.borderColor = '#9ca3af'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  <Icon size={13} />
                  {label}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero
