import React from 'react'
import { motion } from 'motion/react'
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from 'react-icons/fa6'

const links = [
  { icon: FaGithub,     label: 'GitHub',   href: 'https://github.com/MadhurJ10' },
  { icon: FaLinkedinIn, label: 'LinkedIn',  href: 'https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/' },
  { icon: FaXTwitter,   label: 'Twitter',   href: 'https://x.com/0xmadhur' },
  { icon: FaEnvelope,   label: 'Email',     href: 'mailto:madhurbhawsar7@gmail.com' },
]

const Contact = () => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.38 }}
  >
    <div className="contact-body">
      <h2 className="contact-title">Let's Connect</h2>
      <p className="contact-sub">
        Have a project idea, feedback, or just want to say hi? Feel free to reach out!
      </p>

      <div className="contact-links">
        {links.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <span className="contact-link">
              <Icon size={14} /> {label}
            </span>
          </a>
        ))}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Or drop me an{' '}
        <a href="mailto:madhurbhawsar7@gmail.com"
           style={{ color: '#3b82f6', fontWeight: 500, textDecoration: 'underline' }}>
          email
        </a>{' '}
        directly.
      </p>

      <div className="contact-footer">
        Made with <span style={{ color: '#ef4444' }}>❤️</span> by{' '}
        <strong>Madhur Bhawsar</strong><br />
        © 2026 Madhur Bhawsar. All rights reserved.
      </div>
    </div>
  </motion.div>
)

export default Contact
