import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Plus, X, ShieldCheck, Trophy, Target, Image as ImageIcon, FileUp, FileCheck } from 'lucide-react';

const Certifications = () => {
  const [certs, setCerts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newCert, setNewCert] = useState({ title: '', issuer: '', date: '' });
  const [uploadFile, setUploadFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedCerts = localStorage.getItem('portfolio_certs');
    if (savedCerts) {
      setCerts(JSON.parse(savedCerts));
    } else {
      setCerts([
        {
          id: 1,
          title: 'Full Stack Web Development',
          issuer: 'Simplilearn',
          date: '2023',
          image: null
        }
      ]);
    }
  }, []);

  // Save to local storage when certs change
  useEffect(() => {
    if (certs.length > 0) {
      localStorage.setItem('portfolio_certs', JSON.stringify(certs));
    }
  }, [certs]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type.includes('image') || file.type.includes('pdf'))) {
      setUploadFile(file);
    }
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!newCert.title || !newCert.issuer || !uploadFile) return;
    
    setIsProcessing(true);
    const reader = new FileReader();
    
    reader.onloadend = () => {
      const cert = {
        id: Date.now(),
        ...newCert,
        type: uploadFile.type,
        image: reader.result // base64
      };
      
      setCerts([cert, ...certs]);
      setNewCert({ title: '', issuer: '', date: '' });
      setUploadFile(null);
      setIsProcessing(false);
      setIsModalOpen(false);
    };
    reader.readAsDataURL(uploadFile);
  };

  const removeCert = (id, e) => {
    e.stopPropagation();
    setCerts(certs.filter(c => c.id !== id));
  };

  const openLightbox = (cert) => {
    if (cert.image) {
      const newWindow = window.open();
      if (newWindow) {
        newWindow.document.write(`<iframe src="${cert.image}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
        newWindow.document.title = cert.title;
      } else {
        // Fallback for popup blockers
        window.location.href = cert.image;
      }
    }
  };

  return (
    <section id="certifications" className="section-padding bg-black/5">
      <div className="container">
        
        {/* Problem Solving Summary Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient flex items-center gap-4">
               Problem Solving <Trophy className="text-[var(--accent)] w-8 h-8" />
            </h2>
            <div className="glass-card p-6 border-l-4 border-[var(--accent)]">
               <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                   <Target size={24} />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-[var(--fg)]">Competitive Programming</h3>
                   <p className="text-sm text-[var(--muted-fg)]">C++ & Algorithmic Specialist</p>
                 </div>
                 <div className="ml-auto text-right">
                    <span className="text-3xl font-bold text-[var(--fg)]">1757</span>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--muted-fg)]">Max Rating</p>
                 </div>
               </div>
               <p className="text-[var(--muted)] leading-relaxed">
                 Focused on algorithmic thinking and efficient problem-solving using C++. 
                 Strong hold on Data Structures, Algorithms, and Mathematical logic.
               </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                Certifications <Award className="text-[var(--accent)] w-6 h-6" />
              </h2>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-secondary py-1.5 px-3 flex items-center gap-2 group"
              >
                <Plus size={16} className="group-hover:rotate-90 transition-transform" /> Add New
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                {certs.map((cert) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onClick={() => openLightbox(cert)}
                    className={`glass p-4 rounded-xl flex items-center gap-4 group relative transition-all ${cert.image ? 'cursor-pointer hover:border-[var(--accent)]' : ''}`}
                  >
                    {/* Thumbnail Preview */}
                    <div className="w-16 h-12 rounded-md overflow-hidden bg-black/5 flex items-center justify-center border border-[var(--border)] flex-shrink-0">
                      {cert.image ? (
                        cert.type?.includes('pdf') ? (
                          <div className="text-[var(--accent)] text-xs font-bold flex flex-col items-center"><span>PDF</span></div>
                        ) : (
                          <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                        )
                      ) : (
                        <ShieldCheck size={20} className="text-[var(--accent)]" />
                      )}
                    </div>

                    <div className="flex-grow overflow-hidden">
                      <h4 className="font-bold text-[var(--fg)] text-sm truncate">{cert.title}</h4>
                      <p className="text-xs text-[var(--muted-fg)] truncate">{cert.issuer} • {cert.date}</p>
                    </div>

                    <div className="flex items-center">
                      <button 
                        onClick={(e) => removeCert(cert.id, e)}
                        className="p-2 text-red-500/50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white hover:bg-red-50 rounded-lg shadow-sm border border-[var(--border)]"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {certs.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-[var(--border)] rounded-xl opacity-40">
                  <p className="text-[var(--fg)]">No certifications uploaded yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Upload Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={() => setIsModalOpen(false)}
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                className="glass border bg-white relative w-full max-w-md p-8 rounded-2xl shadow-2xl"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-[var(--fg)]">Add Certificate</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-[var(--muted-fg)] hover:text-[var(--fg)]">
                    <X size={20} />
                  </button>
                </div>
                
                <form onSubmit={handleAddCert} className="space-y-4">
                  
                  {/* File Upload Area */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-2">Certificate File (Img/PDF)</label>
                    <div className="relative border-2 border-dashed border-[var(--border)] rounded-xl p-6 flex flex-col items-center justify-center hover:bg-black/5 transition-colors cursor-pointer" onClick={() => document.getElementById('cert-upload').click()}>
                      <input 
                        id="cert-upload" type="file" accept=".pdf, image/png, image/jpeg" className="hidden"
                        onChange={handleFileChange}
                      />
                      {uploadFile ? (
                        <div className="text-center">
                          <FileCheck size={24} className="mx-auto mb-2 text-green-500" />
                          <p className="text-xs font-bold text-[var(--fg)] truncate max-w-[200px]">{uploadFile.name}</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <ImageIcon size={24} className="mx-auto mb-2 text-[var(--accent)]" />
                          <p className="text-xs font-bold text-[var(--fg)]">Click to browse files</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-1">Title</label>
                    <input 
                      type="text" placeholder="e.g. Master in Web Dev"
                      className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-2.5 text-[var(--fg)] focus:border-[var(--accent)] outline-none transition-colors"
                      value={newCert.title} onChange={(e) => setNewCert({...newCert, title: e.target.value})} required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-1">Issuer</label>
                      <input 
                        type="text" placeholder="e.g. Google"
                        className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-2.5 text-[var(--fg)] focus:border-[var(--accent)] outline-none transition-colors"
                        value={newCert.issuer} onChange={(e) => setNewCert({...newCert, issuer: e.target.value})} required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-1">Year</label>
                      <input 
                        type="text" placeholder="e.g. 2024"
                        className="w-full bg-black/5 border border-[var(--border)] rounded-lg p-2.5 text-[var(--fg)] focus:border-[var(--accent)] outline-none transition-colors"
                        value={newCert.date} onChange={(e) => setNewCert({...newCert, date: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <button type="submit" disabled={!uploadFile || isProcessing} className="btn btn-primary w-full py-3 mt-4">
                     {isProcessing ? 'Processing...' : 'Add to Portfolio'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certifications;
