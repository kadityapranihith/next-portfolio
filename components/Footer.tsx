"use client";

import { motion } from "framer-motion";
import { Brain, Mail, Linkedin, Github, Instagram } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: <Mail className="w-5 h-5" />, href: "mailto:pranihithaditya@gmail.com" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/aditya-pranihith-keerthy" },
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/kadityapranihith" },
    { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/aditya_pranihith/" },
  ];

  return (
    <footer className="border-t border-white/10 bg-black/50 py-12 backdrop-blur-sm relative z-10" id="contact">
      {/* Top light accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-glow)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <Brain className="w-6 h-6 text-[var(--accent)]" />
          <span className="text-xl font-bold tracking-wider text-white">ADITYA</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-4"
        >
          {socialLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-[var(--accent)] hover:border-[var(--accent)] hover:glow-box transition-all group"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-gray-500 text-sm"
        >
          &copy; {new Date().getFullYear()} K. Aditya Pranihith. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}
