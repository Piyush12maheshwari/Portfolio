"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaAward, FaTools, FaCode, FaDatabase } from "react-icons/fa";
import { 
  SiPython, SiJavascript, SiHtml5, SiCss3, SiReact, 
  SiNextdotjs, SiNodedotjs, SiExpress, SiTailwindcss, 
  SiFlask, SiNumpy, SiPandas, SiMongodb, SiMysql, 
  SiGithub, SiJupyter, SiGit 
} from "react-icons/si";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("bio");
  const [isMobileBio, setIsMobileBio] = useState(false);
  const [expandedBio, setExpandedBio] = useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobileBio(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const tabs = [
    { id: "bio", label: "Bio & Education", icon: <FaGraduationCap /> },
    { id: "skills", label: "Skills Matrix", icon: <FaCode /> },
    { id: "certs", label: "Credentials & SIH", icon: <FaAward /> }
  ];

  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <FaCode className="text-primary" />,
      skills: [
        { name: "Java", icon: <SiPython className="text-yellow-400" /> },
        { name: "SQL", icon: <FaDatabase className="text-blue-400" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-yellow-300" /> },
        { name: "Data Structures & Algorithms", icon: <FaCode className="text-emerald-400" /> }
      ]
    },
    {
      title: "Libraries & Frameworks",
      icon: <FaTools className="text-secondary" />,
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
        { name: "Express.js", icon: <SiExpress className="text-gray-400" /> },
        { name: "React", icon: <SiReact className="text-cyan-400" /> },
        { name: "bootstrap", icon: <SiFlask className="text-white" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-purple-500" />,
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
        { name: "SQL", icon: <FaDatabase className="text-blue-400" /> }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <FaTools className="text-accent" />,
      skills: [
        { name: "Git", icon: <SiGit className="text-orange-500" /> },
        { name: "GitHub", icon: <SiGithub className="text-white" /> }
      ]
    }
  ];

  return (
    <motion.section 
      id="about"
      className="min-h-screen relative flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-[#030014] py-20"
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Glow effects */}
      <div className="glow-blob w-[250px] h-[250px] bg-secondary/10 top-1/4 right-[5%] animate-float-medium" />
      <div className="glow-blob w-[250px] h-[250px] bg-primary/10 bottom-1/4 left-[5%] animate-float-slow" />

      {/* Header */}
      <div className="text-center z-10 mb-12">
        <h2 className="text-sm font-semibold tracking-widest text-secondary uppercase mb-2">My Background</h2>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          About <span className="text-glow-gradient">Me</span>
        </h1>
        <div className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Main Glass Panel Card Container */}
      <div className="w-full max-w-5xl glass-panel rounded-2xl overflow-hidden z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Navigation Tabs */}
        <div className="flex border-b border-border-glass bg-white/2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 relative ${
                activeTab === tab.id 
                  ? "text-white bg-white/5" 
                  : "text-gray-400 hover:text-white hover:bg-white/2"
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <div className="p-4 xs:p-6 sm:p-10 min-h-[480px]">
          <AnimatePresence mode="wait">
            {activeTab === "bio" && (
              <motion.div
                key="bio"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Career Objective and summary */}
                <div className="lg:col-span-6 space-y-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-secondary">#</span> Personal Summary
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-base">
                    I am <strong className="text-secondary">Piyush Maheshwari</strong>, a dedicated Java Developer and Full-Stack builder residing in Bhopal, MP. I specialize in designing secure backend pipelines.
                  </p>

                  <motion.div
                    initial={false}
                    animate={isMobileBio ? {
                      height: expandedBio ? "auto" : 0,
                      opacity: expandedBio ? 1 : 0
                    } : {
                      height: "auto",
                      opacity: 1
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden space-y-4"
                  >
                    <p className="text-gray-300 leading-relaxed text-base">
                      My career objective is to integrate <strong className="text-primary-light">scalable automation systems, database paradigms, and modular full-stack structures</strong> within agile ecosystems. I aim to write highly readable, robust, and clean code that solves actual consumer hurdles.
                    </p>
                  </motion.div>

                  {isMobileBio && (
                    <button
                      onClick={() => setExpandedBio(!expandedBio)}
                      className="text-xs font-bold text-secondary hover:text-white transition-colors flex items-center gap-1.5 focus:outline-none py-1 cursor-pointer"
                    >
                      <span>{expandedBio ? "Read Less" : "Read More"}</span>
                      <motion.span
                        animate={{ rotate: expandedBio ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="inline-block"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.span>
                    </button>
                  )}

                </div>

                {/* Timeline and education */}
                <div className="lg:col-span-6 space-y-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-primary">#</span> Education
                  </h3>

                  <div className="relative pl-6 border-l-2 border-border-glass space-y-8">
                    {[
                      {
                        title: "B.Tech in Electronics and communication",
                        inst: "UIT Rgpv , Bhopal",
                        time: "august 2023 - 2027",
                        grade: "CGPA: 7.3"
                      },
                      {
                        title: "Higher Secondary (12th)",
                        inst: "Shri barfani academy ,Indore",
                        time: "July 2022 - July 2023",
                        grade: "Percentage: 82.4%"
                      },
                      {
                        title: "Secondary Education (10th)",
                        inst: "BVM International School , Nasrullaganj",
                        time: "July 2020 - July 2021",
                        grade: "Percentage: 82.25%"
                      }
                    ].map((edu, idx) => (
                      <div key={idx} className="relative">
                        {/* Glowing point */}
                        <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-dark-bg border-2 border-primary flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        </span>
                        <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start gap-2 xs:gap-4">
                          <div>
                            <h4 className="font-semibold text-white text-base leading-tight">{edu.title}</h4>
                            <p className="text-sm text-gray-400 mt-1">{edu.inst}</p>
                          </div>
                          <span className="text-xs bg-white/5 border border-border-glass text-secondary px-2.5 py-1 rounded-full whitespace-nowrap self-start xs:self-auto">
                            {edu.time.split(" ")[edu.time.split(" ").length - 1]}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-secondary-light mt-1.5">{edu.grade}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {skillGroups.map((group, groupIdx) => (
                  <div key={groupIdx} className="space-y-4 p-5 rounded-xl border border-border-glass bg-white/2">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-2 border-b border-border-glass pb-2">
                      {group.icon}
                      {group.title}
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((skill, skillIdx) => (
                        <motion.div
                          key={skillIdx}
                          whileHover={{ scale: 1.05, borderColor: "rgba(168, 85, 247, 0.4)" }}
                          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-dark-bg/60 border border-border-glass text-gray-300 text-sm hover:text-white transition-colors duration-300"
                        >
                          {skill.icon}
                          <span className="font-medium">{skill.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "certs" && (
              <motion.div
                key="certs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Skill India Hackathon Card */}
                  <div className="md:col-span-2 p-4 xs:p-5 rounded-xl border border-secondary/30 bg-gradient-to-r from-secondary/5 to-primary/5 flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-4 relative overflow-hidden group shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="w-14 h-14 rounded-full bg-secondary/15 flex items-center justify-center text-secondary text-2xl shrink-0">
                      <FaAward />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-secondary uppercase bg-secondary/10 px-2 py-0.5 rounded-full border border-secondary/20 inline-block">Honored Participation</span>
                      <h4 className="text-lg font-bold text-white mt-1">RIFT Hackathon</h4>
                      <p className="text-sm text-gray-400 mt-1">Participated in RIFT, collaborating on algorithmic problem solving and developing rapid application blueprints under rigorous constraints.</p>
                    </div>
                  </div>

                  {/* HackerRank Credentials */}
                  <div className="p-4 xs:p-5 rounded-xl border border-border-glass bg-white/2 hover:border-primary/30 transition-all duration-300 flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xl shrink-0">
                      <FaAward />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">SQL (Basic)</h4>
                      <p className="text-xs text-secondary-light mt-0.5">HackerRank Certification</p>
                      <p className="text-xs text-gray-400 mt-2">Verified proficiency in database queries, relational models, filtering, joins, aggregations, and subqueries.</p>
                    </div>
                  </div>

                  {/* Eduskills Python Full Stack */}
                  <div className="p-4 xs:p-5 rounded-xl border border-border-glass bg-white/2 hover:border-primary/30 transition-all duration-300 flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xl shrink-0">
                      <FaAward />
                    </div>
                    <div>
                      <h4 className="font-bold text-white"> Full Stack</h4>
                      <p className="text-xs text-secondary-light mt-0.5">Apna College Certification</p>
                      <p className="text-xs text-gray-400 mt-2">Comprehensive curriculum specializing in backend structures, databases, and dynamic web application integration.</p>
                    </div>
                  </div>

                  {/* Udemy Course */}
                  <div className="p-4 xs:p-5 rounded-xl border border-border-glass bg-white/2 hover:border-primary/30 transition-all duration-300 flex flex-col xs:flex-row items-center xs:items-start text-center xs:text-left gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xl shrink-0">
                      <FaAward />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Java Basic to Advanced</h4>
                      <p className="text-xs text-secondary-light mt-0.5">Apna College</p>
                      <p className="text-xs text-gray-400 mt-2">Deep dive into java environments, Data structures,algorithms, and complex automation sequences.</p>
                    </div>
                  </div>

                
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
