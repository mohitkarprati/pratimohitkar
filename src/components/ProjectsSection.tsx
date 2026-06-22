'use client';
import { useFadeInOnScroll } from '@/hooks/useFadeInOnScroll';
import { SectionHeader } from '@/components/SectionHeader';
import { ExternalLink, GitFork, Home, User, Database, Globe } from 'lucide-react';

const PROJECTS = [
  {
    icon: Home,
    title: 'Real Estate Website',
    description:
      'A full-featured real estate platform with property listings, pricing, images, and location details. Integrates Google Maps for property navigation and nearby location visibility, with advanced filtering and search by location, price, and property type.',
    tech: ['ASP.NET', 'C#', 'HTML', 'CSS', 'JavaScript', 'SQL Server'],
    features: ['Property Listings', 'Google Maps Integration', 'Search & Filtering', 'Responsive Design', 'User Authentication'],
    gradient: 'from-blue-600 via-blue-500 to-indigo-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    techColor: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  },
  {
    icon: User,
    title: 'Personal Portfolio Website',
    description:
      'A modern, responsive personal portfolio website showcasing projects, skills, and professional achievements. Built with clean UI principles, featuring smooth navigation, project showcase sections, and a professional contact form.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Responsive Design', 'Project Showcase', 'Skills Presentation', 'Modern UI', 'Contact Form'],
    gradient: 'from-teal-600 via-teal-500 to-emerald-600',
    iconBg: 'bg-teal-100 dark:bg-teal-900/30',
    iconColor: 'text-teal-600 dark:text-teal-400',
    techColor: 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800',
  },
];

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
  const Icon = project.icon;

  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5">
      {/* Image placeholder with gradient overlay */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon size={64} className="text-white/30" />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-white font-semibold text-base flex items-center gap-2">
            <Globe size={18} /> View Project
          </span>
        </div>
        {/* Database icon badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1.5">
            <Database size={16} className="text-white/70" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">{project.title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{project.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.features.map((f) => (
            <span key={f} className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
              {f}
            </span>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span key={t} className={`text-xs font-medium px-2.5 py-1 rounded-full border ${project.techColor}`}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href="#"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold hover:shadow-md hover:shadow-blue-600/30 transition-all duration-200"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
          <a
            href="#"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200"
          >
            <GitFork size={14} /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const ref = useFadeInOnScroll<HTMLDivElement>();

  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="fade-in-section">
          <SectionHeader
            badge="Projects"
            title="Featured"
            highlight="Work"
            subtitle="Handcrafted web applications delivering real-world solutions with modern technologies."
          />
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
