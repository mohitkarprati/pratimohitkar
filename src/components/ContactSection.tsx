'use client';
import { useState } from 'react';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { SectionHeader } from '@/components/SectionHeader';
import { Mail, Phone, MapPin, Link, Send, CheckCircle, Shield, Loader2 } from 'lucide-react';

const INFO_ITEMS = [
  { icon: Mail,    label: 'Email',    value: 'mohitkarprati@gmail.com',           href: 'mailto:mohitkarprati@gmail.com' },
  { icon: Phone,   label: 'Phone',    value: '+91 9067390159',                    href: 'tel:+919067390159' },
  { icon: MapPin,  label: 'Location', value: 'Rajura, Maharashtra, India',         href: null },
  { icon: Link ,label: 'LinkedIn', value: 'linkedin.com/in/pratiksha-mohitkar', href: 'https://linkedin.com/in/pratiksha-mohitkar' },
];

interface FormState { name: string; email: string; subject: string; message: string; }
interface FormErrors { name?: string; email?: string; subject?: string; message?: string; }

function validate(f: FormState): FormErrors {
  const e: FormErrors = {};
  if (!f.name.trim()) e.name = 'Name is required.';
  if (!f.email.trim()) e.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email address.';
  if (!f.subject.trim()) e.subject = 'Subject is required.';
  if (!f.message.trim()) e.message = 'Message is required.';
  else if (f.message.trim().length < 20) e.message = 'Message must be at least 20 characters.';
  return e;
}

export function ContactSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const inputBase = 'w-full rounded-xl border bg-white dark:bg-slate-800/50 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all duration-200';
  const inputNormal = 'border-slate-200 dark:border-slate-600 focus:ring-blue-500/40 focus:border-blue-400';
  const inputError  = 'border-red-400 dark:border-red-500 focus:ring-red-400/30';

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Contact"
            title="Get In"
            highlight="Touch"
            subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
          />

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Left: contact info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Let's Connect</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Whether you're looking for a Data Management expert, a skilled trainer, or a freelance web developer — I'm always open to discussing new opportunities and collaborations.
                </p>
              </div>

              <div className="space-y-4">
                {INFO_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                      <Icon size={18} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="text-sm text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium break-all">
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-40 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={28} className="text-slate-400 dark:text-slate-500 mx-auto mb-1" />
                  <span className="text-sm text-slate-500 dark:text-slate-400">Rajura, Maharashtra</span>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 p-7">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center h-full min-h-64 text-center gap-4 py-10">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Message Sent!</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
                    Thank you for reaching out. I'll get back to you within 24–48 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Pratiksha Mohitkar"
                        className={`${inputBase} ${errors.name ? inputError : inputNormal}`} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                        className={`${inputBase} ${errors.email ? inputError : inputNormal}`} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Subject *</label>
                    <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project Inquiry / Collaboration"
                      className={`${inputBase} ${errors.subject ? inputError : inputNormal}`} />
                    {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell me about your project or opportunity..."
                      className={`${inputBase} ${errors.message ? inputError : inputNormal} resize-none`} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:scale-[1.01] active:scale-100 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>

                  <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                    <Shield size={13} className="flex-shrink-0" />
                    Your information is safe and will never be shared.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
