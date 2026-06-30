import React from 'react';
import { cn } from '@/utils';

export const SectionHeader = ({
  label,
  title,
  description,
  align = 'left',
  className,
  titleClassName
}) => {
  return (
    <div
      className={cn(
        'mb-16',
        align === 'center' && 'text-center',
        className
      )}>
      
      {label &&
      <p className="text-caption font-medium text-accent uppercase tracking-widest mb-4">
          {label}
        </p>
      }
      <h2
        className={cn(
          'text-section font-bold text-[var(--text-primary)]',
          align === 'center' && 'mx-auto',
          titleClassName
        )}>
        
        {title}
      </h2>
      {description &&
      <p
        className={cn(
          'text-body text-[var(--text-secondary)] mt-4 leading-relaxed',
          align === 'center' ? 'mx-auto max-w-[600px]' : 'max-w-reading'
        )}>
        
          {description}
        </p>
      }
    </div>);

};

export const Section = React.forwardRef(
  ({ id, as: Component = 'section', className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        id={id}
        className={cn('section-padding', className)}
        {...props}>
        
        <div className="container-width">
          {children}
        </div>
      </Component>);

  }
);

Section.displayName = 'Section';