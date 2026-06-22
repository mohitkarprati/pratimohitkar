'use client';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { SectionHeader } from '@/components/SectionHeader';
import { Award, BookOpen, Cpu, Monitor, Keyboard, Code, BarChart2 } from 'lucide-react';

const CERTS = [
  {
    icon: Award,
    title: 'Training of Trainers (TOT)',
    issuer: 'Adani Mgmt & Development Centre, Ahmedabad',
    date: 'Jan 2025 & Jan 2026',
    color: 'blue',
  },
  {
    icon: BookOpen,
    title: 'Tally with GST Certification',
    issuer: 'Certified Institute',
    date: '',
    color: 'teal',
  },
  {
    icon: Cpu,
    title: 'Advanced Diploma in Laptop Hardware & Wi-Fi Networking',
    issuer: 'Certified Institute',
    date: '',
    color: 'indigo',
  },
  {
    icon: Monitor,
    title: 'MSCIT',
    issuer: 'Maharashtra State Certificate in IT',
    date: '',
    color: 'purple',
  },
  {
    icon: Keyboard,
    title: 'Computer Typing (English)',
    issuer: 'Government Certificate — 30 & 40 WPM',
    date: '',
    color: 'rose',
  },
  {
    icon: Code,
    title: 'Java + Android Development',
    issuer: 'GITAM University',
    date: '',
    color: 'orange',
  },
  {
    icon: BarChart2,
    title: 'Data Analytics Using Excel',
    issuer: 'Certified Program',
    date: '',
    color: 'emerald',
  },
];

const colorMap: Record<string, { border: string; bg: string; icon: string; badge: string }> = {
  blue:    { border: 'border-blue-200 dark:border-blue-800',    bg: 'bg-blue-50 dark:bg-blue-900/20',    icon: 'text-blue-600 dark:text-blue-400',    badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' },
  teal:    { border: 'border-teal-200 dark:border-teal-800',    bg: 'bg-teal-50 dark:bg-teal-900/20',    icon: 'text-teal-600 dark:text-teal-400',    badge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300' },
  indigo:  { border: 'border-indigo-200 dark:border-indigo-800',bg: 'bg-indigo-50 dark:bg-indigo-900/20',icon: 'text-indigo-600 dark:text-indigo-400', badge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' },
  purple:  { border: 'border-purple-200 dark:border-purple-800',bg: 'bg-purple-50 dark:bg-purple-900/20',icon: 'text-purple-600 dark:text-purple-400', badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
  rose:    { border: 'border-rose-200 dark:border-rose-800',    bg: 'bg-rose-50 dark:bg-rose-900/20',    icon: 'text-rose-600 dark:text-rose-400',    badge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300' },
  orange:  { border: 'border-orange-200 dark:border-orange-800',bg: 'bg-orange-50 dark:bg-orange-900/20',icon: 'text-orange-600 dark:text-orange-400', badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' },
  emerald: { border: 'border-emerald-200 dark:border-emerald-800',bg:'bg-emerald-50 dark:bg-emerald-900/20',icon:'text-emerald-600 dark:text-emerald-400',badge:'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
};

export function CertificationsSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="certifications" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Certifications"
            title="Licenses &"
            highlight="Certificates"
            subtitle="Continuous learning through professional certifications across training, technology, and data disciplines."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CERTS.map((cert) => {
              const Icon = cert.icon;
              const c = colorMap[cert.color];
              return (
                <div
                  key={cert.title}
                  className={`card-hover group rounded-2xl border ${c.border} bg-white dark:bg-slate-800 shadow-sm p-5 transition-all duration-300 hover:border-opacity-100`}
                >
                  <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className={c.icon} />
                  </div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-snug mb-2.5">{cert.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{cert.issuer}</p>
                  {cert.date && (
                    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${c.badge}`}>{cert.date}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
