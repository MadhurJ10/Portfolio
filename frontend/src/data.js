import pfp from './assets/pfp.jpg';
import privacy from './assets/privacy.png';
import mindweave from './assets/mind2.png';
import resumecheck from './assets/resumecheck.png';
import floatchat from './assets/floatchat.png';
import eduWireLogo from './assets/Edu-wire-log.png';
import sheryiansLogo from './assets/companyLogo.webp';

export const DATA = {
  name: "Madhur Bhawsar",
  initials: "MB",
  url: "https://github.com/MadhurJ10",
  location: "Indore, India",
  locationLink: "https://www.google.com/maps/place/Indore",
  description:
    "Full-stack developer focused on creating secure, scalable, and user-friendly solutions. I enjoy exploring AI-driven tools and system design.",
  summary:
    "I'm a 3rd-year B.Tech student in Computer Science & Engineering with a specialization in IoT. I build modern web applications using React, Node.js, Express, MongoDB, and PostgreSQL. I'm passionate about APIs, authentication systems, and database design.",
  avatarUrl: pfp,
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "Framer Motion",
    "Redux",
    "JavaScript",
    "Java",
    "Git",
    "Docker",
    "REST API",
  ],
  contact: {
    email: "madhurbhawsar7@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/MadhurJ10",
        icon: "Github",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/",
        icon: "Linkedin",
      },
      X: {
        name: "X",
        url: "https://x.com/0xmadhur",
        icon: "Twitter",
      },
      Resume: {
        name: "Resume",
        url: "https://drive.google.com/file/d/1B4Yy59n0X3z0W6GT4Om832PncgaToYoq/view?usp=sharing",
        icon: "FileText",
      },
    },
  },
  work: [
    {
      company: "Edu-Wire",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer Intern",
      logoUrl: eduWireLogo,
      start: "Feb 2026",
      end: "April 2026",
      description:
        "Worked on building and maintaining web applications using modern technologies.",
    },
    {
      company: "Sheryians Pvt. Ltd.",
      href: "#",
      badges: [],
      location: "On-site",
      title: "Full Stack Developer Intern",
      logoUrl: sheryiansLogo,
      start: "Sept 2025",
      end: "Dec 2025",
      description:
        "Contributed to full-stack projects, focusing on React and Node.js development.",
    },
  ],
  education: [
    {
      school: "B.Tech in Computer Science & Engineering",
      href: "#",
      degree: "IoT Specialization",
      logoUrl: "",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Float Chat",
      href: "https://privacy-guard-rho.vercel.app/",
      dates: "2024",
      active: true,
      description:
        "FloatChat – An AI-powered conversational tool that lets users query and visualize oceanographic (ARGO NetCDF) and agricultural datasets using natural language.",
      technologies: ["React", "Node.js", "PostgreSQL", "GenAI"],
      links: [
        {
          type: "Website",
          href: "https://privacy-guard-rho.vercel.app/",
          icon: "Globe",
        },
        {
          type: "Source",
          href: "https://github.com/MadhurJ10/Privacy-Guard",
          icon: "Github",
        },
      ],
      image: floatchat,
    },
    {
      title: "MindWeave",
      href: "https://mindweave-theta.vercel.app/",
      dates: "2024",
      active: true,
      description:
        "An AI-powered concept-mapping platform that lets you brainstorm, organize, and visualize ideas in real time. Supports Excalidraw-style layouts.",
      technologies: ["React", "Node.js", "PostgreSQL", "Prisma", "Gemini AI"],
      links: [
        {
          type: "Website",
          href: "https://mindweave-theta.vercel.app/",
          icon: "Globe",
        },
        {
          type: "Source",
          href: "https://github.com/MadhurJ10/Mind-Weave",
          icon: "Github",
        },
      ],
      image: mindweave,
    },
    {
      title: "Privacy Guard",
      href: "https://privacy-guard-rho.vercel.app/",
      dates: "2023",
      active: true,
      description:
        "A full-stack security tool for password generation, data breach checks, and permission management. Built with the MERN stack.",
      technologies: ["React", "MongoDB", "Tailwind CSS", "Node.js"],
      links: [
        {
          type: "Website",
          href: "https://privacy-guard-rho.vercel.app/",
          icon: "Globe",
        },
        {
          type: "Source",
          href: "https://github.com/MadhurJ10/Privacy-Guard",
          icon: "Github",
        },
      ],
      image: privacy,
    },
    {
      title: "Resume Checker",
      href: "https://resume-checker-rouge.vercel.app/",
      dates: "2023",
      active: true,
      description:
        "A web tool that analyzes resumes for ATS compatibility, skill matching, and formatting issues using React.",
      technologies: ["React", "Node.js", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://resume-checker-rouge.vercel.app/",
          icon: "Globe",
        },
        {
          type: "Source",
          href: "https://github.com/MadhurJ10/ResumeChecker",
          icon: "Github",
        },
      ],
      image: resumecheck,
    },
  ],
};
