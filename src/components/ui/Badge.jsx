import React from 'react';
import { cn } from '@/utils';


export const Badge = ({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill font-medium whitespace-nowrap',
        // Sizes
        size === 'sm' && 'px-2.5 py-0.5 text-[11px]',
        size === 'md' && 'px-3 py-1 text-xs',
        // Variants
        variant === 'default' && 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)]',
        variant === 'accent' && 'bg-[var(--accent-subtle)] text-accent border border-[var(--accent-subtle-strong)]',
        variant === 'outline' && 'bg-transparent text-[var(--text-secondary)] border border-[var(--border-strong)]',
        variant === 'muted' && 'bg-[var(--card)] text-[var(--text-muted)]',
        variant === 'success' && 'bg-success/10 text-success border border-success/20',
        variant === 'warning' && 'bg-warning/10 text-warning border border-warning/20',
        className
      )}
      {...props}>
      
      {dot &&
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full shrink-0',
          variant === 'accent' && 'bg-accent',
          variant === 'success' && 'bg-success',
          variant === 'warning' && 'bg-warning',
          variant === 'default' && 'bg-[var(--text-muted)]'
        )}
        aria-hidden="true" />

      }
      {children}
    </span>);

};

// Tech badge for projects/skills
export const TechBadge = ({
  className,
  children,
  ...props
}) =>
<Badge variant="accent" size="sm" className={cn('', className)} {...props}>
    {children}
  </Badge>;