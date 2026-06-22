'use client';
import { useRef, useEffect, useState } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { MapPin, Calendar, Building2, CheckCircle2 } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Data Management Lead & Associate Trainer',
    subtitle: 'Domestic Data Entry Operator with AI',
    company: 'Adani Foundation – Adani Skill Development Centre',
    location: 'Chanda, Maharashtra',
    period: 'October 2024 – Present',
    current: true,
    color: 'blue',
    highlights: [
      'Delivered classroom & practical training to 300+ trainees in digital skills, computer applications, internet usage, and data entry operations.',
      'Trained candidates in MS Office, AI Foundation concepts, digital workflows, and online tools through hands-on sessions.',
      'Managed MIS reporting, trainee databases, attendance, assessments, and documentation using ERP, SDMS, and LMS platforms.',
      'Supported placement activities through mock interviews, career guidance, HR coordination, and post-placement follow-ups.',
      'Conducted mobilization & community outreach programs to increase enrollments and awareness of skill development initiatives.',
      'Maintained digital lab readiness, training materials, inventory records, and daily center administration activities.',
    ],
  },
  {
    role: 'Freelance Project Developer',
    subtitle: 'Self-employed',
    company: 'Freelance / Self-Employed',
    location: 'Remote',
    period: 'March 2022 – October 2024',
    current: false,
    color: 'teal',
    highlights: [
      'Designed and developed custom web applications using ASP.NET, C#, HTML, CSS, JavaScript, and SQL Server.',
      'Built responsive websites with backend database integration and user authentication systems.',
      'Managed end-to-end project execution including requirement gathering, coding, testing, and deployment.',
      'Collaborated with clients to deliver user-friendly, business-oriented technical solutions.',
    ],
  },
];

type ColorKey = 'blue' | 'teal';

const colorMap: Record<ColorKey, { dot: string; badge: string; border: string; icon: string; check: string }> = {
  blue: {
    dot: 'bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/40',
    badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800',
    icon: 'text-blue-600 dark:text-blue-400',
    check: 'text-blue-500',
  },
  teal: {
    dot: 'bg-teal-500 ring-4 ring-teal-100 dark:ring-teal-900/40',
    badge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
    border: 'border-teal-200 dark:border-teal-800',
    icon: 'text-teal-500 dark:text-teal-400',
    check: 'text-teal-500',
  },
};

function TimelineEntry({ exp, side }: { exp: typeof EXPERIENCES[0]; side: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const c = colorMap[exp.color as ColorKey];
  const translateClass = side === 'left' ? '-translate-x-8' : 'translate-x-8';

  return (
    <div className={`relative flex ${side === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start gap-0 lg:gap-0`}>
      {/* Timeline dot (desktop center) */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 z-10">
        <div className={`w-4 h-4 rounded-full ${c.dot}`} />
      </div>

      {/* Spacer column */}
      <div className="hidden lg:block lg:w-1/2" />

      {/* Card column */}
      <div
        ref={ref}
        className={`w-full lg:w-1/2 ${side === 'left' ? 'lg:pr-12' : 'lg:pl-12'} transition-all duration-700 ease-out ${
          visible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${translateClass}`
        }`}
      >
        {/* Mobile dot */}
        <div className={`lg:hidden w-3 h-3 rounded-full ${c.dot} mb-3`} />

        <div className={`bg-white dark:bg-slate-800 rounded-2xl border ${c.border} shadow-sm p-6 card-hover`}>
          {exp.current && (
            <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${c.badge} mb-3`}>
              Current Position
            </span>
          )}
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg leading-snug">{exp.role}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 mb-3 italic">{exp.subtitle}</p>

          <div className="flex flex-wrap gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Building2 size={13} className={c.icon} /> {exp.company}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <MapPin size={13} className={c.icon} /> {exp.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Calendar size={13} className={c.icon} /> {exp.period}
            </span>
          </div>

          <ul className="space-y-2">
            {exp.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 size={14} className={`${c.check} flex-shrink-0 mt-0.5`} />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Experience"
            title="Work"
            highlight="History"
            subtitle="A track record of delivering impact through training, data management, and web development."
          />

          <div className="relative">
            {/* Central timeline line (desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-teal-300 to-slate-200 dark:from-blue-700 dark:via-teal-700 dark:to-slate-600 -translate-x-1/2" />

            <div className="space-y-12 lg:space-y-16">
              {EXPERIENCES.map((exp, i) => (
                <TimelineEntry key={exp.role} exp={exp} side={i % 2 === 0 ? 'left' : 'right'} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
