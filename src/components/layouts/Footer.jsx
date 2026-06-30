import { Github, Linkedin, Code2, Mail, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils';

const FOOTER_LINKS = [
{ icon: Github, href: 'https://github.com/DakshDaga', label: 'GitHub' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/dakshdaga/', label: 'LinkedIn' },
{ icon: Code2, href: 'https://leetcode.com/DakshDaga', label: 'LeetCode' },
{ icon: Mail, href: 'mailto:dagarкdaksh@gmail.com', label: 'Email' }];


export function Footer() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-[var(--border)] py-10"
      role="contentinfo">
      
      <div className="container-width">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-semibold text-[var(--text-primary)] mb-1">
              Daksh <span className="text-accent">Daga</span>
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Built with love ❤️ and coffee ☕
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2" role="list" aria-label="Social media links">
            {FOOTER_LINKS.map(({ icon: Icon, href, label }) =>
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className={cn(
                'h-9 w-9 rounded-lg border border-[var(--border)]',
                'flex items-center justify-center',
                'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                'hover:bg-[var(--surface)] hover:border-accent',
                'transition-all duration-200'
              )}
              aria-label={label}
              role="listitem">
              
                <Icon size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Right: version + theme */}
          <div className="flex items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              &copy; {year} · v1.0.0
            </p>
            <button
              onClick={toggleTheme}
              className={cn(
                'h-9 w-9 rounded-lg border border-[var(--border)]',
                'flex items-center justify-center',
                'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                'hover:bg-[var(--surface)] transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
              )}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}>
              
              {resolvedTheme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </div>
    </footer>);

}