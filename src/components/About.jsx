import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpeg';

const About = () => {
  return (
    <section id="about" className="section-padding bg-[var(--bg)]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl mb-6">About Me</h2>
            <div className="space-y-6 text-[var(--muted)] text-lg leading-relaxed">
              <p>
                I'm a Computer Science Engineering student at IILM University, Greater Noida, 
                with a deep-seated passion for Software Engineering and solving complex problems.
              </p>
              <p>
                My focus is at the intersection of scalable software development and Data Science. 
                I'm interested in building systems that aren't just functional, but also intelligent 
                and data-driven.
              </p>
              <p>
                When I'm not coding, I'm usually diving deep into algorithmic challenges or 
                exploring the latest advancements in Machine Learning.
              </p>
            </div>
            
            <div className="mt-8 flex gap-8">
              <div>
                <h4 className="text-2xl font-bold text-[var(--fg)]">10+</h4>
                <p className="text-sm text-[var(--muted-fg)]">Projects Completed</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[var(--fg)]">1757</h4>
                <p className="text-sm text-[var(--muted-fg)]">Max Rating CP</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[var(--fg)]">5+</h4>
                <p className="text-sm text-[var(--muted-fg)]">Happy Clients</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden glass border-2 border-[var(--border)] group">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-transparent opacity-10 group-hover:opacity-20 transition-opacity" />
              <div className="w-full h-full flex flex-col items-center justify-center text-[var(--muted-fg)] relative z-10 bg-black/5">
                 <img 
                   src={profileImg} 
                   alt="Abhishek Yadav" 
                   className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                   height="400"
                   width="400"
                 />
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[var(--accent)] rounded-full blur-80 opacity-20" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-500 rounded-full blur-100 opacity-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
