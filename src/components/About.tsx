"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, Star } from "lucide-react";
import { personalInfo, education, stats } from "@/lib/data";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";

const statIcons: Record<string, React.ReactNode> = {
  code: <SiLeetcode size={22} className="text-orange-500" />,
  terminal: <SiGeeksforgeeks size={22} className="text-green-500" />,
  star: <Star size={22} className="text-yellow-500" />,
  layers: <BookOpen size={22} className="text-blue-500" />,
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50 dark:bg-[#060612]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Get To Know Me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left – Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass-card rounded-2xl p-8 mb-6 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Who am I?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-4">
                {personalInfo.bio}
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                I&apos;ve completed internships in both full-stack development
                and data analytics, and I actively participate in hackathons
                like <span className="text-blue-400 font-medium">SIH 2024</span>{" "}
                and{" "}
                <span className="text-blue-400 font-medium">Adobe Hackathon 2025</span>.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl p-5 text-center shadow-md hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <div className="flex justify-center mb-2">
                    {statIcons[stat.icon]}
                  </div>
                  <div className="text-2xl font-black gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right – Education */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <GraduationCap className="text-blue-500" size={24} />
              Education
            </h3>

            <div className="space-y-5">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="relative pl-6 border-l-2 border-blue-500/30"
                >
                  <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg" />
                  <div className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow">
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">
                      {edu.period}
                    </p>
                    <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1">
                      {edu.institution}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {edu.degree}
                    </p>
                    <span className="mt-2 inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold">
                      {edu.grade}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
