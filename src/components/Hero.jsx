import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Download, Mail } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-[var(--accent)] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-cyan-500 rounded-full blur-[150px] opacity-10 pointer-events-none" />
      
      <div className="container relative z-10">
        <motion.div 
          className="max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 py-2.5 px-6 rounded-full border-2 border-[var(--accent)] text-sm md:text-base font-bold text-[var(--accent)] mb-8 bg-indigo-50/50 shadow-md hover:scale-105 transition-transform cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Open for New Opportunities
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 text-[var(--fg)]">
            Hi, I'm <br className="hidden sm:block" />Abhishek Yadav<span className="text-[var(--accent)]">.</span>
          </h1>
          
          <div className="text-xl md:text-3xl font-medium mb-6 text-[var(--muted)] flex flex-wrap gap-2 items-center min-h-[40px]">
            <span>I am a </span>
            <TypeAnimation
              sequence={[
                'Software Engineer',
                2000,
                'Problem Solver',
                2000,
                'Data Science Enthusiast',
                2000,
                'Machine Learning Enthusiast',
                2000
              ]}
              wrapper="span"
              speed={50}
              className="text-[var(--accent)] font-bold border-b-2 border-[var(--accent)]"
              repeat={Infinity}
            />
          </div>
          
          <p className="text-lg md:text-xl text-[var(--muted-fg)] leading-relaxed max-w-2xl mb-10">
            Building scalable software and solving complex problems with code and data. I create meaningful digital experiences centered around performance and elegant design.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a href="#projects" className="btn btn-primary w-full sm:w-auto py-3 px-8 text-base">
              View Projects
            </a>
            <a href="#resume" className="btn btn-secondary w-full sm:w-auto py-3 px-8 text-base flex justify-center items-center gap-2">
              <Download size={16} /> Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
