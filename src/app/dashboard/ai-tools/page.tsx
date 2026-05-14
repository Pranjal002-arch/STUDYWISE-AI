'use client';

import {
  Sparkles, Lightbulb, Presentation, FileText,
  Code, PenSquare, Calculator, ArrowRight, Zap, Brain,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const aiTools = [
  {
    title: 'Interview Readiness',
    description: 'Practice with Shanaya, your AI interviewer. Get real-time feedback, scores, and tips to ace any technical interview.',
    icon: Sparkles,
    href: '/dashboard/interview',
    gradient: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/25',
    border: 'border-amber-500/20',
    hover: 'hover:border-amber-500/50',
    bg: 'from-amber-500/10 to-orange-500/5',
    badge: 'Most Popular',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  },
  {
    title: 'Personalized Recommendations',
    description: 'AI-powered study suggestions based on your quiz scores, weak subjects, and learning patterns.',
    icon: Lightbulb,
    href: '/dashboard',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/25',
    border: 'border-violet-500/20',
    hover: 'hover:border-violet-500/50',
    bg: 'from-violet-500/10 to-purple-500/5',
    badge: 'Smart',
    badgeColor: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  },
  {
    title: 'AI Presentation Maker',
    description: 'Transform your notes into stunning slide decks in seconds. Perfect for seminars, vivas, and project presentations.',
    icon: Presentation,
    href: '/dashboard/ai-tools/presentation',
    gradient: 'from-rose-500 to-pink-600',
    glow: 'shadow-rose-500/25',
    border: 'border-rose-500/20',
    hover: 'hover:border-rose-500/50',
    bg: 'from-rose-500/10 to-pink-500/5',
    badge: 'Creative',
    badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  },
  {
    title: 'AI Resume Builder',
    description: 'Craft a job-winning resume tailored to your skills and target role with intelligent AI suggestions.',
    icon: FileText,
    href: '/dashboard/ai-tools/resume',
    gradient: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/25',
    border: 'border-emerald-500/20',
    hover: 'hover:border-emerald-500/50',
    bg: 'from-emerald-500/10 to-teal-500/5',
    badge: 'Career',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  },
  {
    title: 'Code Explainer',
    description: 'Paste any code snippet and get a clear, line-by-line explanation. Supports C, C++, Java, Python, and more.',
    icon: Code,
    href: '/dashboard/ai-tools/code-examiner',
    gradient: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/25',
    border: 'border-blue-500/20',
    hover: 'hover:border-blue-500/50',
    bg: 'from-blue-500/10 to-cyan-500/5',
    badge: 'Dev',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  },
  {
    title: 'Essay Writer',
    description: 'From brainstorming to polished final draft — get AI assistance for essays, reports, and technical write-ups.',
    icon: PenSquare,
    href: '/dashboard/ai-tools/essay-writer',
    gradient: 'from-pink-500 to-fuchsia-600',
    glow: 'shadow-pink-500/25',
    border: 'border-pink-500/20',
    hover: 'hover:border-pink-500/50',
    bg: 'from-pink-500/10 to-fuchsia-500/5',
    badge: 'Writing',
    badgeColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  },
  {
    title: 'Math Problem Solver',
    description: 'Solve calculus, algebra, matrices, and more with step-by-step AI explanations. Your 24/7 math tutor.',
    icon: Calculator,
    href: '/dashboard/ai-tools/math-solver',
    gradient: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/25',
    border: 'border-orange-500/20',
    hover: 'hover:border-orange-500/50',
    bg: 'from-orange-500/10 to-red-500/5',
    badge: 'STEM',
    badgeColor: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  },
];

export default function AiToolsPage() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#060b14]">
      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto p-4 pt-6 md:p-8 space-y-10">

        {/* ── Hero ── */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-700/40 bg-gradient-to-br from-slate-900/90 via-slate-800/60 to-slate-900/90 backdrop-blur-sm p-8 md:p-12 shadow-2xl">
          {/* Background grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-violet-500/15 via-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="relative flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1.5 bg-violet-500/15 border border-violet-500/30 rounded-full px-3 py-1">
                  <Zap className="h-3 w-3 text-violet-400" />
                  <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">AI Powered</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                Explore{' '}
                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  AI Tools
                </span>
              </h1>
              <p className="text-slate-400 mt-3 text-base md:text-lg max-w-xl leading-relaxed">
                Supercharge your learning with 7 powerful AI tools — from interview prep to code explanation, all in one place.
              </p>
              <div className="flex items-center gap-4 mt-5 flex-wrap">
                <div className="flex items-center gap-1.5 text-sm text-slate-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>7 Tools Available</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-400">
                  <Brain className="h-3.5 w-3.5 text-blue-400" />
                  <span>Powered by Gemini AI</span>
                </div>
              </div>
            </div>

            {/* Floating icon cluster */}
            <div className="hidden md:flex items-center justify-center w-48 h-48 relative shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-blue-500/20 rounded-full blur-2xl" />
              <div className="relative grid grid-cols-3 gap-2">
                {[Sparkles, Code, Calculator, Lightbulb, Presentation, FileText, PenSquare].map((Icon, i) => (
                  <div key={i} className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/50 bg-slate-800/80 backdrop-blur-sm shadow-lg',
                    i === 3 && 'col-start-2'
                  )}>
                    <Icon className="h-5 w-5 text-slate-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Tools Grid ── */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aiTools.map((tool) => {
            const isHovered = hovered === tool.title;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                onMouseEnter={() => setHovered(tool.title)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-2xl border bg-slate-900/60 backdrop-blur-sm p-6 shadow-xl transition-all duration-300',
                  'hover:-translate-y-2 hover:shadow-2xl',
                  tool.border, tool.hover,
                  isHovered && tool.glow
                )}
              >
                {/* Gradient background on hover */}
                <div className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none',
                  tool.bg
                )} />

                {/* Glow orb */}
                <div className={cn(
                  'absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-gradient-to-br pointer-events-none',
                  tool.gradient
                )} />

                <div className="relative flex flex-col h-full gap-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className={cn(
                      'flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg transition-transform duration-300 group-hover:scale-110',
                      tool.gradient
                    )}>
                      <tool.icon className="h-7 w-7 text-white" />
                    </div>
                    <span className={cn(
                      'text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border',
                      tool.badgeColor
                    )}>
                      {tool.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors leading-tight">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed group-hover:text-slate-300 transition-colors">
                      {tool.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className={cn(
                    'flex items-center gap-2 text-sm font-semibold transition-all duration-200',
                    'text-slate-500 group-hover:text-white'
                  )}>
                    <span>Launch Tool</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── Bottom Banner ── */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-700/40 bg-gradient-to-r from-slate-900/80 via-violet-900/20 to-slate-900/80 p-6 md:p-8 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-blue-500/5 to-cyan-500/5 pointer-events-none" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-lg shadow-violet-500/30">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-lg">Ready to start learning smarter?</p>
                <p className="text-slate-400 text-sm">Pick any tool above and let AI do the heavy lifting.</p>
              </div>
            </div>
            <Link href="/dashboard/interview"
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl shrink-0">
              <Sparkles className="h-4 w-4" />
              Start with Interview Prep
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
