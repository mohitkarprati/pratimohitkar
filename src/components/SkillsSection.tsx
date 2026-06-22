'use client';
import { useRef, useEffect, useState } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { BarChart2, BookOpen, Code2, Wrench } from 'lucide-react';

interface Skill { name: string; pct: number; }

const CATEGORIES: { icon: typeof BarChart2; title: string; color: string; bg: string; border: string; bar: string; skills: Skill[] }[] = [
  {
    icon: BarChart2,
    title: 'Data & Analytics',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    bar: 'bg-gradient-to-r from-blue-600 to-blue-400',
    skills: [
      { name: 'Power BI', pct: 82 },
      { name: 'MS Excel (Pivot, VLOOKUP)', pct: 90 },
      { name: 'Data Cleaning & Modeling', pct: 85 },
      { name: 'MIS Reporting', pct: 88 },
      { name: 'Dashboard Development', pct: 80 },
    ],
  },
  {
    icon: BookOpen,
    title: 'Training & Operations',
    color: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    border: 'border-teal-200 dark:border-teal-800',
    bar: 'bg-gradient-to-r from-teal-600 to-teal-400',
    skills: [
      { name: 'Training Delivery', pct: 92 },
      { name: 'LMS Management', pct: 85 },
      { name: 'ERP / SDMS Operations', pct: 83 },
      { name: 'Trainee Management', pct: 90 },
      { name: 'Documentation', pct: 87 },
    ],
  },
  {
    icon: Code2,
    title: 'Web Development',
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    border: 'border-indigo-200 dark:border-indigo-800',
    bar: 'bg-gradient-to-r from-indigo-600 to-indigo-400',
    skills: [
      { name: 'ASP.NET & C#', pct: 80 },
      { name: 'HTML & CSS', pct: 88 },
      { name: 'JavaScript', pct: 78 },
      { name: 'SQL Server', pct: 82 },
      { name: 'Responsive Design', pct: 85 },
    ],
  },
  {
    icon: Wrench,
    title: 'Digital Tools',
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    border: 'border-purple-200 dark:border-purple-800',
    bar: 'bg-gradient-to-r from-purple-600 to-purple-400',
    skills: [
      { name: 'Google Workspace', pct: 90 },
      { name: 'Cloud Storage', pct: 85 },
      { name: 'AI Tools', pct: 78 },
      { name: 'Internet Applications', pct: 92 },
      { name: 'Digital Workflows', pct: 88 },
    ],
  },
];

function SkillBar({ name, pct, bar, visible }: Skill & { bar: string; visible: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{pct}%</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${bar}`}
          style={{ width: visible ? `${pct}%` : '0%' }}
        />
      </div>
    </div>
  );
}

function SkillCard({ category }: { category: typeof CATEGORIES[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Icon = category.icon;

  return (
    <div ref={ref} className={`card-hover rounded-2xl p-6 bg-white dark:bg-slate-800 border ${category.border} shadow-sm`}>
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl ${category.bg} flex items-center justify-center`}>
          <Icon size={20} className={category.color} />
        </div>
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">{category.title}</h3>
      </div>
      <div className="space-y-4">
        {category.skills.map((skill) => (
          <SkillBar key={skill.name} {...skill} bar={category.bar} visible={visible} />
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Skills"
            title="My"
            highlight="Expertise"
            subtitle="A comprehensive skill set spanning data analytics, digital training, web development, and modern digital tools."
          />
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <SkillCard key={cat.title} category={cat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
