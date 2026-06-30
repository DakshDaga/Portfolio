import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, FileText } from 'lucide-react';
import { cn } from '@/utils';
import { useScroll } from '@/hooks/useScroll';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';

const NAV_ITEMS = [
  { id: 'products', label: 'Projects', href: '#products' },
  { id: 'toolkit', label: 'Engineering Toolkit', href: '#toolkit' },
  { id: 'proof', label: 'Proof of Work', href: '#proof' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

export function Navbar({ onOpenResume }) {
  const { scrollY, scrollDirection, isAtTop } = useScroll();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const isHidden = scrollDirection === 'down' && scrollY > 200 && !mobileOpen;

  // Active section tracking (optimized)
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => ({
      id: item.id,
      el: document.getElementById(item.id)
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    sections.forEach(({ el }) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (scrollY > 100) setMobileOpen(false);
  }, [scrollY]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-navbar',
          'transition-colors duration-500 ease-out',
          !isAtTop && 'glass border-b border-[var(--border)]',
          isAtTop && 'bg-transparent'
        )}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        role="banner">
        
        <div className="container-width">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a
              href="#"
              className="text-[var(--text-primary)] font-bold text-lg tracking-tight hover:text-accent transition-colors duration-300"
              aria-label="Daksh Daga — Home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}>
              <span className="text-accent">D</span>
              <span className="hidden sm:inline">aksh</span>
              <span className="text-[var(--text-muted)] hidden sm:inline"> Daga</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={cn(
                    'relative px-3 py-2 text-sm transition-colors duration-200 rounded-lg',
                    activeSection === item.id ?
                      'text-[var(--text-primary)] font-medium' :
                      'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                  aria-current={activeSection === item.id ? 'page' : undefined}>
                  
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent rounded-full"
                      initial={false}
                      transition={{ type: 'spring', bounce: 0, duration: 0.3 }} 
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  'h-9 w-9 rounded-lg border border-[var(--border)]',
                  'flex items-center justify-center',
                  'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  'hover:bg-[var(--surface)] transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
                )}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme (T)`}
                title="Toggle theme (T)">
                
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={resolvedTheme}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}>
                    {resolvedTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.div>
                </AnimatePresence>
              </button>

              {/* Resume */}
              <Button
                variant="secondary"
                size="sm"
                onClick={onOpenResume}
                leftIcon={<FileText size={14} />}
                className="hidden sm:inline-flex"
                aria-label="View resume">
                Resume
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                className={cn(
                  'lg:hidden h-9 w-9 rounded-lg border border-[var(--border)]',
                  'flex items-center justify-center',
                  'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  'hover:bg-[var(--surface)] transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu">
                
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}>
                    {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 z-[990] lg:hidden glass border-b border-[var(--border)]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            role="navigation"
            aria-label="Mobile navigation">
            
            <div className="container-width py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={cn(
                    'py-3 px-4 rounded-lg text-sm transition-colors duration-200',
                    activeSection === item.id ?
                      'bg-[var(--accent-subtle)] text-accent font-medium' :
                      'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)]'
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  aria-current={activeSection === item.id ? 'page' : undefined}>
                  {item.label}
                </motion.a>
              ))}
              <div className="flex mt-3 pt-3 border-t border-[var(--border)]">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onOpenResume();
                    setMobileOpen(false);
                  }}
                  leftIcon={<FileText size={14} />}
                  className="w-full">
                  View Resume
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}