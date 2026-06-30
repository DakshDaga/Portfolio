import { motion } from 'framer-motion';
import { Section, SectionHeader } from '@/components/ui/Section';
import skills from '@/data/skills';
import { cn } from '@/utils';

// Helper to convert tech name to simpleicons slug
const getIconSlug = (name) => {
  const overrides = {
    'React.js': 'react',
    'Node.js': 'nodedotjs',
    'Express.js': 'express',
    'HTML5 / CSS3': 'html5',
    'SCSS': 'sass',
    'Git & GitHub': 'github',
    'VS Code': 'visualstudiocode',
    'C++': 'cplusplus',
    'REST APIs': 'json',
    'Gemini AI': 'googlegemini',
    'Prompt Engineering': 'openai',
    'LLM Integration': 'anthropic',
    'Tailwind CSS': 'tailwindcss'
  };
  return overrides[name] || name.toLowerCase().replace(/[^a-z0-9]/g, '');
};

// Flatten skills array
const allSkills = skills.flatMap(category => category.skills);

// Split into two rows
const mid = Math.ceil(allSkills.length / 2);
const firstHalf = allSkills.slice(0, mid);
const secondHalf = allSkills.slice(mid);

// Duplicate arrays for infinite scroll illusion
const marqueeRow1 = [...firstHalf, ...firstHalf, ...firstHalf];
const marqueeRow2 = [...secondHalf, ...secondHalf, ...secondHalf];

export function EngineeringToolkit() {
  return (
    <Section id="toolkit" className="bg-[var(--surface)] overflow-hidden" aria-label="Engineering Toolkit">
      <SectionHeader
        label="Engineering Toolkit"
        title={
          <>
            Tools chosen with{' '}
            <span className="gradient-text-accent">intent</span>
          </>
        }
        description="I use technologies because they solve specific problems — not because they're popular. Each tool here has a reason."
      />

      <div className="relative mt-12 overflow-hidden w-[100vw] left-1/2 -ml-[50vw] flex flex-col gap-4 md:gap-6">
        
        {/* Left and Right Fade Overlays */}
        <div className="absolute top-0 left-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[var(--surface)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[var(--surface)] to-transparent z-10 pointer-events-none" />
        
        {/* Top Row (Left to Right) */}
        <div className="flex animate-marquee hover:pause group gap-4 md:gap-6 items-center whitespace-nowrap px-4">
          {marqueeRow1.map((skill, index) => {
            const slug = getIconSlug(skill.name);
            return (
              <div
                key={`${slug}-row1-${index}`}
                className={cn(
                  'flex items-center gap-3 md:gap-4 px-6 md:px-8 py-4',
                  'bg-[var(--card)] border border-[var(--border)] rounded-2xl shrink-0',
                  'shadow-sm transition-all duration-300',
                  'group-hover:opacity-50 hover:!opacity-100 hover:scale-105 hover:border-accent hover:shadow-glow-accent cursor-default'
                )}
                title={skill.description}
              >
                <img 
                  src={`https://cdn.simpleicons.org/${slug}`} 
                  alt={`${skill.name} icon`} 
                  className="w-6 h-6 md:w-8 md:h-8 opacity-90 transition-transform duration-300 hover:scale-110 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none'; // Hide broken icons gracefully
                  }}
                  loading="lazy"
                />
                <h4 className="font-semibold text-[var(--text-primary)] text-sm md:text-base">
                  {skill.name}
                </h4>
              </div>
            );
          })}
        </div>

        {/* Bottom Row (Right to Left) */}
        <div className="flex animate-marquee-reverse hover:pause group gap-4 md:gap-6 items-center whitespace-nowrap px-4">
          {marqueeRow2.map((skill, index) => {
            const slug = getIconSlug(skill.name);
            return (
              <div
                key={`${slug}-row2-${index}`}
                className={cn(
                  'flex items-center gap-3 md:gap-4 px-6 md:px-8 py-4',
                  'bg-[var(--card)] border border-[var(--border)] rounded-2xl shrink-0',
                  'shadow-sm transition-all duration-300',
                  'group-hover:opacity-50 hover:!opacity-100 hover:scale-105 hover:border-accent hover:shadow-glow-accent cursor-default'
                )}
                title={skill.description}
              >
                <img 
                  src={`https://cdn.simpleicons.org/${slug}`} 
                  alt={`${skill.name} icon`} 
                  className="w-6 h-6 md:w-8 md:h-8 opacity-90 transition-transform duration-300 hover:scale-110 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none'; // Hide broken icons gracefully
                  }}
                  loading="lazy"
                />
                <h4 className="font-semibold text-[var(--text-primary)] text-sm md:text-base">
                  {skill.name}
                </h4>
              </div>
            );
          })}
        </div>
      </div>

      {/* Philosophy footer */}
      <div className="mt-16 md:mt-24 p-6 rounded-container border border-[var(--border)] bg-[var(--card)] shadow-card">
        <p className="text-sm md:text-base text-[var(--text-secondary)] text-center leading-relaxed max-w-2xl mx-auto">
          <span className="text-[var(--text-primary)] font-medium">Engineering philosophy:</span>{' '}
          I combine software engineering fundamentals with data-driven thinking. My primary focus is Full Stack Development,
          continuously expanded into AI and Data Science to build more intelligent products.
        </p>
      </div>
    </Section>
  );
}