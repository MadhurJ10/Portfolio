import React from 'react'
import { motion } from 'motion/react'
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6'

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 }}
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '2rem 1.75rem',
        boxShadow: 'var(--card-shadow)',
        textAlign: 'center',
      }}
    >
      <h2 style={{
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--text-primary)',
        marginBottom: '0.5rem',
        letterSpacing: '-0.02em',
      }}>
        Let's Connect
      </h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
        Have a project idea, feedback, or just want to say hi? Feel free to reach out!
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
        {[
          { icon: FaGithub, label: 'GitHub', href: 'https://github.com/MadhurJ10' },
          { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/' },
          { icon: FaXTwitter, label: 'Twitter', href: 'https://x.com/0xmadhur' },
          { icon: FaEnvelope, label: 'Email', href: 'mailto:madhurbhawsar7@gmail.com' },
        ].map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1rem',
              border: '1.5px solid var(--border)',
              borderRadius: '100px',
              fontSize: '0.85rem',
              fontWeight: '500',
              color: 'var(--text-primary)',
              background: '#fafafa',
              transition: 'border-color 0.2s, background 0.2s',
              cursor: 'pointer',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#f3f4f6'; e.currentTarget.style.borderColor = '#9ca3af' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#fafafa'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <Icon size={14} />
              {label}
            </div>
          </a>
        ))}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Or drop me an{' '}
        <a href="mailto:madhurbhawsar7@gmail.com" style={{ color: '#2563eb', fontWeight: 500, textDecoration: 'underline' }}>
          email
        </a>
        {' '}directly.
      </p>

      <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        Made with <span style={{ color: '#ef4444' }}>❤️</span> by <strong>Madhur Bhawsar</strong>
        <br />
        © 2026 Madhur Bhawsar. All rights reserved.
      </div>
    </motion.div>
  )
}

export default Contact
