import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-[var(--bg)] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Get in <span className="text-gradient">Touch</span></h2>
            <p className="text-[var(--muted)] text-lg mb-12 max-w-md">
              I'm always open to new opportunities, collaborations, or just a friendly chat about technology.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-black/5 border border-[var(--border)] group-hover:border-[var(--accent)] transition-colors">
                  <Mail className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Email Me</p>
                  <a href="mailto:abhiyadav465312@gmail.com" className="text-xl font-medium hover:text-[var(--accent)] transition-colors">
                    abhiyadav465312@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-black/5 border border-[var(--border)] group-hover:border-[var(--accent)] transition-colors">
                  <MessageSquare className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Message Me</p>
                  <p className="text-xl font-medium">+91 9369402717</p>
                </div>
              </div>
            </div>
            
            <div className="mt-16">
              <p className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-6">Socials</p>
              <div className="flex gap-4">
                {[
                  { icon: <Github size={20} />, href: 'https://github.com/Abhi3620cs27' },
                  { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/abhishekyadav' },
                  { icon: <Twitter size={20} />, href: '#' },
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href}
                    className="w-12 h-12 rounded-xl glass border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all hover:-translate-y-1"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 relative"
          >
            <form action="https://formsubmit.co/abhiyadav465312@gmail.com" method="POST" className="space-y-6">
              
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_subject" value="New Portfolio Inquiry!" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://abhiyadav465312.github.io/portfolio" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Name</label>
                  <input type="text" name="name" required placeholder="John Doe" className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-4 focus:border-[var(--accent)] outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Email</label>
                  <input type="email" name="email" required placeholder="john@example.com" className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-4 focus:border-[var(--accent)] outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Subject</label>
                <input type="text" name="subject" required placeholder="Project Inquiry" className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-4 focus:border-[var(--accent)] outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)]">Message</label>
                <textarea name="message" required rows="5" placeholder="Tell me about your project..." className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-4 focus:border-[var(--accent)] outline-none transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full py-4 group">
                Send Message <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-150 opacity-10 -translate-y-1/2" />
    </section>
  );
};

export default Contact;
