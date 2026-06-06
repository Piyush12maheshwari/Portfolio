"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";

export default function ProjectsSection() {
  const [isMobile, setIsMobile] = React.useState(false);
  const [expandedProjects, setExpandedProjects] = React.useState({});

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleProject = (idx) => {
    if (!isMobile) return;
    setExpandedProjects((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const projects = [
    {
      title: "Password Manager",
      description: "A secure full-stack credentials vaults providing dynamic encrypted storage and account administration.",
      bullets: [
        "Developed a secure full-stack password manager.",
        "Implemented JWT-based authentication.",
        "Built REST APIs and CRUD operations.",
        "Created a responsive dashboard with search functionality using React and Tailwind CSS."
      ],
      tech: ["HTML", "Tailwind CSS", "JavaScript", "Node.js", "Express.js", "React.js", "MongoDB"],
      github: "https://github.com/yadavharsh555/PasswordManager",
      live: "https://passop-vault.vercel.app/",
      gradient: "from-purple-600/20 to-indigo-600/20 border-purple-500/20 hover:border-purple-500/50"
    },
    {
      title: "FarmConnect",
      description: "A full-stack contract farming portal bridging regional agriculture suppliers and retail buyers.",
      bullets: [
        "Developed a full-stack contract farming platform connecting farmers and buyers.",
        "Implemented role-based authentication.",
        "Built REST APIs and contract listing features.",
        "Added search functionality using Node.js and MongoDB."
      ],
      tech: ["HTML", "Tailwind CSS", "JavaScript", "Node.js", "Express.js", "EJS", "MongoDB"],
      github: "https://github.com/yadavharsh555/FarmConnect",
      live: null,
      gradient: "from-emerald-600/20 to-teal-600/20 border-emerald-500/20 hover:border-emerald-500/50"
    },
    {
      title: "QR Code Generator",
      description: "A Flask web app that converts inputs into vector QR codes for quick digital distribution.",
      bullets: [
        "Developed a Flask-based web application for generating QR codes from URLs.",
        "Implemented image download functionality.",
        "Designed a responsive and simple user interface."
      ],
      tech: ["Python", "Flask", "HTML", "CSS"],
      github: "https://github.com/yadavharsh555/QR-Code-Generator",
      live: "https://qr-code-generator-dmea.onrender.com/",
      gradient: "from-rose-600/20 to-amber-600/20 border-rose-500/20 hover:border-rose-500/50"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section
      id="projects"
      className="min-h-screen relative flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-[#030014] py-20"
    >
      {/* Glow blobs */}
      <div className="glow-blob w-[300px] h-[300px] bg-primary/10 top-1/3 left-1/3 animate-pulse-glow" />
      <div className="glow-blob w-[250px] h-[250px] bg-secondary/15 bottom-10 right-10 animate-float-medium" />

      {/* Header */}
      <div className="text-center z-10 mb-16">
        <h2 className="text-sm font-semibold tracking-widest text-secondary uppercase mb-2">My Showcase</h2>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Featured <span className="text-glow-gradient">Projects</span>
        </h1>
        <div className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl z-10"
      >
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className={`glass-panel rounded-2xl overflow-hidden flex flex-col p-4 sm:p-6 relative group transition-all duration-300 bg-gradient-to-br border shadow-lg hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] ${project.gradient}`}
          >
            {/* Visual tech badge overlay in bg */}
            <div className="absolute top-4 right-4 text-white/5 text-8xl font-bold select-none pointer-events-none group-hover:scale-110 group-hover:text-white/10 transition-all duration-500">
              <FaCode />
            </div>

            {/* Clickable Header for Mobile Dropdown */}
            <div 
              onClick={() => toggleProject(idx)}
              className="flex items-center justify-between cursor-pointer md:cursor-default relative z-20 pb-1"
            >
              <h3 className="text-2xl font-bold text-white group-hover:text-secondary-light transition-colors duration-300">
                {project.title}
              </h3>
              <motion.div
                animate={isMobile ? { rotate: expandedProjects[idx] ? 180 : 0 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
                className="text-gray-400 text-xl md:hidden shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </motion.div>
            </div>

            {/* Collapsible content (animates on mobile, always visible on desktop) */}
            <motion.div
              initial={false}
              animate={isMobile ? {
                height: expandedProjects[idx] ? "auto" : 0,
                opacity: expandedProjects[idx] ? 1 : 0,
                marginTop: expandedProjects[idx] ? 16 : 0
              } : {
                height: "auto",
                opacity: 1,
                marginTop: 16
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex-grow flex flex-col justify-between space-y-4 overflow-hidden md:overflow-visible relative z-10 w-full"
            >
              {/* Flex-grow content container */}
              <div className="space-y-4 flex-grow">
                <p className="text-gray-300 text-sm leading-relaxed font-semibold">
                  {project.description}
                </p>

                {/* Bullet points */}
                <ul className="space-y-1.5 pt-1">
                  {project.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="text-xs text-gray-400 flex items-start gap-1.5">
                      <span className="text-secondary shrink-0 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t, index) => (
                    <span
                      key={index}
                      className="text-[9px] font-bold bg-white/5 border border-white/10 text-gray-300 px-2 py-0.5 rounded-full group-hover:border-white/20 transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons (fixed at the bottom) */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mt-6 pt-4 border-t border-white/5 relative z-10 w-full flex-shrink-0">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex-initial w-[47%] sm:w-[130px] flex items-center justify-center gap-2 text-xs font-semibold text-gray-300 hover:text-white transition-colors py-2 px-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-center"
                >
                  <FaGithub className="text-sm" /> Code Repo
                </motion.a>

                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex-initial w-[47%] sm:w-[130px] flex items-center justify-center gap-2 text-xs font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 py-2 px-4 rounded-lg text-center"
                  >
                    <FaExternalLinkAlt className="text-xs" /> Live Demo
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}