import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Maximize2, Printer, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils';


export function ResumeModal({ isOpen, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/DakshDaga_resume.pdf';
    link.download = 'DakshDaga_Resume.pdf';
    link.click();
  };

  const handlePrint = () => {
    const iframe = document.getElementById('resume-iframe');
    iframe?.contentWindow?.print();
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: 'Daksh Daga — Resume',
        url: window.location.href
      });
    } catch {
      // Fallback: copy link
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <AnimatePresence>
      {isOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          aria-hidden="true" />
        

          {/* Modal */}
          <motion.div
          className={cn(
            'fixed inset-4 md:inset-8 lg:inset-12 z-modal',
            'bg-[var(--card)] border border-[var(--border)] rounded-container',
            'flex flex-col overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)]'
          )}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Resume viewer">
          
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div>
                <h2 className="font-semibold text-[var(--text-primary)] text-sm">
                  Daksh Daga — Resume
                </h2>
                <p className="text-xs text-[var(--text-muted)]">Full Stack Developer & AI Engineer</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                variant="secondary"
                size="sm"
                leftIcon={<Download size={14} />}
                onClick={handleDownload}
                aria-label="Download resume PDF"
                id="resume-download">
                
                  Download
                </Button>
                <button
                onClick={handlePrint}
                className={cn(
                  'h-9 w-9 rounded-lg border border-[var(--border)]',
                  'flex items-center justify-center',
                  'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  'hover:bg-[var(--surface)] transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
                )}
                aria-label="Print resume"
                title="Print">
                
                  <Printer size={15} aria-hidden="true" />
                </button>
                <button
                onClick={handleShare}
                className={cn(
                  'h-9 w-9 rounded-lg border border-[var(--border)]',
                  'flex items-center justify-center',
                  'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  'hover:bg-[var(--surface)] transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
                )}
                aria-label="Share resume link"
                title="Share">
                
                  <Share2 size={15} aria-hidden="true" />
                </button>
                <button
                onClick={onClose}
                className={cn(
                  'h-9 w-9 rounded-lg border border-[var(--border)]',
                  'flex items-center justify-center',
                  'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  'hover:bg-[var(--surface)] transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
                )}
                aria-label="Close resume viewer (Escape)"
                title="Close (Esc)">
                
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 bg-[var(--surface)] overflow-hidden">
              <iframe
              id="resume-iframe"
              src="/DakshDaga_resume.pdf"
              className="w-full h-full"
              title="Daksh Daga Resume PDF"
              aria-label="Resume document" />
            
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}