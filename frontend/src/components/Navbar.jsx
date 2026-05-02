import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter, FaRegFilePdf } from "react-icons/fa6";
import { IoMail, IoHome } from "react-icons/io5";


export const Navbar = () => {
  const socialLinks = [
    { icon: <IoHome size={20} />, href: "#top", label: "Home" },
    { icon: <FaGithub size={20} />, href: "https://github.com/MadhurJ10", label: "GitHub" },
    { icon: <FaLinkedin size={20} />, href: "https://www.linkedin.com/in/madhur-bhawsar-aa71a8290/", label: "LinkedIn" },
    { icon: <FaXTwitter size={20} />, href: "https://x.com/0xmadhur", label: "Twitter" },
    { icon: <FaRegFilePdf size={20} />, href: "https://drive.google.com/file/d/1B4Yy59n0X3z0W6GT4Om832PncgaToYoq/view?usp=sharing", label: "Resume" },
    { icon: <IoMail size={20} />, href: "mailto:madhurbhawsar7@gmail.com", label: "Email" },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/10 bg-white/80 p-2 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/80"
    >
      {socialLinks.map((link, i) => (
        <a
          key={i}
          href={link.href}
          target={link.label === "Home" ? "_self" : "_blank"}
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          aria-label={link.label}
        >
          {link.icon}
        </a>
      ))}
    </motion.div>
  );
};
