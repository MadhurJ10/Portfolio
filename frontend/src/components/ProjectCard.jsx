import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaGlobe } from "react-icons/fa6";


export const ProjectCard = ({ title, description, technologies, links, image, dates }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:scale-[1.02] hover:shadow-lg dark:border-white/10 dark:bg-neutral-900"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">{title}</h3>
          <span className="text-sm text-neutral-500">{dates}</span>
        </div>
        <p className="mt-2 text-sm text-neutral-600 line-clamp-3 dark:text-neutral-400">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-neutral-100 px-2 py-1 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          {links.map((link) => (
            <a
              key={link.type}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm font-medium text-neutral-900 hover:underline dark:text-white"
            >
              {link.icon === "Github" ? (
                <FaGithub size={16} />
              ) : (
                <FaGlobe size={16} />
              )}
              {link.type}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
