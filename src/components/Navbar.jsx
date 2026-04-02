import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Resume', href: '#resume' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // ScrollSpy Logic
      const sections = navLinks.map(link => link.href.substring(1));
      
      let currentSection = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is near the top of the viewport
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-100 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center relative">
        
        {/* AY Logo */}
        <a href="#" className="flex items-center group">
           <div className="w-10 h-10 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
             AY
           </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative ${isActive ? 'text-[var(--accent)]' : 'text-[var(--muted-fg)] hover:text-[var(--fg)]'}`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://github.com/Abhi3620cs27" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-black/5 hover:bg-black/10 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"><Github size={20} /></a>
          <a href="#contact" className="btn btn-primary py-2 px-6 shadow-md hover:shadow-lg transition-all">Contact Me</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-[var(--fg)] p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-[var(--border)] overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`block py-2 text-lg font-medium ${isActive ? 'text-[var(--accent)] font-bold' : 'text-[var(--muted-fg)]'}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="flex items-center gap-4 py-2 border-t border-[var(--border)] mt-2 pt-4">
                <a href="#contact" className="btn btn-primary w-full py-3" onClick={() => setIsOpen(false)}>Contact Me</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
