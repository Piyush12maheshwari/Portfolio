"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane } from "react-icons/fa";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";

export default function ContactSection() {
  const [isMobile, setIsMobile] = React.useState(false);
  const [isFormExpanded, setIsFormExpanded] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
    
    // Auto reset success state after 5 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <motion.section
      id="contact"
      className="min-h-screen relative flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-[#030014] py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Glow effects */}
      <div className="glow-blob w-[280px] h-[280px] bg-secondary/10 top-1/4 right-[10%] animate-float-medium" />
      <div className="glow-blob w-[280px] h-[280px] bg-primary/10 bottom-1/4 left-[10%] animate-float-slow" />

      {/* Header */}
      <div className="text-center z-10 mb-16">
        <h2 className="text-sm font-semibold tracking-widest text-secondary uppercase mb-2">
          Connect with Me
        </h2>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Get In <span className="text-glow-gradient">Touch</span>
        </h1>
        <div className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch z-10">
        {/* Left Column - Contact Details */}
        <motion.div
          className="lg:col-span-5 flex flex-col justify-between space-y-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Contact Information
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              If you are looking for a backend architect, have an open hackathon
              team, or need web structures automated, drop me a message. I
              respond promptly!
            </p>

            <div className="space-y-4 pt-4">
              {/* Phone item */}
              <a
                href="tel:+919770988195"
                className="flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-3 xs:gap-4 p-3.5 xs:p-4 rounded-xl border border-border-glass bg-white/2 hover:border-secondary/40 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary text-xl shrink-0 group-hover:scale-115 transition-transform">
                  <FaPhone />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">
                    Call Me Direct
                  </span>
                  <span className="text-sm sm:text-base text-white font-bold block mt-0.5">
                    +91 9770988195
                  </span>
                </div>
              </a>

              {/* Whatsapp item */}
              <a
                href="https://wa.me/919770988195"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-3 xs:gap-4 p-3.5 xs:p-4 rounded-xl border border-border-glass bg-white/2 hover:border-green-500/40 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 text-2xl shrink-0 group-hover:scale-115 transition-transform">
                  <FaWhatsapp />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">
                    WhatsApp Text
                  </span>
                  <span className="text-sm sm:text-base text-white font-bold block mt-0.5">
                    +91 9770988195
                  </span>
                </div>
              </a>

              {/* Email item */}
              <a
                href="mailto:maheshwaripiyush060@gmail.com"
                className="flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-3 xs:gap-4 p-3.5 xs:p-4 rounded-xl border border-border-glass bg-white/2 hover:border-primary/40 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xl shrink-0 group-hover:scale-115 transition-transform">
                  <FaEnvelope />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">
                    Send Email
                  </span>
                  <span className="text-sm sm:text-base text-white font-bold block mt-0.5 break-all">
                    maheshwaripiyush060@gmail.com
                  </span>
                </div>
              </a>

              {/* Location item */}
              <div className="flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-3 xs:gap-4 p-3.5 xs:p-4 rounded-xl border border-border-glass bg-white/2">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent text-xl shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">
                    Office Location
                  </span>
                  <span className="text-sm sm:text-base text-white font-bold block mt-0.5">
                    Bhopal, Madhya Pradesh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections block */}
          <div className="flex gap-4 pt-6 justify-center lg:justify-start">
            <a
              href="https://www.linkedin.com/in/piyush-maheshwari-117136290/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 text-xl hover:text-secondary-light hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-110 transition-all duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Piyush12maheshwari"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 text-xl hover:text-primary-light hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:scale-110 transition-all duration-300"
            >
              <FaGithub />
            </a>
          </div>
        </motion.div>

        {/* Right Column - Contact Form */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="glass-panel p-4 xs:p-6 sm:p-8 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden shadow-2xl">
            {/* Interactive Toggle Bar for Mobile */}
            {isMobile && (
              <div
                onClick={() => setIsFormExpanded(!isFormExpanded)}
                className="flex items-center justify-between cursor-pointer py-1.5 border-b border-white/5 pb-4 mb-2 relative z-20"
              >
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaPaperPlane className="text-secondary text-sm" /> Send a
                  Message
                </h3>
                <motion.div
                  animate={{ rotate: isFormExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-gray-400 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </div>
            )}

            {/* Collapsible Form Container */}
            <motion.div
              initial={false}
              animate={
                isMobile
                  ? {
                      height: isFormExpanded ? "auto" : 0,
                      opacity: isFormExpanded ? 1 : 0,
                      marginTop: isFormExpanded ? 8 : 0,
                    }
                  : {
                      height: "auto",
                      opacity: 1,
                    }
              }
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden md:overflow-visible relative z-10 w-full"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label
                          htmlFor="name"
                          className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          placeholder="Piyush Maheshwari"
                          className="w-full bg-dark-bg/60 border border-border-glass rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-secondary focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                        />
                      </div>
                      {/* Email */}
                      <div className="space-y-1">
                        <label
                          htmlFor="email"
                          className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="name@domain.com"
                          className="w-full bg-dark-bg/60 border border-border-glass rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-secondary focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label
                        htmlFor="subject"
                        className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Opportunity / Collaboration"
                        className="w-full bg-dark-bg/60 border border-border-glass rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-secondary focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        required
                        value={formState.message}
                        onChange={handleInputChange}
                        placeholder="Write your brief description here..."
                        className="w-full bg-dark-bg/60 border border-border-glass rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-secondary focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed pt-4"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="text-xs" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center text-center space-y-4 py-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4 }}
                  >
                    <FaCheckCircle className="text-6xl text-emerald-500 animate-bounce" />
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">
                        Message Transmitted!
                      </h3>
                      <p className="text-gray-300 text-sm max-w-sm">
                        Your query has been logged. Thank you, Piyush will review
                        your details and respond as soon as possible!
                      </p>
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono italic">
                      Click outside or wait to submit another
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}