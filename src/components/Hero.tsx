"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import { personalInfo } from "@/lib/data";

const socialLinks = [
  {
    icon: <Github size={20} />,
    href: personalInfo.github,
    label: "GitHub",
    color: "hover:text-gray-900 dark:hover:text-white",
  },
  {
    icon: <Linkedin size={20} />,
    href: personalInfo.linkedin,
    label: "LinkedIn",
    color: "hover:text-blue-600",
  },
  {
    icon: <SiLeetcode size={20} />,
    href: personalInfo.leetcode,
    label: "LeetCode",
    color: "hover:text-orange-500",
  },
  {
    icon: <SiGeeksforgeeks size={20} />,
    href: personalInfo.gfg,
    label: "GeeksforGeeks",
    color: "hover:text-green-500",
  },
  {
    icon: <SiHackerrank size={20} />,
    href: personalInfo.hackerrank,
    label: "HackerRank",
    color: "hover:text-emerald-500",
  },
  {
    icon: <Mail size={20} />,
    href: `mailto:${personalInfo.email}`,
    label: "Email",
    color: "hover:text-red-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-20"
    >
      {/* Animated glowing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-500/08 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <MapPin size={14} />
            {personalInfo.location} · Open to Opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-black mb-4 leading-tight"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Bhanu Prasad</span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-400 mb-6 h-8 sm:h-10"
        >
          <TypeAnimation
            sequence={[
              "Full Stack Developer", 2000,
              "AI / ML Enthusiast", 2000,
              "Cloud Engineer", 2000,
              "Problem Solver 🔥", 2000,
              "Open Source Contributor", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-blue-400"
          />
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={itemVariants}
          className="text-gray-500 dark:text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed px-2"
        >
          B.Tech CSE student at{" "}
          <span className="text-blue-400 font-medium">
            Institute of Aeronautical Engineering
          </span>{" "}
          · CGPA{" "}
          <span className="text-violet-400 font-bold">9.05</span> · Building
          AI-powered, cloud-native apps that solve real-world problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 w-full sm:w-auto"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-lg hover:shadow-blue-500/40 transition-shadow w-full sm:w-auto"
          >
            View Projects
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </motion.a>

          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border-2 border-blue-500/40 text-blue-400 font-semibold hover:bg-blue-500/10 transition-colors w-full sm:w-auto"
          >
            <Download size={18} />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 flex-wrap px-4"
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className={`w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 ${link.color} hover:bg-gray-200 dark:hover:bg-gray-700 hover:shadow-lg transition-all`}
              title={link.label}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 text-xs"
      >
        <span>Scroll down</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500/50 to-transparent rounded-full" />
      </motion.div>
    </section>
  );
}
