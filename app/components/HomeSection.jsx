"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const HomeSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = [
    "Java Developer",
    "Full-Stack Developer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center px-6 pt-28 overflow-hidden bg-[#030014]"
    >
      {/* Background Glowing Blobs */}
      <div className="glow-blob w-[300px] h-[300px] bg-primary/20 top-[10%] left-[5%] animate-float-slow" />
      <div className="glow-blob w-[300px] h-[300px] bg-secondary/15 bottom-[15%] right-[5%] animate-float-medium" />
      <div className="glow-blob w-[250px] h-[250px] bg-accent/10 top-[40%] right-[30%] animate-pulse-glow" />

      {/* Grid Pattern Overlay for High-Tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 py-10">
        {/* Left Content (Grid span 7 on md) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="md:col-span-7 text-white space-y-6 text-center md:text-left flex flex-col items-center md:items-start"
        >
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="px-4 py-1.5 rounded-full glass-panel text-xs font-semibold text-secondary tracking-wider uppercase inline-flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            Welcome to my Space
          </motion.div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-medium text-gray-400">
              Hello, I am
            </h2>
            <h1 className="text-4xl xs:text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Piyush
              </span>{" "}
              <span className="text-glow-gradient">Maheshwari</span>
            </h1>
          </div>

          {/* Animated Roles */}
          <div className="h-10 sm:h-12 flex items-center overflow-hidden">
            <span className="text-base xs:text-lg sm:text-2xl text-gray-300 font-medium mr-1.5 sm:mr-3">
              A Passionate
            </span>
            <div className="relative inline-block h-full min-w-[180px] xs:min-w-[210px] sm:min-w-[280px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-y-0 left-0 flex items-center text-base xs:text-lg sm:text-2xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent whitespace-nowrap"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            I build scalable web applications and robust backend systems using
            Java and the MERN stack. Combining efficient server-side development
            with modern, responsive user interfaces to deliver seamless digital
            experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start w-full">
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.05,
                shadow: "0px 0px 20px rgba(168, 85, 247, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 px-8 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all duration-300 relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              HIRE ME
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, borderColor: "rgba(6,182,212,0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-border-glass bg-white/5 backdrop-blur-sm text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 hover:bg-white/10"
            >
              VIEW WORKS
            </motion.a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-4">
            {[
              {
                icon: <FaGithub />,
                link: "https://github.com/Piyush12maheshwari",
                name: "GitHub",
              },
              {
                icon: <FaLinkedin />,
                link: "https://www.linkedin.com/in/piyush-maheshwari-117136290/",
                name: "LinkedIn",
              },
              {
                icon: <SiLeetcode />,
                link: "https://leetcode.com/u/piyush_maheshwari/",
                name: "LeetCode",
              },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "#22d3ee", scale: 1.1 }}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 text-xl hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300"
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Graphic Section (Grid span 5 on md) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="hidden md:flex md:col-span-5 justify-center items-center"
        >
          <div className="relative w-[230px] h-[230px] xs:w-[280px] xs:h-[280px] sm:w-[350px] sm:h-[350px] flex justify-center items-center group">
            {/* Outer Glowing Gradient Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-transparent to-secondary blur-md animate-spin-slow opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Double ring structure */}
            <div className="absolute inset-[3px] rounded-full bg-dark-bg z-10" />
            <div className="absolute inset-[6px] rounded-full bg-gradient-to-bl from-secondary via-transparent to-primary animate-spin-slow duration-10000 z-10 opacity-40" />

            {/* Profile Image container */}
            <div className="absolute inset-[10px] rounded-full overflow-hidden z-20 animate-float-slow">
              <Image
                src="/profile.jpeg"
                alt="Piyush Maheshwari profile"
                fill
                sizes="(max-width: 480px) 230px, (max-width: 768px) 280px, 350px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
            </div>

            {/* Interactive Holographic Ring Overlay */}
            <div className="absolute inset-0 rounded-full border border-white/10 group-hover:border-white/30 z-30 pointer-events-none transition-colors duration-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeSection;
