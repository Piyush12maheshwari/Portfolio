"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Resume", href: "#resume" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when section covers central viewport
      threshold: 0.1,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => {
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-500 py-4 ${
          isScrolled 
            ? "bg-dark-bg/70 backdrop-blur-xl border-b border-border-glass py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <h1 className="text-2xl font-extrabold tracking-widest text-white relative">
              P<span className="text-primary">I</span>YUSH
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </h1>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    className={`transition-colors duration-300 hover:text-white relative py-2 ${
                      isActive ? "text-white" : "text-gray-400"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action Button (Resume Fast Link) */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#resume"
              className="px-4 py-2 text-xs font-semibold rounded-full border border-border-glass hover:border-primary/50 text-white bg-white/5 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:scale-105"
            >
              View CV
            </a>
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white text-2xl hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-dark-bg/97 backdrop-blur-2xl md:hidden overflow-y-auto flex flex-col items-center justify-start py-20 px-6"
          >
            {/* Background glowing blob inside menu */}
            <div className="glow-blob w-[250px] h-[250px] bg-primary/20 top-1/4 left-1/4"></div>
            <div className="glow-blob w-[250px] h-[250px] bg-secondary/20 bottom-1/4 right-1/4"></div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white text-3xl hover:text-primary transition-colors focus:outline-none z-50"
            >
              <HiX />
            </button>

            <ul className="flex flex-col items-center gap-6 sm:gap-8 text-2xl font-semibold text-gray-300 my-auto">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.li
                    key={link.name}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.3 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`hover:text-white transition-colors duration-300 flex flex-col items-center py-1 ${
                        isActive ? "text-white text-glow-gradient" : "text-gray-400"
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary mt-1.5" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
              
              {/* CV Button in mobile */}
              <motion.li
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.3 }}
                className="mt-4 sm:mt-6"
              >
                <a
                  href="#resume"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-8 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-primary to-secondary text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 inline-block text-center"
                >
                  Download CV
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
