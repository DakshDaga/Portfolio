import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Users, FileText, GraduationCap, Trophy, Heart } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import achievements from '@/data/achievements';
import { useIntersection } from '@/hooks/useScroll';
import { useReducedMotion } from '@/hooks/useMouse';
import { cn } from '@/utils';

const ICON_MAP = {
  Code2, Users, FileText, GraduationCap, Trophy, Heart
};

function AnimatedCounter({ target, suffix, trigger }) {
  const [count, setCount] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!trigger) return;
    if (reducedMotion) {setCount(target);return;}

    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(target, increment * step);
      // Ease out
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));

      if (step >= steps) {
        clearInterval(timer);
        setCount(target);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [trigger, target, reducedMotion]);

  const display = target === 8.77 ? count.toFixed(2) : count;
  return <>{display}{suffix}</>;
}

const EXTRA_ACHIEVEMENTS = [
{
  id: 'sih',
  icon: Trophy,
  title: 'Smart India Hackathon 2025',
  description: 'Participant in one of India\'s largest national hackathons. Applied engineering skills to solve real-world problems under time pressure.'
},
{
  id: 'volunteer',
  icon: Heart,
  title: 'Volunteer — KHOJ Mega Quiz',
  description: 'Volunteered at CCSIT, TMU. Contributed to academic community beyond coursework.'
}];


export function ProofOfWork() {
  const { ref, hasIntersected } = useIntersection({ threshold: 0.2 });

  return (
    <Section id="proof" aria-label="Proof of Work">
      <SectionHeader
        label="Proof of Work"
        title={
        <>
            Evidence over{' '}
            <span className="gradient-text-accent">claims</span>
          </>
        }
        description="Numbers that represent real work — real users, real problems solved, real products shipped." />
      

      {/* Animated Counters */}
      <div
        ref={ref}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        
        {achievements.map((achievement, index) => {
          const Icon = ICON_MAP[achievement.icon] || Code2;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}>
              
              <Card hover padding="lg" className="text-center">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  
                  <Icon size={20} aria-hidden="true" />
                </div>
                <p className="text-3xl font-bold text-accent mb-1" aria-label={`${achievement.value} ${achievement.label}`}>
                  <AnimatedCounter
                    target={achievement.numericValue}
                    suffix={achievement.suffix}
                    trigger={hasIntersected} />
                  
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)] mb-2">
                  {achievement.label}
                </p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {achievement.context}
                </p>
              </Card>
            </motion.div>);

        })}
      </div>

      {/* Additional achievements */}
      <div className="grid md:grid-cols-2 gap-6">
        {EXTRA_ACHIEVEMENTS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}>
              
              <Card hover padding="md" className="flex gap-4 items-start">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>);

        })}
      </div>
    </Section>);

}