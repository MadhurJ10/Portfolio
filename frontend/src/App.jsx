import React from "react";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { ProjectCard } from "./components/ProjectCard";
import { ExperienceItem, EducationItem } from "./components/ExperienceItem";
import { Navbar } from "./components/Navbar";
import { DATA } from "./data";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-neutral-200 dark:bg-neutral-950 dark:text-white">
      <div id="top" />
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-12 md:px-0">
        {/* Hero Section */}
        <Hero
          name={DATA.name}
          description={DATA.description}
          avatarUrl={DATA.avatarUrl}
          location={DATA.location}
        />

        {/* About Section */}
        <Section title="About">
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {DATA.summary}
          </p>
        </Section>

        {/* Work Experience */}
        <Section title="Work Experience">
          <div className="flex flex-col gap-8">
            {DATA.work.map((job, i) => (
              <ExperienceItem key={i} {...job} />
            ))}
          </div>
        </Section>

        {/* Education */}
        <Section title="Education">
          <div className="flex flex-col gap-8">
            {DATA.education.map((edu, i) => (
              <EducationItem key={i} {...edu} />
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section title="Skills">
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-md bg-black px-3 py-1 text-sm font-medium text-white dark:bg-white dark:text-black"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section title="Selected Projects">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {DATA.projects.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section title="Contact">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <p className="max-w-[400px] text-neutral-600 dark:text-neutral-400">
              Want to chat? Just shoot me a dm with a direct question on{" "}
              <a
                href={DATA.contact.social.X.url}
                className="text-black underline dark:text-white"
              >
                twitter
              </a>{" "}
              or an{" "}
              <a
                href={`mailto:${DATA.contact.email}`}
                className="text-black underline dark:text-white"
              >
                email
              </a>{" "}
              and I&apos;ll respond whenever I can.
            </p>
          </div>
        </Section>

        {/* Navbar */}
        <Navbar />
      </div>
    </div>
  );
}

export default App;
