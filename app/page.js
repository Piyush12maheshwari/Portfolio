"use client";
import React from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import ResumeSection from "./components/ResumeSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <motion.div
      className="bg-dark-bg text-foreground min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar />

      <main className="relative">
        {/* Ambient Top Glow */}
        <div className="glow-blob w-[500px] h-[500px] bg-primary/5 top-0 left-1/2 -translate-x-1/2" />

        <HomeSection />
        <AboutSection />
        <ResumeSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Styled Footer */}
      <footer className="w-full py-8 text-center text-xs text-gray-500 border-t border-border-glass bg-dark-bg/80 backdrop-blur-md relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Piyush Maheshwari. All rights reserved.
            •{" "}
            <a
              href="https://github.com/yadavharsh555/MY-Portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors font-medium"
            >
              View Source
            </a>
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com/Piyush12maheshwari"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/piyush-maheshwari-117136290/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
