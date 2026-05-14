'use client';

import { BookOpenCheck, ChevronRight, FileText, HelpCircle, Map, GraduationCap, CheckCircle2, Circle, Lock } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { getSubjectScore } from '@/lib/results-store';
import { assessmentData } from '@/lib/assessment-data';

const allModules = [
  {
    name: 'Roadmap',
    description: 'Complete study plan with topics, priorities & placement tips.',
    icon: Map,
    gradient: 'from-blue-600 to-cyan-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    hover: 'hover:border-blue-500/50 hover:bg-blue-500/5',
    badge: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    badgeText: 'Start Here',
    iconColor: 'text-blue-400',
    completedBorder: 'border-blue-500/60',
    completedBg: 'bg-blue-500/10',
  },
  {
    name: 'Previous Year Questions',
    description: 'End semester question papers with section-wise breakdown.',
    icon: FileText,
    gradient: 'from-violet-600 to-purple-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    hover: 'hover:border-violet-500/50 hover:bg-violet-500/5',
    badge: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    badgeText: 'Exam Prep',
    iconColor: 'text-violet-400',
    completedBorder: 'border-violet-500/60',
    completedBg: 'bg-violet-500/10',
  },
  {
    name: 'Quizzes',
    description: 'AI-generated MCQs to test and strengthen your knowledge.',
    icon: HelpCircle,
    gradient: 'from-emerald-600 to-teal-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    hover: 'hover:border-emerald-500/50 hover:bg-emerald-500/5',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    badgeText: 'Practice',
    iconColor: 'text-emerald-400',
    completedBorder: 'border-emerald-500/60',
    completedBg: 'bg-emerald-500/10',
  },
  {
    name: 'Review and Assessment',
    description: 'Evaluate your understanding and track your progress.',
    icon: BookOpenCheck,
    gradient: 'from-amber-600 to-orange-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    hover: 'hover:border-amber-500/50 hover:bg-amber-500/5',
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    badgeText: 'Assess',
    iconColor: 'text-amber-400',
    completedBorder: 'border-amber-500/60',
    completedBg: 'bg-amber-500/10',
  },
];

export default function SubjectPage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);
  const hasAssessment = subjectName in assessmentData;
  const modules = hasAssessment ? allModules : allModules.slice(0, 3);

  const [completed, setCompleted] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCompleted(getSubjectScore(subjectName).completedModules ?? []);
  }, [subjectName]);

  const quizUnlocked = mounted && completed.includes('Roadmap') && completed.includes('Previous Year Questions');

  const handleToggle = (e: React.MouseEvent, moduleName: string) => {
    e.preventDefault();
    e.stopPropagation();
    // Completion is only set from inside the module page
  };

  const completedCount = mounted ? completed.length : 0;
  const progress = Math.round((completedCount / modules.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex-1 p-4 pt-6 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Subject</p>
              <h1 className="text-2xl font-bold text-white leading-tight">{subjectName}</h1>
            </div>
          </div>

          {/* Progress bar */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400 font-medium">Module Progress</p>
              <span className="text-xs font-bold text-white">{completedCount} / {modules.length} completed</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-700/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> All modules completed! 🎉
              </p>
            )}
          </div>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((module, index) => {
            const isDone = mounted && completed.includes(module.name);
            const isQuiz = module.name === 'Quizzes';
            const href = isQuiz
              ? `/dashboard/subject/${encodeURIComponent(subjectName)}/quiz`
              : `/dashboard/subject/${encodeURIComponent(subjectName)}/${encodeURIComponent(module.name)}`;
            return (
              <div key={index} className="relative">
                <Link
                  href={href}
                  className={cn(
                    'group relative flex flex-col gap-4 rounded-2xl border p-5 transition-all duration-200',
                    'hover:-translate-y-1 hover:shadow-xl',
                    isDone
                      ? cn('border-emerald-500/40 bg-emerald-500/5', module.hover)
                      : cn(module.bg, module.border, module.hover)
                  )}
                >
                  {/* Completed ribbon */}
                  {isDone && (
                    <div className="absolute top-0 right-0 flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-bl-xl rounded-tr-2xl">
                      <CheckCircle2 className="h-3 w-3" /> Done
                    </div>
                  )}
                  {/* Locked ribbon for quiz */}
                  {isQuiz && mounted && !quizUnlocked && !isDone && (
                    <div className="absolute top-0 right-0 flex items-center gap-1 bg-slate-700/80 border border-slate-600/50 text-slate-400 text-[10px] font-bold px-2.5 py-1 rounded-bl-xl rounded-tr-2xl">
                      <Lock className="h-3 w-3" /> Locked
                    </div>
                  )}

                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg',
                      isDone ? 'from-emerald-600 to-teal-500' : module.gradient
                    )}>
                      <module.icon className="h-6 w-6 text-white" />
                    </div>
                    {!isDone && (
                      <span className={cn(
                        'text-[10px] font-semibold px-2.5 py-1 rounded-full border uppercase tracking-wider',
                        module.badge
                      )}>
                        {module.badgeText}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <p className={cn('font-bold text-base', isDone ? 'text-emerald-300' : 'text-white')}>
                      {module.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{module.description}</p>
                  </div>

                  {/* Footer */}
                  <div className={cn(
                    'flex items-center gap-1 text-xs font-medium transition-all',
                    isDone ? 'text-emerald-400' : module.iconColor
                  )}>
                    <span>{isDone ? 'Review again' : 'Open module'}</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>

                  {/* Gradient overlay */}
                  <div className={cn(
                    'absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none',
                    module.gradient
                  )} />
                </Link>

                {/* Mark as complete button — outside the Link */}
                <div
                  className={cn(
                    'absolute bottom-4 right-4 flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 z-10 pointer-events-none',
                    isDone
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : 'bg-slate-800/80 border-slate-600/30 text-slate-600'
                  )}
                >
                  {isDone
                    ? <><CheckCircle2 className="h-3.5 w-3.5" /> Completed</>
                    : <><Circle className="h-3.5 w-3.5" /> Not viewed</>
                  }
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
