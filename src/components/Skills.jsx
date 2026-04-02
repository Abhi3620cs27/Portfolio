import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Terminal, Cpu, FileJson } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <Terminal className="w-6 h-6" />,
      skills: ['C++', 'Java', 'Python', 'JavaScript']
    },
    {
      title: 'Web Development',
      icon: <Layout className="w-6 h-6" />,
      skills: ['HTML', 'CSS', 'Tailwind CSS', 'React', 'Node.js', 'Express.js']
    },
    {
      title: 'Databases',
      icon: <Database className="w-6 h-6" />,
      skills: ['SQL', 'MongoDB']
    },
    {
      title: 'Core Concepts',
      icon: <Code2 className="w-6 h-6" />,
      skills: ['Data Structures & Algorithms', 'Object Oriented Programming', 'Problem Solving']
    },
    {
      title: 'Tools',
      icon: <Cpu className="w-6 h-6" />,
      skills: ['Git', 'GitHub', 'VS Code']
    },
    {
      title: 'Data Science',
      icon: <FileJson className="w-6 h-6" />,
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn']
    }
  ];

  return (
    <section id="skills" className="section-padding bg-[var(--bg)]">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl mb-4 font-bold text-gradient">Skills & Technologies</h2>
          <p className="text-[var(--muted-fg)] text-lg">My diverse technical toolkit across software engineering and data science.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2 rounded-lg bg-black/5 border border-[var(--border)] text-[var(--accent)]">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 text-sm rounded-full bg-black/5 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
