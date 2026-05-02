import React from 'react'
import { motion } from 'motion/react'
import logo from '../assets/logo.jpeg'

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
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
        Education
      </h2>

      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Logo */}
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '1.5px solid var(--border)',
            flexShrink: 0,
            background: '#f9fafb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img src={logo} alt="LNCT" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          {/* Info */}
          <div>
            <h3 style={{
              fontSize: '0.95rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '0.2rem',
            }}>
              Lakshmi Narain College of Technology
            </h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
              B.Tech in CSE (IoT)
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Bhopal, Madhya Pradesh
            </p>
          </div>
        </div>

        {/* Date */}
        <div style={{
          fontSize: '0.825rem',
          color: 'var(--text-muted)',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          2023 – 2027
        </div>
      </div>
    </motion.div>
  )
}

export default Education
