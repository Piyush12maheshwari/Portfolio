"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaDownload, FaEye, FaFilePdf, FaBookOpen } from "react-icons/fa";

export default function ResumeSection() {
  return (
    <motion.section 
      id="resume" 
      className="min-h-screen relative flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-[#030014] py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Glow effect */}
      <div className="glow-blob w-[300px] h-[300px] bg-primary/10 top-1/4 left-10 animate-float-slow" />
      <div className="glow-blob w-[250px] h-[250px] bg-secondary/10 bottom-1/4 right-10 animate-float-medium" />

      {/* Header */}
      <div className="text-center z-10 mb-16">
        <h2 className="text-sm font-semibold tracking-widest text-secondary uppercase mb-2">My Credentials</h2>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Curriculum <span className="text-glow-gradient">Vitae</span>
        </h1>
        <div className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">
        
        {/* Left Side - High-Fidelity Resume Document Canvas */}
        <motion.div 
          className="lg:col-span-7 w-full hidden md:block"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative group rounded-2xl overflow-hidden border border-border-glass bg-white/2 p-3 shadow-2xl hover:shadow-[0_20px_50px_rgba(168,85,247,0.15)] transition-all duration-500">
            {/* Header / control bar of document viewer */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-border-glass mb-3 bg-dark-bg/40 rounded-lg">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider">piyush_Maheshwari_resume.pdf</span>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <FaEye className="text-secondary" />
                <span>Preview</span>
              </div>
            </div>

            {/* Embedded Iframe */}
            <iframe 
              src="/resume.pdf#toolbar=0" 
              className="w-full h-[580px] rounded-lg bg-dark-bg/20"
              style={{ border: "none" }}
            />
          </div>
        </motion.div>

        {/* Right Side - Interactive Action & Details Panel */}
        <motion.div 
          className="lg:col-span-5 w-full flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Badge */}
          <div className="px-3.5 py-1.5 rounded-full bg-white/5 border border-border-glass text-xs font-semibold text-secondary tracking-wider uppercase inline-flex items-center gap-1.5">
            <FaFilePdf className="text-red-500" />
            PDF Format Ready
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Review & Get <span className="text-glow-gradient">CV</span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Gain access to my verified structural roadmap detailing course achievements, technology clusters, full-stack blueprints, and credentials.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full text-left pt-2">
            {[
              { label: "Designation", value: "Java Dev" },
              { label: "Education", value: "B.Tech ECE" },
              { label: "Status", value: "Available" },
              { label: "Location", value: "Bhopal, MP" }
            ].map((stat, idx) => (
              <div key={idx} className="p-3 xs:p-3.5 rounded-xl border border-border-glass bg-white/2">
                <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase block">{stat.label}</span>
                <span className="text-xs xs:text-sm text-white font-bold block mt-0.5">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Action Call buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full pt-4 justify-center lg:justify-start">
            <motion.a 
              href="/resume.pdf" 
              download 
              whileHover={{ scale: 1.05, shadow: "0px 0px 20px rgba(168, 85, 247, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden w-full sm:w-auto text-center"
            >
              <FaDownload className="text-sm group-hover:translate-y-0.5 transition-transform duration-300" />
              Download Resume
            </motion.a>

            {/* Mobile-only view button */}
            <a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden px-8 py-3.5 border border-border-glass bg-white/5 text-white font-bold rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-center"
            >
              <FaBookOpen className="text-sm" />
              Open PDF Viewer
            </a>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
