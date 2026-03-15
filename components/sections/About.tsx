"use client";

import { motion } from "framer-motion";
import { FadeIn, SlideIn } from "../MotionWrapper";

export default function About() {
  const skills = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", invert: false },
    { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", invert: false },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", invert: false },
    { name: "LangChain", icon: "https://avatars.githubusercontent.com/u/126733545?s=200&v=4", invert: false },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invert: true }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        
        <div className="md:col-span-5 order-2 md:order-1 relative">
          <SlideIn direction="left">
            <div className="relative w-full aspect-[4/5] max-w-[400px] mx-auto group">
              <div className="absolute inset-0 border-2 border-[var(--accent)] rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500 opacity-50" />
              <div className="relative w-full h-full glass rounded-lg overflow-hidden z-10 border border-white/10">
                <img 
                  src="/assets/cyan1.png" 
                  alt="About Aditya" 
                  className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                />
              </div>
            </div>
          </SlideIn>
        </div>

        <div className="md:col-span-7 order-1 md:order-2">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-[var(--accent)]/30 text-[var(--accent)] text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              ABOUT ME
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Who Am I
            </h2>
            
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                I am a passion-driven and enthusiastic Computer Science student specializing in Artificial Intelligence and Machine Learning at VIT, with a strong interest in building impactful technology and product-oriented AI solutions.
              </p>
              <p>
                My core strengths lie in Machine Learning, Deep Learning, Natural Language Processing, and Generative AI, complemented by backend development for scalable systems. I focus on designing intelligent systems and building reliable backend architectures.
              </p>
              <p>
                As a builder at heart, I am motivated by the process of creating and iterating on technology to deliver meaningful and impactful solutions.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-white font-medium mb-4 text-lg border-b border-white/10 pb-2 inline-block">Core Technologies</h3>
              <div className="flex flex-wrap gap-4 mt-4">
                {skills.map((skill, index) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 glass px-4 py-2 rounded-lg border border-white/5 hover:border-[var(--accent)]/50 transition-colors"
                  >
                    <img src={skill.icon} alt={skill.name} className={`w-5 h-5 object-contain ${skill.invert ? "filter invert" : ""}`} />
                    <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
