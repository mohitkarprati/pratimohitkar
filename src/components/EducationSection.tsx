'use client';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { SectionHeader } from '@/components/SectionHeader';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const EDUCATION = [
  {
    degree: 'M.Sc. in Computer Science',
    university: 'Gondwana University',
    location: 'Maharashtra',
    period: '2021 – 2023',
    cgpa: 8.64,
    maxCgpa: 10,
    honors: 'Ranked 3rd in University Merit List',
    color: 'blue',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    degree: 'B.Sc. in Computer Science',
    university: 'Gondwana University',
    location: 'Maharashtra',
    period: '2018 – 2021',
    cgpa: 7.18,
    maxCgpa: 10,
    honors: null,
    color: 'teal',
    gradient: 'from-teal-500 to-emerald-600',
  },
];

const colorBorder: Record<string, string> = {
  blue: 'border-blue-200 dark:border-blue-800',
  teal: 'border-teal-200 dark:border-teal-800',
};
const colorText: Record<string, string> = {
  blue: 'text-blue-600 dark:text-blue-400',
  teal: 'text-teal-600 dark:text-teal-400',
};

function CGPARing({ cgpa, maxCgpa, gradient }: { cgpa: number; maxCgpa: number; gradient: string }) {
  const pct = cgpa / maxCgpa;
  const r = 44;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;

  return (
    <div className="relative w-28 h-28 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-slate-700" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          stroke="url(#grad)"
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradient.includes('blue') ? '#2563eb' : '#14b8a6'} />
            <stop offset="100%" stopColor={gradient.includes('blue') ? '#6366f1' : '#10b981'} />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{cgpa}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">CGPA</span>
      </div>
    </div>
  );
}

function EducationCard({ edu }: { edu: typeof EDUCATION[0] }) {
  return (
    <div className={`card-hover bg-white dark:bg-slate-800 rounded-2xl border ${colorBorder[edu.color]} shadow-sm p-7`}>
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center mb-5 shadow-md`}>
        <GraduationCap size={24} className="text-white" />
      </div>

      <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mb-1">{edu.degree}</h3>

      <div className="flex flex-wrap gap-3 mb-5">
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
          <MapPin size={13} className={colorText[edu.color]} /> {edu.university}, {edu.location}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
          <Calendar size={13} className={colorText[edu.color]} /> {edu.period}
        </span>
      </div>

      {/* CGPA ring */}
      <CGPARing cgpa={edu.cgpa} maxCgpa={edu.maxCgpa} gradient={edu.gradient} />

      {/* Honors badge */}
      {edu.honors && (
        <div className="mt-5 flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-2.5">
          <Award size={16} className="text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">{edu.honors}</span>
        </div>
      )}
    </div>
  );
}

export function EducationSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Education"
            title="Academic"
            highlight="Background"
            subtitle="A strong academic foundation in Computer Science from Gondwana University."
          />
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {EDUCATION.map((edu) => (
              <EducationCard key={edu.degree} edu={edu} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
