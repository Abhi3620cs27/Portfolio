import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import ResumePortal from './components/ResumePortal'
import Contact from './components/Contact'

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence for splash screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] bg-[var(--bg)] flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [0.9, 1.1, 1], opacity: [0.5, 1, 1] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
            className="w-24 h-24 rounded-2xl bg-[var(--accent)] flex items-center justify-center text-white font-bold text-4xl shadow-xl"
          >
            AY.
          </motion.div>
        </motion.div>
      ) : (
        <motion.main
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-[var(--bg)] text-[var(--fg)] min-h-screen relative"
        >
          {/* Background Mesh */}
          <div className="bg-mesh"></div>

          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <ResumePortal />
          <Contact />
          <footer className="py-12 border-t border-[var(--border)] text-center text-[var(--muted-fg)] text-sm glass relative z-10 w-full">
            <div className="container">
              <p>© 2024 Abhishek Yadav. Built with premium aesthetics and modern engineering.</p>
            </div>
          </footer>
        </motion.main>
      )}
    </AnimatePresence>
  )
}

export default App
