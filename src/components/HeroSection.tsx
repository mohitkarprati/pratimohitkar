'use client';
import { Download, Mail, Link, ChevronDown } from 'lucide-react';
import { useTypewriter } from '@/hooks/useTypewriter';

const ROLES = [
  'Data Management Lead',
  'Associate Trainer',
  'Freelance Web Developer',
  'Power BI Specialist',
  'MIS Reporting Expert',
];

export function HeroSection() {
  const role = useTypewriter(ROLES, 75, 2000);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="hero-gradient animate-gradient-shift relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Floating blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="animate-float absolute top-16 left-[10%] w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="animate-float-slow absolute bottom-20 right-[8%] w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="animate-float-slower absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/5 blur-3xl" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-medium mb-6"
              style={{ animation: 'fade-in-up 0.5s ease-out forwards' }}
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Available for Opportunities
            </div>

            {/* Name */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
              style={{ animation: 'fade-in-up 0.6s 0.1s ease-out both' }}
            >
              Pratiksha{' '}
              <span className="gradient-text">Mohitkar</span>
            </h1>

            {/* Typewriter role */}
            <div
              className="text-xl sm:text-2xl font-semibold text-blue-200 mb-5 h-9"
              style={{ animation: 'fade-in-up 0.6s 0.2s ease-out both' }}
            >
              <span className="typewriter-cursor">{role}</span>
            </div>

            {/* Headline */}
            <p
              className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              style={{ animation: 'fade-in-up 0.6s 0.3s ease-out both' }}
            >
              Empowering individuals through digital skills, data management, and technology-driven solutions.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
              style={{ animation: 'fade-in-up 0.6s 0.4s ease-out both' }}
            >
              <a
                href="#"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-105 transition-all duration-200 text-sm"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 hover:scale-105 transition-all duration-200 text-sm backdrop-blur-sm"
              >
                <Mail size={16} />
                Contact Me
              </button>
              <a
                href="https://linkedin.com/in/pratiksha-mohitkar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0077b5]/20 border border-[#0077b5]/40 text-[#60b8e8] font-semibold hover:bg-[#0077b5]/30 hover:scale-105 transition-all duration-200 text-sm"
              >
                <Link size={16} />
                LinkedIn
              </a>
            </div>

            {/* Quick stats */}
            <div
              className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start"
              style={{ animation: 'fade-in-up 0.6s 0.55s ease-out both' }}
            >
              {[
                { value: '300+', label: 'Trainees Trained' },
                { value: 'Rank 3', label: 'University Merit' },
                { value: '2+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Avatar */}
          <div
            className="flex-shrink-0"
            style={{ animation: 'fade-in 0.8s 0.2s ease-out both' }}
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-500/30 to-teal-500/30 blur-xl animate-pulse" />
              {/* Ring border */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-900" />
              </div>
              {/* Avatar */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-blue-700 via-blue-600 to-teal-600 flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-6xl sm:text-7xl font-extrabold text-white/30 select-none">PM</div>
                  <div className="text-white/60 text-sm mt-1 font-medium">Photo</div>
                </div>
              </div>
              {/* Floating badge — top right */}
              <div className="absolute -top-2 -right-2 sm:top-4 sm:-right-6 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 shadow-xl border border-slate-100 dark:border-slate-700 animate-float">
                <div className="text-xs text-slate-500 dark:text-slate-400">Current Role</div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 whitespace-nowrap">Data Management Lead</div>
              </div>
              {/* Floating badge — bottom left */}
              <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:-left-8 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 shadow-xl border border-slate-100 dark:border-slate-700 animate-float-slow">
                <div className="text-xs text-slate-500 dark:text-slate-400">Trainees</div>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">300+</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
