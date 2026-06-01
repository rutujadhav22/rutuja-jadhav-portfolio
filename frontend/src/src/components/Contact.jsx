import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, LoaderCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useToast } from '../hooks/useToast';
import { fadeUp } from '../animations/motion';
import {
  hasEmailjsConfig,
  logEmailjsConfig,
  readContactFormData,
  sendContactEmail
} from '../services/emailService';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

const recipientEmail = 'rutujajadhav733@gmail.com';

function validate(form) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.name.trim()) return 'Please enter your name.';
  if (!emailPattern.test(form.email)) return 'Please enter a valid email address.';
  if (!form.subject.trim()) return 'Please add a subject.';
  if (form.message.trim().length < 20) return 'Your message should be at least 20 characters.';
  return '';
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const form = useRef(null);
  const toast = useToast();

  useEffect(() => {
    logEmailjsConfig();
  }, []);

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    const formElement = form.current || e.currentTarget;
    const payload = readContactFormData(formElement);
    const validationError = validate({
      name: payload.user_name,
      email: payload.user_email,
      subject: payload.subject,
      message: payload.message
    });

    console.log('[contact preview] submit', payload);
    console.log('[contact preview] env', {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    });
    console.log('[contact preview] form.current', form.current);

    if (!formElement) {
      console.error('Form reference missing');
      toast.error('Form reference missing');
      return;
    }

    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setLoading(true);
      if (!hasEmailjsConfig()) {
        throw new Error('Missing EmailJS environment variables.');
      }

      const response = await sendContactEmail(formElement);
      console.log('[contact preview] EmailJS response', response);

      toast.success('Thank you! Your message has been sent successfully.');

      formElement.reset();
      setFormData(initialForm);
    } catch (error) {
      console.error('[contact preview] send failed', error);
      toast.error('Unable to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="A premium contact section with real submission flow."
          description="The form sends directly through EmailJS, with validation, loading feedback, and debug logging."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            onSubmit={sendEmail}
            ref={form}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
            aria-busy={loading}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="user_name"
                value={formData.name}
                onChange={updateField('name')}
                placeholder="Your name"
                autoComplete="name"
                required
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/50"
              />
              <input
                type="email"
                name="user_email"
                value={formData.email}
                onChange={updateField('email')}
                placeholder="Email address"
                autoComplete="email"
                required
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/50"
              />
            </div>
            <input
              name="subject"
              value={formData.subject}
              onChange={updateField('subject')}
              placeholder="Subject"
              required
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/50"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={updateField('message')}
              placeholder="Tell me about your project or opportunity..."
              rows="7"
              required
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300/50"
            />
            <button
              type="submit"
              disabled={loading}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-5"
          >
            {[
              {
                label: 'Email',
                value: 'rutujajadhav733@gmail.com',
                icon: Mail
              },
              {
                label: 'LinkedIn',
                value: 'linkedin.com/in/rutuja-jadhav-151402357',
                href: 'https://www.linkedin.com/in/rutuja-jadhav-151402357/?skipRedirect=true',
                icon: Linkedin
              },
              {
                label: 'GitHub',
                value: 'github.com/rutujadhav22',
                href: 'https://github.com/rutujadhav22',
                icon: Github
              }
            ].map((item) => {
              const Icon = item.icon;
              if (item.label === 'Email') {
                return (
                  <div
                    key={item.label}
                    className="glass-card flex items-center gap-4 rounded-[1.5rem] p-5"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-white">{item.value}</p>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? '_self' : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                  className="glass-card flex items-center gap-4 rounded-[1.5rem] p-5 transition hover:-translate-y-1 hover:scale-[1.01] hover:border-white/20 hover:bg-white/10 hover:shadow-glow"
                  aria-label={`Open ${item.label}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-white">{item.value}</p>
                  </div>
                </a>
              );
            })}

            <div className="glass-card rounded-[1.5rem] p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Quick note</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                EmailJS runs directly from the browser, so there is no backend CORS issue. If an
                email still fails, check the console logs and your EmailJS dashboard template
                configuration.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
