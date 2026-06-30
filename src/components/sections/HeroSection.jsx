import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FileText, Mail, Github, Linkedin, Code2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useReducedMotion } from '@/hooks/useMouse';
import { cn } from '@/utils';

const ROLES = [
'Full Stack Developer',
'AI Engineer',
'MERN Stack Developer',
'Frontend Developer',
'Backend Developer',
'Software Engineer',
'Prompt Engineer',
'Data Science Enthusiast',
'Problem Solver',
'Product Builder'];


// Removed floating cards and avatar

function AnimatedRoles() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="h-[1.3em] overflow-hidden relative"
      aria-live="polite"
      aria-label={`Currently showing role: ${ROLES[index]}`}>
      
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          className="absolute inset-0 text-accent font-semibold"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -24, filter: 'blur(8px)' }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}>
          
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>);

}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
};

export function HeroSection({ onViewProducts, onOpenResume }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    onViewProducts();
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      aria-label="Hero — Introduction">
      
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

      {/* Gradient blobs */}
      <div aria-hidden="true">
        <div
          className="gradient-blob w-[500px] h-[500px] top-[-100px] left-[-100px]"
          style={{ background: '#00e676' }} />
        
        <div
          className="gradient-blob w-[400px] h-[400px] bottom-[-50px] right-[-50px]"
          style={{ background: '#4285F4', animationDelay: '4s' }} />
        
      </div>

      {/* Main Content */}
      <div className="container-width relative z-10 pt-20 lg:pt-0">
        <div className="flex flex-col items-center justify-center text-center min-h-[calc(100svh-80px)] max-w-3xl mx-auto">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center justify-center">

            {/* Greeting & Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-4 tracking-tight">
              Hi, I'm <span className="text-accent">Daksh Daga</span>
            </motion.h1>

            {/* Static Roles */}
            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
              Engineer. Designer. Builder.
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-body text-[var(--text-secondary)] max-w-[600px] leading-relaxed mb-10">
              I build full-stack products that solve real problems—combining intuitive user experiences, scalable backend systems, and AI where it genuinely adds value.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mb-10">
              <Button
                variant="secondary"
                className="rounded-full px-6 py-2.5 bg-transparent border border-[var(--border)] hover:bg-[var(--surface)] text-[var(--text-primary)] text-sm font-semibold transition-colors"
                onClick={onOpenResume}
                aria-label="Download CV"
                id="hero-view-resume">
                Download CV
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center justify-center gap-4">
              {[
                { icon: Github, href: 'https://github.com/DakshDaga', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/dakshdaga/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:dagar%D0%BAdaksh@gmail.com', label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    'h-11 w-11 rounded-full border border-[var(--border)]',
                    'flex items-center justify-center',
                    'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                    'hover:bg-[var(--surface)] transition-all duration-200 bg-transparent'
                  )}>
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <AnimatePresence>
        {!scrolled &&
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          aria-hidden="true">
          
            <span className="text-caption text-[var(--text-muted)]">Scroll to explore</span>
            <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            
              <ChevronDown size={18} className="text-[var(--text-muted)]" />
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}