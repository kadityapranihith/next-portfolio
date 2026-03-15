"use client";

import { Leaf, Link2, MessageSquare, Home, Users, Loader2 } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "../MotionWrapper";

const projects = [
  {
    title: "URL Answers (RAG Assistant)",
    description: "An AI-powered conversational research assistant that uses RAG to extract information from URLs and generate accurate answers.",
    icon: <Link2 className="w-8 h-8" />
  },
  {
    title: "Potato Disease Classification",
    description: "A deep learning system using a CNN to accurately identify potato leaf diseases from images for better crop health.",
    icon: <Leaf className="w-8 h-8" />
  },
  {
    title: "Sentiment Analysis on Alexa Reviews",
    description: "Built an NLP-based sentiment classification system using SMOTE, achieving 95% accuracy with Random Forest, SVM, and Naive Bayes.",
    icon: <MessageSquare className="w-8 h-8" />
  },
  {
    title: "House Price Prediction",
    description: "Developed an ML model to predict house prices using data preprocessing, feature engineering, and a FastAPI deployment.",
    icon: <Home className="w-8 h-8" />
  },
  {
    title: "Celebrity Image Classification",
    description: "Developed an image classification system using face detection and wavelet features, achieving 81% accuracy with Logistic Regression.",
    icon: <Users className="w-8 h-8" />
  },
  {
    title: "Project Loading...",
    description: "Exciting new things are in the works! Currently building my next innovative AI-powered application.",
    icon: <Loader2 className="w-8 h-8 animate-spin" />
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-[var(--accent)]/30 text-[var(--accent)] text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            MY WORK
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">Projects</h2>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <div className="group h-full glass p-8 rounded-2xl border border-white/5 hover:border-[var(--accent)]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,240,255,0.1)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center text-[var(--accent)] mb-6 group-hover:scale-110 group-hover:bg-[var(--accent)]/10 transition-all duration-300">
                  {project.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
