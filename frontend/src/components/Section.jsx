import React from "react";
import { motion } from "framer-motion";

export const Section = ({ title, children, className = "" }) => {
  return (
    <section className={`py-12 ${className}`}>
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-3xl font-bold tracking-tight"
        >
          {title}
        </motion.h2>
      )}
      {children}
    </section>
  );
};

