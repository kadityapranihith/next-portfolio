"use client";

import { motion } from "framer-motion";
import { FadeIn, SlideIn, StaggerContainer, StaggerItem } from "../MotionWrapper";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)]/10 rounded-full blur-[120px] -z-10 animate-pulse pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <StaggerContainer className="flex flex-col gap-6 relative z-10">
          <StaggerItem>
            <p className="text-[var(--accent)] font-medium tracking-widest text-sm md:text-base glow-text">
              Hello, I'm
            </p>
          </StaggerItem>
          
          <StaggerItem>
            <h1 className="text-5xl md:text-7xl font-bold font-sans text-white leading-tight">
              K ADITYA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-purple-500">
                PRANIHITH
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed border-l-2 border-[var(--accent)] pl-4">
              Applied AI Engineer building AI-powered applications using Python, FastAPI, LLMs, and RAG systems.
            </p>
          </StaggerItem>

          <StaggerItem>
            <motion.div className="flex gap-4 mt-6">
              <a href="#contact" className="px-8 py-3 bg-[var(--accent)] text-black font-bold rounded-full hover:shadow-[0_0_20px_var(--accent-glow)] transition-all">
                Contact me
              </a>
              <a href="#projects" className="px-8 py-3 border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-all">
                View Work
              </a>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>

        <SlideIn direction="right" delay={0.3} className="relative hidden md:block z-10">
          <div className="relative w-full aspect-square max-w-[500px] mx-auto group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)] to-purple-500 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-50 blur-lg" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)] to-purple-500 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-20" />
            <div className="relative w-full h-full glass rounded-2xl overflow-hidden border border-white/10 z-10 p-2">
              <img 
                src="/assets/cyan2.png" 
                alt="Aditya - AI Engineer" 
                className="w-full h-full object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Floating tech bits */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 glass rounded-xl z-20 flex items-center justify-center border-t border-l border-white/20"
            >
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" className="w-12 h-12" alt="Python" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 w-20 h-20 glass rounded-full z-20 flex items-center justify-center border-b border-r border-[var(--accent)]/30"
            >
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" className="w-10 h-10" alt="TF" />
            </motion.div>
          </div>
        </SlideIn>
      </div>
    </section>
  );
}
