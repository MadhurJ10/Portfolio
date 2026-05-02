import React from "react";
import { motion } from "framer-motion";

export const Hero = ({ name, description, avatarUrl, location }) => {
  return (
    <section className="flex flex-col-reverse items-start justify-between gap-8 py-20 md:flex-row md:items-center">
      <div className="flex flex-col gap-4">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-extrabold tracking-tight sm:text-6xl"
        >
          Hi, I'm {name.split(" ")[0]} 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-[500px] text-lg text-neutral-600 dark:text-neutral-400 sm:text-xl"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-neutral-500"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
          </span>
          <span className="text-sm font-medium">Available for work</span>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-black/5 bg-neutral-100 sm:h-44 sm:w-44"
      >
        <img
          src={avatarUrl}
          alt={name}
          className="h-full w-full object-cover"
        />
      </motion.div>
    </section>
  );
};
