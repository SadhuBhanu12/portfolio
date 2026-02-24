"use client";

import { Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import { personalInfo } from "@/lib/data";
import { motion } from "framer-motion";

const socials = [
  { icon: <Github size={18} />, href: personalInfo.github, label: "GitHub" },
  { icon: <Linkedin size={18} />, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: <SiLeetcode size={18} />, href: personalInfo.leetcode, label: "LeetCode" },
  { icon: <SiGeeksforgeeks size={18} />, href: personalInfo.gfg, label: "GFG" },
  { icon: <SiHackerrank size={18} />, href: personalInfo.hackerrank, label: "HackerRank" },
  { icon: <Mail size={18} />, href: `mailto:${personalInfo.email}`, label: "Email" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-[#060612] border-t border-gray-200 dark:border-gray-800 pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top */}
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="font-black text-lg gradient-text">
                Sadhu Bhanu Prasad
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
              B.Tech CSE · Full Stack Developer · AI Enthusiast ·
              Cloud Engineer. Based in Hyderabad, India.
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm uppercase tracking-wide">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-500 hover:border-blue-400 transition-all shadow-sm"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} Sadhu Bhanu Prasad. All rights
            reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with <Heart size={12} className="text-red-500 fill-red-500" />{" "}
            using Next.js · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
