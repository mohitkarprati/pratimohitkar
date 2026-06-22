'use client';
import { useRef, useEffect, useState } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { Users, Trophy, FolderCheck, TrendingUp } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    icon: Users,
    target: 300,
    suffix: '+',
    label: 'Trainees Trained',
    description: 'Delivered classroom and practical training to 300+ individuals in digital skills, data operations, and AI fundamentals at Adani Skill Development Centre.',
    color: 'blue',
    gradient: 'from-blue-600 to-blue-400',
  },
  {
    icon: Trophy,
    target: 3,
    suffix: 'rd',
    label: 'University Merit Rank',
    description: 'Ranked 3rd in University Merit List for M.Sc. Computer Science (2022–2023) at Gondwana University with a CGPA of 8.64.',
    color: 'amber',
    gradient: 'from-amber-500 to-yellow-400',
  },
  {
    icon: FolderCheck,
    target: 5,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Successfully delivered multiple freelance web development projects with positive client feedback and end-to-end execution.',
    color: 'teal',
    gradient: 'from-teal-600 to-teal-400',
  },
  {
    icon: TrendingUp,
    target: 40,
    suffix: '%',
    label: 'MIS Efficiency Improved',
    description: 'Improved reporting efficiency and data accuracy through structured MIS frameworks, ERP integrations, and optimized data management practices.',
    color: 'purple',
    gradient: 'from-purple-600 to-indigo-500',
  },
];

const colorMap: Record<string, { bg: string; icon: string; number: string }> = {
  blue:   { bg: 'bg-blue-50 dark:bg-blue-900/20',   icon: 'text-blue-600 dark:text-blue-400',   number: 'text-blue-600 dark:text-blue-400' },
  amber:  { bg: 'bg-amber-50 dark:bg-amber-900/20', icon: 'text-amber-600 dark:text-amber-400', number: 'text-amber-600 dark:text-amber-400' },
  teal:   { bg: 'bg-teal-50 dark:bg-teal-900/20',   icon: 'text-teal-600 dark:text-teal-400',   number: 'text-teal-600 dark:text-teal-400' },
  purple: { bg: 'bg-purple-50 dark:bg-purple-900/20',icon:'text-purple-600 dark:text-purple-400',number:'text-purple-600 dark:text-purple-400' },
};

function CounterCard({ achievement }: { achievement: typeof ACHIEVEMENTS[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const Icon = achievement.icon;
  const c = colorMap[achievement.color];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const steps = 60;
    const increment = achievement.target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= achievement.target) {
        setCount(achievement.target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, achievement.target]);

  return (
    <div ref={ref} className="card-hover bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-7">
      <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center mb-5`}>
        <Icon size={26} className={c.icon} />
      </div>
      <div className={`text-4xl font-extrabold ${c.number} mb-1`}>
        {count}{achievement.suffix}
      </div>
      <div className="text-base font-bold text-slate-800 dark:text-slate-200 mb-3">{achievement.label}</div>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{achievement.description}</p>
    </div>
  );
}

export function AchievementsSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="achievements" className="py-24 bg-slate-50 dark:bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Achievements"
            title="Key"
            highlight="Milestones"
            subtitle="Measurable impact delivered through dedication, expertise, and continuous improvement."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((a) => (
              <CounterCard key={a.label} achievement={a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
