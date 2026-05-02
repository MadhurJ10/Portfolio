import React from 'react'
import { motion } from 'motion/react'
import logo from '../assets/logo.jpeg'

const Education = () => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
  >
    <div className="card-body">
      <h2 className="card-title">Education</h2>

      <div className="edu-row">
        <div className="edu-left">
          <div className="edu-logo">
            <img src={logo} alt="LNCT" />
          </div>
          <div>
            <p className="edu-name">Lakshmi Narain College of Technology</p>
            <p className="edu-degree">B.Tech in CSE (IoT)</p>
            <p className="edu-location">Bhopal, Madhya Pradesh</p>
          </div>
        </div>
        <span className="edu-date">2023 – 2027</span>
      </div>
    </div>
  </motion.div>
)

export default Education
