import React from "react";
import { motion } from "framer-motion";

export const ExperienceItem = ({ company, title, start, end, description, logoUrl, badges }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex gap-4"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-neutral-50 dark:border-white/10 dark:bg-neutral-800">
        {logoUrl ? (
          <img src={logoUrl} alt={company} className="h-8 w-8 rounded-full object-contain" />
        ) : (
          <span className="text-xl font-bold">{company[0]}</span>
        )}
      </div>
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{company}</h3>
          <span className="text-sm text-neutral-500 font-medium">
            {start} - {end}
          </span>
        </div>
        <p className="text-neutral-600 dark:text-neutral-400 font-medium">{title}</p>
        {description && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-500 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export const EducationItem = ({ school, degree, start, end, logoUrl }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex gap-4"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-neutral-50 dark:border-white/10 dark:bg-neutral-800">
        {logoUrl ? (
          <img src={logoUrl} alt={school} className="h-8 w-8 rounded-full object-contain" />
        ) : (
          <span className="text-xl font-bold">{school[0]}</span>
        )}
      </div>
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{school}</h3>
          <span className="text-sm text-neutral-500 font-medium">
            {start} - {end}
          </span>
        </div>
        <p className="text-neutral-600 dark:text-neutral-400 font-medium">{degree}</p>
      </div>
    </motion.div>
  );
};
