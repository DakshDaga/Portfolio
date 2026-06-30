import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from '@/components/layouts/Navbar';
import { Footer } from '@/components/layouts/Footer';
import { CustomCursor } from '@/components/layouts/CustomCursor';
import { ScrollProgress } from '@/components/layouts/ScrollProgress';
import { ResumeModal } from '@/components/layouts/ResumeModal';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { EngineeringToolkit } from '@/components/sections/EngineeringToolkit';
import { ProofOfWork } from '@/components/sections/ProofOfWork';
import { ContactSection } from '@/components/sections/ContactSection';
import { useTheme } from '@/hooks/useTheme';
import { useReducedMotion } from '@/hooks/useMouse';
import { cn } from '@/utils';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion
    });

    const animate = (time) => {
      lenis.raf(time);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    return () => lenis.destroy();
  }, [reducedMotion]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        setResumeOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <div
        className={cn(
          'min-h-screen bg-background text-text-primary'
        )}
        data-theme={resolvedTheme}>
        
          {/* Global UI */}
          <CustomCursor />
          <ScrollProgress />

          {/* Navbar */}
          <Navbar
          onOpenResume={() => setResumeOpen(true)} />
        

          {/* Main content */}
          <main id="main-content">
            <HeroSection
            onViewProducts={() => {}}
            onOpenResume={() => setResumeOpen(true)} />
          
            <ProductsSection />
            <EngineeringToolkit />
            <ProofOfWork />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* Resume Modal */}
          <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)} />
        
        </div>
    </>);

}