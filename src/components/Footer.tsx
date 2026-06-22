'use client';
import { useState, useEffect } from 'react';
import { ArrowUp, Link, GitFork, Heart } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Education', href: 'education' },
  { label: 'Certifications', href: 'certifications' },
  { label: 'Achievements', href: 'achievements' },
  { label: 'Contact', href: 'contact' },
];

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => setShow(window.scrollY > 300);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center hover:scale-110 hover:shadow-blue-600/50 transition-all duration-200"
    >
      <ArrowUp size={18} />
    </button>
  );
}

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white font-bold text-sm">
                  PM
                </div>
                <span className="text-white font-bold text-lg">Pratiksha Mohitkar</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
                Data Management Lead · Associate Trainer · Freelance Web Developer.<br />
                Empowering individuals through digital skills and technology-driven solutions.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Connect</h4>
              <div className="flex gap-3 mb-5">
                <a
                  href="https://linkedin.com/in/pratiksha-mohitkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Link size={18} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <GitFork size={18} />
                </a>
              </div>
              <div className="space-y-1.5 text-sm">
                <p>
                  <a href="mailto:mohitkarprati@gmail.com" className="hover:text-teal-400 transition-colors">
                    mohitkarprati@gmail.com
                  </a>
                </p>
                <p>
                  <a href="tel:+919067390159" className="hover:text-teal-400 transition-colors">
                    +91 9067390159
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Divider & copyright */}
          <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              © 2026 Pratiksha Mohitkar. All rights reserved.
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              Crafted with <Heart size={12} className="text-rose-500 fill-rose-500" /> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
