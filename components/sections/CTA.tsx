"use client";

import { motion } from "framer-motion";
import { FadeIn } from "../MotionWrapper";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[600px] h-[600px] bg-[var(--accent)]/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Lets work together on your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-purple-500">
              next project
            </span>
          </h2>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Collaboration is key. Let's join forces and combine our skills to tackle your next project with a powerful synergy that guarantees success.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <motion.a 
            href="https://linkedin.com/in/aditya-pranihith-keerthy" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-10 py-4 bg-[var(--accent)] text-black font-bold text-lg rounded-full hover:shadow-[0_0_30px_var(--accent-glow)] transition-all hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact me
          </motion.a>
        </FadeIn>
      </div>
    </section>
  );
}
