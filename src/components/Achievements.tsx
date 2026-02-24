"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import { certifications, achievements } from "@/lib/data";

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="achievements"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50 dark:bg-[#060612]"
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest mb-3 block">
            Recognition
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">
            Achievements &amp;{" "}
            <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Award className="text-yellow-500" size={22} />
              Hackathons &amp; Badges
            </h3>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl p-5 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-gradient-to-br ${ach.color} shadow-lg`}
                  >
                    {ach.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                      {ach.title}
                    </h4>
                    <p className="text-xs text-blue-500 font-medium mb-1">
                      {ach.platform}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications + Coding Profiles */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="text-blue-500">📜</span>
              Certifications
            </h3>
            <div className="space-y-4 mb-8">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-4 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl p-5 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all group"
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                  >
                    {cert.title.split(" ")[2]}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <ExternalLink size={16} />
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Coding Profiles */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="text-green-500">💻</span>
              Coding Profiles
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  name: "LeetCode",
                  stat: "300+",
                  sub: "Problems",
                  color: "from-orange-500 to-yellow-500",
                  href: "https://leetcode.com/Bhanuprasad1212",
                },
                {
                  name: "GFG",
                  stat: "250+",
                  sub: "Problems",
                  color: "from-green-500 to-emerald-500",
                  href: "https://auth.geeksforgeeks.org/user/bhanu1234",
                },
                {
                  name: "HackerRank",
                  stat: "4★",
                  sub: "Gold Badges",
                  color: "from-teal-500 to-cyan-500",
                  href: "https://www.hackerrank.com/bhanuprasad_s246",
                },
              ].map((profile, i) => (
                <motion.a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className={`rounded-2xl p-3 sm:p-4 bg-gradient-to-br ${profile.color} text-center text-white shadow-lg`}
                >
                  <div className="text-xl sm:text-2xl font-black">{profile.stat}</div>
                  <div className="text-[10px] sm:text-xs opacity-90 font-medium">
                    {profile.sub}
                  </div>
                  <div className="text-[10px] sm:text-xs opacity-75 mt-1">{profile.name}</div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
