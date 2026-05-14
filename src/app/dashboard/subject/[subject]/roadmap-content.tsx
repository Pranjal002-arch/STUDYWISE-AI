'use client';

import { roadmaps, RoadmapSection } from '@/lib/roadmap-data';
import {
  Target, CheckCircle, Lightbulb, BookOpen,
  HelpCircle, AlertTriangle, Map, Flame, Star, Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type RoadmapContentProps = { subjectName: string };

const variantConfig: Record<string, {
  icon: React.ElementType;
  iconColor: string;
  bg: string;
  border: string;
  badge: string;
  badgeText: string;
  dot: string;
}> = {
  important: {
    icon: Flame,
    iconColor: 'text-emerald-400',
    bg: 'bg-emerald-500/5',
    border: 'border-emerald-500/30',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    badgeText: 'Must Master',
    dot: 'bg-emerald-400',
  },
  extra: {
    icon: Lightbulb,
    iconColor: 'text-amber-400',
    bg: 'bg-amber-500/5',
    border: 'border-amber-500/30',
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    badgeText: 'Bonus',
    dot: 'bg-amber-400',
  },
  practice: {
    icon: BookOpen,
    iconColor: 'text-blue-400',
    bg: 'bg-blue-500/5',
    border: 'border-blue-500/30',
    badge: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    badgeText: 'Practice',
    dot: 'bg-blue-400',
  },
  questions: {
    icon: HelpCircle,
    iconColor: 'text-violet-400',
    bg: 'bg-violet-500/5',
    border: 'border-violet-500/30',
    badge: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    badgeText: 'Interview Q&A',
    dot: 'bg-violet-400',
  },
  default: {
    icon: Target,
    iconColor: 'text-slate-400',
    bg: 'bg-slate-800/40',
    border: 'border-slate-700/50',
    badge: 'bg-slate-700/50 text-slate-400 border-slate-600/50',
    badgeText: 'Info',
    dot: 'bg-slate-400',
  },
};

function getConfig(variant?: RoadmapSection['variant']) {
  return variantConfig[variant ?? 'default'] ?? variantConfig.default;
}

export default function RoadmapContent({ subjectName }: RoadmapContentProps) {
  const roadmap = roadmaps[subjectName];

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex-1 p-4 pt-6 md:p-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center py-24 text-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/30">
            <AlertTriangle className="h-10 w-10 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Roadmap Not Found</h2>
          <p className="text-slate-400 max-w-sm">
            A detailed roadmap for <span className="text-white font-semibold">{subjectName}</span> has not been created yet.
          </p>
        </div>
      </div>
    );
  }

  const totalSections = roadmap.sections.filter(s => s.title).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex-1 p-4 pt-6 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25">
              <Map className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Study Roadmap</p>
              <h1 className="text-2xl font-bold text-white leading-tight">{roadmap.title}</h1>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-slate-800/60 border border-slate-700/50 px-3 py-2">
              <Star className="h-4 w-4 text-amber-400" />
              <span className="text-xs text-slate-300 font-medium">{totalSections} Topics</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-3 py-2">
              <Flame className="h-4 w-4 text-emerald-400" />
              <span className="text-xs text-emerald-300 font-medium">Placement Focused</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-violet-500/10 border border-violet-500/20 px-3 py-2">
              <Zap className="h-4 w-4 text-violet-400" />
              <span className="text-xs text-violet-300 font-medium">Interview Ready</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-violet-500/20 to-transparent" />

          <div className="space-y-4">
            {roadmap.sections.map((section, index) => {
              const config = getConfig(section.variant);
              const Icon = config.icon;

              return (
                <div key={index} className="relative flex gap-4">
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm',
                      config.bg, config.border
                    )}>
                      <Icon className={cn('h-5 w-5', config.iconColor)} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className={cn(
                    'flex-1 rounded-2xl border p-5 transition-all hover:shadow-lg hover:-translate-y-0.5',
                    config.bg, config.border
                  )}>
                    {section.title && (
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-white">{section.title}</h3>
                        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider', config.badge)}>
                          {config.badgeText}
                        </span>
                      </div>
                    )}

                    {Array.isArray(section.content) ? (
                      <ul className="space-y-2">
                        {section.content.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <div className={cn('mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0', config.dot)} />
                            <span
                              className="text-sm text-slate-300 leading-relaxed"
                              dangerouslySetInnerHTML={{
                                __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>'),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-300 leading-relaxed">{section.content}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer tip */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">
          <Lightbulb className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-slate-400 leading-relaxed">
            Focus on <span className="text-emerald-400 font-semibold">Must Master</span> topics first, then move to{' '}
            <span className="text-violet-400 font-semibold">Interview Q&A</span> and{' '}
            <span className="text-blue-400 font-semibold">Practice</span> sections for placement preparation.
          </p>
        </div>

      </div>
    </div>
  );
}
