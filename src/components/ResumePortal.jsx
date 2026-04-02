import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, FileCheck, X, Download, FileText, Image as ImageIcon } from 'lucide-react';

const ResumePortal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [resumeData, setResumeData] = useState({
    title: 'Abhishek_Yadav_Resume.pdf',
    link: '#', // For pre-loaded base64 or URL
    type: 'application/pdf',
    lastUpdated: '2024-03-25'
  });

  const [uploadFile, setUploadFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedResume = localStorage.getItem('portfolio_resume');
    if (savedResume) {
      setResumeData(JSON.parse(savedResume));
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type.includes('pdf') || file.type.includes('image'))) {
      setUploadFile(file);
    }
  };

  const handleUpdateResume = (e) => {
    e.preventDefault();
    if (!uploadFile) return;
    
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const newResume = {
        title: uploadFile.name,
        link: reader.result, // base64 string
        type: uploadFile.type,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      
      setResumeData(newResume);
      localStorage.setItem('portfolio_resume', JSON.stringify(newResume));
      setUploadFile(null);
      setIsProcessing(false);
      setIsOpen(false);
    };
    reader.readAsDataURL(uploadFile);
  };

  return (
    <div id="resume" className="py-20 bg-[var(--bg)] border-y border-[var(--border)]">
      <div className="container">
        <div className="glass-card p-12 max-w-5xl mx-auto flex flex-col md:flex-row gap-12">
          
          <div className="flex-grow w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-gradient">Resume</span></h2>
            <p className="text-[var(--muted)] mb-8">
              Keep your latest professional experience updated and ready for potential employers.
            </p>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-black/5 border border-[var(--border)] mb-8">
              <div className="p-3 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                <FileCheck size={24} />
              </div>
              <div className="flex-grow overflow-hidden">
                 <p className="text-sm font-bold text-[var(--fg)] truncate">{resumeData.title}</p>
                 <p className="text-xs text-[var(--muted-fg)]">Last updated: {resumeData.lastUpdated}</p>
              </div>
              
              <a 
                href={resumeData.link} 
                download={resumeData.title}
                className="btn btn-secondary py-2 px-4 flex items-center gap-2"
              >
                <Download size={16} /> Download
              </a>
            </div>

            <button 
               onClick={() => setIsOpen(true)}
               className="btn btn-primary py-4 px-8 flex items-center justify-center gap-3 w-full sm:w-auto"
             >
               <FileUp size={20} /> Update Resume File
             </button>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <div className="w-full aspect-[1/1.2] rounded-xl overflow-hidden glass border-2 border-[var(--border)] relative bg-black/5 flex items-center justify-center group shadow-md">
              {resumeData.type.includes('image') ? (
                 <img src={resumeData.link} alt="Resume Preview" className="w-full h-full object-cover" />
              ) : resumeData.link !== '#' ? (
                 <iframe src={`${resumeData.link}#toolbar=0`} className="w-full h-full overflow-hidden pointer-events-none" title="Resume Preview"></iframe>
              ) : (
                <div className="text-[var(--muted-fg)] flex flex-col items-center">
                   <FileText size={48} className="mb-4 text-[var(--border)]" />
                   <p className="text-sm font-medium">No preview available</p>
                </div>
              )}
              
              {resumeData.link !== '#' && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <a href={resumeData.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                     View Full Size
                   </a>
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="glass border bg-white relative w-full max-w-md p-8 rounded-2xl shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-[var(--fg)]">Upload New Resume</h3>
                <button onClick={() => setIsOpen(false)} className="text-[var(--muted-fg)] hover:text-[var(--fg)]">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleUpdateResume} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-[var(--muted-fg)] mb-2">Resume File (PDF, PNG, JPG)</label>
                  <div className="relative border-2 border-dashed border-[var(--border)] rounded-xl p-8 flex flex-col items-center justify-center hover:bg-black/5 transition-colors cursor-pointer" onClick={() => document.getElementById('resume-upload').click()}>
                    <input 
                      id="resume-upload"
                      type="file" 
                      accept=".pdf, image/png, image/jpeg"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    {uploadFile ? (
                      <div className="text-center">
                        <FileCheck size={32} className="mx-auto mb-2 text-green-500" />
                        <p className="text-sm font-bold text-[var(--fg)] truncate max-w-[200px]">{uploadFile.name}</p>
                        <p className="text-xs text-[var(--muted-fg)]">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <FileUp size={32} className="mx-auto mb-2 text-[var(--accent)]" />
                        <p className="text-sm font-bold text-[var(--fg)]">Click to browse files</p>
                        <p className="text-xs text-[var(--muted-fg)] mt-1">Files are stored locally in your browser</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={!uploadFile || isProcessing} 
                  className="btn btn-primary w-full py-3"
                >
                   {isProcessing ? 'Processing File...' : 'Save & Preview Resume'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResumePortal;
