import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Filter } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge, TechBadge } from '@/components/ui/Badge';
import projects from '@/data/projects';

import { cn } from '@/utils';

const FILTERS = ['All', 'AI', 'Full Stack', 'Frontend', 'Backend', 'Data Science'];

export function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filtered = projects.filter(
    (p) => p.featured && (activeFilter === 'All' || p.category.includes(activeFilter))
  );

  return (
    <Section id="products" aria-label="Products">
      <SectionHeader
        label="Featured Work"
        title={
        <>
            Products, not{' '}
            <span className="gradient-text-accent">projects</span>
          </>
        }
        description="Each product is an engineering story — from problem to architecture to lessons learned. Three products, built with intention." />
      

      {/* Filter Bar */}
      <div className="flex items-center gap-2 mb-12 flex-wrap" role="group" aria-label="Filter products by category">
        <Filter size={14} className="text-[var(--text-muted)] shrink-0" aria-hidden="true" />
        {FILTERS.map((filter) =>
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={cn(
            'px-4 py-1.5 rounded-pill text-xs font-medium transition-all duration-200',
            'border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            activeFilter === filter ?
            'bg-accent text-[#090909] border-accent' :
            'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
          )}
          aria-pressed={activeFilter === filter}>
          
            {filter}
          </button>
        )}
      </div>

      {/* Products Grid */}
      <motion.div layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) =>
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: index * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}>
            
              <ProductCard
              project={project}
              index={index}
              isHovered={hoveredProject === project.id}
              onHover={() => setHoveredProject(project.id)}
              onLeave={() => setHoveredProject(null)} />
            
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* More projects note */}
      <motion.p
        className="text-sm text-[var(--text-muted)] text-center mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}>
        
        Additional projects available on{' '}
        <a
          href="https://github.com/DakshDaga"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline">
          
          GitHub
        </a>
      </motion.p>
    </Section>);

}

function ProductCard({
  project,
  index,
  isHovered,
  onHover,
  onLeave

}) {
  const isEven = index % 2 === 0;

  return (
    <Card
      hover
      padding="none"
      className={cn(
        'group overflow-hidden border-[var(--border)] transition-all duration-500',
        isHovered && 'border-[var(--border-strong)]'
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}>
      
      <div className={cn('grid lg:grid-cols-[1fr_1.2fr] gap-0', !isEven && 'lg:[&>*:first-child]:order-last')}>
        {/* Image/Visual Panel */}
        <div className="relative bg-[var(--surface)] overflow-hidden min-h-[280px] lg:min-h-[360px] flex items-center justify-center p-8">
          {project.image ? (
            <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] relative overflow-hidden group-hover:shadow-glow-accent transition-all duration-500">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              
              {/* Tech stack floating pills */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 z-10">
                {project.stack.slice(0, 5).map((tech) => (
                  <TechBadge key={tech.name} className="backdrop-blur-md bg-[var(--bg)]/80 border-[var(--border)] shadow-sm">{tech.name}</TechBadge>
                ))}
                {project.stack.length > 5 && (
                  <TechBadge className="backdrop-blur-md bg-[var(--bg)]/80 border-[var(--border)] shadow-sm">+{project.stack.length - 5}</TechBadge>
                )}
              </div>
            </div>
          ) : (
            <div className="w-full h-full min-h-[200px] rounded-2xl border border-[var(--border)] bg-[var(--card)] flex items-center justify-center relative overflow-hidden group-hover:shadow-glow-accent transition-all duration-500">
              {/* Abstract product visualization */}
                
                {/* Radial gradient background */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, var(--accent-subtle) 0%, transparent 70%)`
                  }}
                  aria-hidden="true" />
                
                {/* Project number */}
                <span
                  className="relative z-10 font-bold text-8xl"
                  style={{ color: 'rgba(0,230,118,0.08)' }}
                  aria-hidden="true">
                  
                  {String(project.order).padStart(2, '0')}
                </span>

                {/* Tech stack floating pills */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <TechBadge key={tech.name}>{tech.name}</TechBadge>
                  ))}
                  {project.stack.length > 5 && (
                    <TechBadge>+{project.stack.length - 5}</TechBadge>
                  )}
                </div>
              </div>
          )}

          {/* Status badge */}
          <div className="absolute top-6 left-6">
            <Badge
              variant={project.status === 'live' ? 'success' : 'muted'}
              dot>
              
              {project.status === 'live' ? 'Live' : project.status === 'in-progress' ? 'In Progress' : 'Completed'}
            </Badge>
          </div>
        </div>

        {/* Content Panel */}
        <div className="p-8 lg:p-10 flex flex-col justify-between">
          <div>
            {/* Categories */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.category.map((cat) =>
              <Badge key={cat} variant="outline" size="sm">
                  {cat}
                </Badge>
              )}
              <Badge variant="muted" size="sm">{project.year}</Badge>
            </div>

            {/* Title */}
            <h3 className="text-xl lg:text-2xl font-bold text-[var(--text-primary)] leading-tight mb-3 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>

            {/* Tagline */}
            <p className="text-sm text-accent font-medium mb-4 leading-relaxed">
              {project.tagline}
            </p>

            {/* Description */}
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 line-clamp-3">
              {project.description}
            </p>

            {/* Key Engineering Decision preview */}
            <div className="bg-[var(--surface)] rounded-xl p-4 mb-6 border border-[var(--border)]">
              <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Key Engineering Decision
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                <span className="text-[var(--text-primary)] font-medium">
                  {project.engineeringDecisions[0]?.decision}
                </span>
                {' — '}
                {project.engineeringDecisions[0]?.reason}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 items-center">
            {project.links.live &&
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ExternalLink size={14} />}
              rightIcon={<ArrowRight size={14} />}
              onClick={() => window.open(project.links.live, '_blank', 'noopener,noreferrer')}
              aria-label={`View live demo of ${project.title}`}
              id={`product-live-${project.id}`}>
              
                Live Demo
              </Button>
            }
            {project.links.github &&
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Github size={14} />}
              onClick={() => window.open(project.links.github, '_blank', 'noopener,noreferrer')}
              aria-label={`View GitHub repository for ${project.title}`}
              id={`product-github-${project.id}`}>
              
                GitHub
              </Button>
            }
          </div>
        </div>
      </div>

      {/* Expanded Case Study Preview */}
      <AnimatePresence>
        {isHovered &&
        <motion.div
          className="border-t border-[var(--border)] px-8 lg:px-10 overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}>
          
            <div className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              {project.results.slice(0, 4).map((result) =>
            <div key={result.metric}>
                  <p className="text-lg font-bold text-accent">{result.value}</p>
                  <p className="text-xs text-[var(--text-muted)]">{result.metric}</p>
                </div>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </Card>);

}