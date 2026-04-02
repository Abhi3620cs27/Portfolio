import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Terminal, Database, Code, Globe, Lock } from 'lucide-react';

const projects = [
  {
    title: 'BuyBlink',
    description: 'A modern eco-friendly e-commerce platform promoting sustainable products with a scalable MERN backend and clean UI.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    icon: <Globe size={24} className="text-[var(--accent)]" />,
    live: 'https://buy-blink.vercel.app/',
    github: '#',
    featured: true
  },
  {
    title: 'Pulse AI',
    description: 'A project focused on predictive analytics and machine learning models for real-world data processing.',
    tech: ['Python', 'Scikit-learn', 'Pandas'],
    icon: <Database size={24} className="text-[var(--accent)]" />,
    live: '#',
    github: '#',
    featured: false
  },
  {
    title: 'Full-Stack Dashboard',
    description: 'Enterprise-grade analytics dashboard with real-time data visualization and secure user authentication.',
    tech: ['React', 'Firebase', 'Chart.js'],
    icon: <Code size={24} className="text-[var(--accent)]" />,
    live: '#',
    github: '#',
    featured: false
  },
  {
    title: 'Upcoming AI Project',
    description: 'Advanced deep learning architecture leveraging transformer networks for natural language generation and real-time context analysis.',
    tech: ['PyTorch', 'Hugging Face', 'FastAPI'],
    icon: <Lock size={24} className="text-[var(--muted)]" />,
    live: '#',
    github: '#',
    featured: false,
    comingSoon: true
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-black/5 relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Featured <span className="text-gradient">Work</span></h2>
          <p className="text-[var(--muted)] text-lg">
            Building scalable software and solving complex problems with code and data.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, rotate: project.comingSoon ? 0 : 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
              className={`glass-card p-8 group flex flex-col h-full relative ${project.featured ? 'md:col-span-2 lg:col-span-1 bg-[var(--bg)] shadow-md' : ''} ${project.comingSoon ? 'opacity-80 grayscale-[20%]' : ''}`}
            >
              {project.comingSoon && (
                <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-yellow-200">
                  Coming Soon
                </div>
              )}
              
              <div className="mb-6 p-4 rounded-2xl bg-black/5 border border-[var(--border)] w-fit group-hover:scale-110 transition-transform">
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-[var(--fg)]">{project.title}</h3>
              <p className="text-[var(--muted)] mb-8 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-[var(--muted-fg)] px-2 py-1 rounded bg-black/5 border border-[var(--border)]">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-6 mt-auto pt-6 border-t border-[var(--border)]">
                {project.comingSoon ? (
                  <span className="text-sm font-semibold text-[var(--muted-fg)]">In active development...</span>
                ) : (
                  <>
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-[var(--muted-fg)] hover:text-[var(--accent)] transition-colors">
                      <Github size={18} /> Code
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-[var(--muted-fg)] hover:text-[var(--accent)] transition-colors ml-auto">
                       Live Demo <ExternalLink size={18} />
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
