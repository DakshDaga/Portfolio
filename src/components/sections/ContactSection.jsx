import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Code2, Send, CheckCircle, AlertCircle, MapPin, Clock } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils';

function validateForm(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Name is required';else
  if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!data.email.trim()) errors.email = 'Email is required';else
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Please enter a valid email';

  if (!data.subject.trim()) errors.subject = 'Subject is required';else
  if (data.subject.trim().length < 5) errors.subject = 'Subject must be at least 5 characters';

  if (!data.message.trim()) errors.message = 'Message is required';else
  if (data.message.trim().length < 20) errors.message = 'Message must be at least 20 characters';

  return errors;
}

const SOCIAL_LINKS = [
{ icon: Github, label: 'GitHub', href: 'https://github.com/DakshDaga', username: '@DakshDaga' },
{ icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/dakshdaga/', username: 'Daksh Daga' },
{ icon: Code2, label: 'LeetCode', href: 'https://leetcode.com/DakshDaga', username: '@DakshDaga' },
{ icon: Mail, label: 'Email', href: 'mailto:dagarкdaksh@gmail.com', username: 'dagarкdaksh@gmail.com' }];


export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validateForm({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitStatus('loading');
    
    try {
      const FORMSPREE_ID = 'https://formspree.io/f/mzdlayle';
      
      const response = await fetch(`${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTouched({});
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  const inputClass = (field) => cn(
    'w-full bg-[var(--surface)] border rounded-btn px-4 py-3 text-sm',
    'text-[var(--text-primary)] placeholder:text-[var(--text-muted)]',
    'transition-all duration-200 outline-none',
    'focus:border-accent focus:ring-1 focus:ring-accent/30',
    touched[field] && errors[field] ?
    'border-error focus:border-error focus:ring-error/30' :
    'border-[var(--border)] hover:border-[var(--border-strong)]'
  );

  return (
    <Section id="contact" aria-label="Contact — Let's Build Together">
      {/* Big heading */}
      <div className="text-center mb-16">
        <Badge variant="accent" dot className="mb-6">
          Open to opportunities
        </Badge>
        <h2 className="text-section font-bold text-[var(--text-primary)] mb-4">
          Let's build something
          <br />
          <span className="gradient-text-accent">meaningful together</span>
        </h2>
        <p className="text-body text-[var(--text-secondary)] max-w-[500px] mx-auto">
          Interested in AI, Full Stack Development, or building great products? I'd love to connect.
        </p>
      </div>

      {/* Split layout */}
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8">
          
          {/* Availability */}
          <Card padding="md">
            <div className="flex items-center gap-3 mb-3">
              <Clock size={16} className="text-accent" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">Availability</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-2">
              Currently <span className="text-success font-medium">open to opportunities</span> — full-time roles, internships, and exciting projects.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <MapPin size={12} aria-hidden="true" />
              Surat, Gujarat, India — open to remote
            </div>
          </Card>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Find me on</h3>
            <div className="space-y-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href, username }) =>
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl border border-[var(--border)]',
                  'hover:border-accent hover:bg-[var(--accent-subtle)]',
                  'transition-all duration-200 group'
                )}
                aria-label={`Contact via ${label}: ${username}`}
                id={`contact-${label.toLowerCase()}`}>
                
                  <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  
                    <Icon size={15} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-accent transition-colors">
                      {label}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">{username}</p>
                  </div>
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}>
          
          <Card padding="lg">
            {submitStatus === 'success' ?
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}>
              
                <CheckCircle size={48} className="text-success mx-auto mb-4" aria-hidden="true" />
                <h3 className="font-semibold text-[var(--text-primary)] text-lg mb-2">Message sent!</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </motion.div> :

            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                      Name <span className="text-error" aria-hidden="true">*</span>
                    </label>
                    <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass('name')}
                    aria-required="true"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    aria-invalid={touched.name && !!errors.name}
                    autoComplete="name" />
                  
                    {touched.name && errors.name &&
                  <p id="name-error" className="mt-1 text-[11px] text-error flex items-center gap-1" role="alert">
                        <AlertCircle size={11} aria-hidden="true" />{errors.name}
                      </p>
                  }
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                      Email <span className="text-error" aria-hidden="true">*</span>
                    </label>
                    <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={inputClass('email')}
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={touched.email && !!errors.email}
                    autoComplete="email" />
                  
                    {touched.email && errors.email &&
                  <p id="email-error" className="mt-1 text-[11px] text-error flex items-center gap-1" role="alert">
                        <AlertCircle size={11} aria-hidden="true" />{errors.email}
                      </p>
                  }
                  </div>
                </div>

                {/* Subject */}
                <div className="mb-4">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Subject <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={inputClass('subject')}
                  aria-required="true"
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  aria-invalid={touched.subject && !!errors.subject} />
                
                  {touched.subject && errors.subject &&
                <p id="subject-error" className="mt-1 text-[11px] text-error flex items-center gap-1" role="alert">
                      <AlertCircle size={11} aria-hidden="true" />{errors.subject}
                    </p>
                }
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Message <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, role, or how we can collaborate..."
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={cn(inputClass('message'), 'resize-none')}
                  aria-required="true"
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  aria-invalid={touched.message && !!errors.message} />
                
                  {touched.message && errors.message &&
                <p id="message-error" className="mt-1 text-[11px] text-error flex items-center gap-1" role="alert">
                      <AlertCircle size={11} aria-hidden="true" />{errors.message}
                    </p>
                }
                </div>

                <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={submitStatus === 'loading'}
                rightIcon={<Send size={16} />}
                id="contact-submit"
                aria-label="Send message">
                
                  Send Message
                </Button>

                {submitStatus === 'error' &&
              <p className="mt-3 text-sm text-error text-center flex items-center justify-center gap-2" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    Something went wrong. Please try again or email directly.
                  </p>
              }
              </form>
            }
          </Card>
        </motion.div>
      </div>
    </Section>);

}