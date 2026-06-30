import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils';

const buttonVariants = cva(
  // Base styles
  [
  'relative inline-flex items-center justify-center gap-2',
  'font-medium text-sm leading-none',
  'rounded-btn border transition-all duration-300',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:pointer-events-none disabled:opacity-40',
  'select-none cursor-none', // custom cursor handles this
  'active:scale-[0.98]'],

  {
    variants: {
      variant: {
        primary: [
        'bg-accent text-[#090909] border-accent',
        'hover:bg-accent-hover hover:border-accent-hover',
        'hover:shadow-glow-accent hover:-translate-y-0.5',
        'shadow-btn'],

        secondary: [
        'bg-card text-text-primary border-[var(--border-strong)]',
        'hover:bg-surface hover:border-accent hover:text-accent',
        'hover:-translate-y-0.5 hover:shadow-card-hover'],

        ghost: [
        'bg-transparent text-text-secondary border-transparent',
        'hover:bg-[var(--accent-subtle)] hover:text-accent hover:border-[var(--accent-subtle-strong)]'],

        outline: [
        'bg-transparent text-text-primary border-[var(--border-strong)]',
        'hover:border-accent hover:text-accent',
        'hover:-translate-y-0.5'],

        danger: [
        'bg-error text-white border-error',
        'hover:opacity-90 hover:-translate-y-0.5']

      },
      size: {
        sm: 'h-8 px-4 text-xs',
        md: 'h-10 px-5 text-sm',
        lg: 'h-12 px-7 text-base',
        xl: 'h-14 px-8 text-base',
        icon: 'h-10 w-10 p-0'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);


export const Button = React.forwardRef(
  (
  {
    className,
    variant,
    size,
    loading = false,
    leftIcon,
    rightIcon,
    children,
    disabled,
    ...props
  },
  ref) =>
  {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}>
        
        {loading ?
        <>
            <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true" />
          
            <span className="sr-only">Loading…</span>
          </> :

        <>
            {leftIcon &&
          <span className="shrink-0" aria-hidden="true">
                {leftIcon}
              </span>
          }
            {children}
            {rightIcon &&
          <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                {rightIcon}
              </span>
          }
          </>
        }
      </button>);

  }
);

Button.displayName = 'Button';