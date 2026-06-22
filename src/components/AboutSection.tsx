'use client';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { SectionHeader } from '@/components/SectionHeader';
import { Users, Trophy, Clock, FolderOpen, Database, BarChart3, Code, GraduationCap } from 'lucide-react';

const STATS = [
  { icon: Users, value: '300+', label: 'Trainees Trained', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: Trophy, value: 'Rank #3', label: 'University Merit', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20' },
  { icon: Clock, value: '2+ Yrs', label: 'Professional Exp.', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  { icon: FolderOpen, value: '5+', label: 'Projects Delivered', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20' },
];

const HIGHLIGHTS = [
  { icon: Database, text: 'Power BI, MIS Reporting & Data Management' },
  { icon: Users, text: 'Trained 300+ learners in digital skills & data operations' },
  { icon: BarChart3, text: 'ERP, SDMS, LMS platforms & trainee lifecycle management' },
  { icon: Code, text: 'ASP.NET, C#, HTML/CSS/JS & SQL Server web development' },
  { icon: GraduationCap, text: 'M.Sc. Computer Science — CGPA 8.64, Ranked 3rd in University' },
];

export function AboutSection() {
  const sectionRef = useFadeInOnScroll<HTMLDivElement>();
  const statsRef = useFadeInOnScroll<HTMLDivElement>(0.1);

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={sectionRef} className="fade-in-section">
          <SectionHeader
            badge="About Me"
            title="Who I"
            highlight="Am"
            subtitle="Passionate about bridging technology and education to empower individuals and organizations through data-driven solutions and digital skills."
          />

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left: text */}
            <div className="space-y-5">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                I'm <strong className="text-slate-900 dark:text-slate-100">Pratiksha S. Mohitkar</strong> — a M.Sc. Computer Science graduate
                (Gondwana University, CGPA 8.64) currently working as <strong className="text-blue-600 dark:text-blue-400">Data Management Lead & Associate Trainer</strong> at
                Adani Foundation – Adani Skill Development Centre, Chanda, Maharashtra.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                I specialize in delivering practical training to learners in digital skills, computer applications, MS Office, AI foundations,
                data entry operations, and online tools. I manage MIS reporting, trainee databases, assessments, and documentation using
                ERP, SDMS, and LMS platforms.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                As a <strong className="text-slate-900 dark:text-slate-100">Freelance Web Developer</strong> (March 2022 – October 2024), I designed
                and developed custom web applications using ASP.NET, C#, HTML, CSS, JavaScript, and SQL Server — delivering end-to-end
                responsive, business-oriented solutions for clients.
              </p>

              {/* Highlights list */}
              <ul className="space-y-2.5 pt-2">
                {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Icon size={13} className="text-blue-600 dark:text-blue-400" />
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: stats */}
            <div ref={statsRef} className="fade-in-section grid grid-cols-2 gap-5">
              {STATS.map(({ icon: Icon, value, label, color, bg }, i) => (
                <div
                  key={label}
                  className={`card-hover rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm text-center delay-${(i + 1) * 100}`}
                >
                  <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mx-auto mb-3`}>
                    <Icon size={22} className={color} />
                  </div>
                  <div className={`text-3xl font-extrabold ${color} mb-1`}>{value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
