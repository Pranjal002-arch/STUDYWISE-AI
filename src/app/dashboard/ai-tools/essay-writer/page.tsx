'use client';

import { PenSquare, ArrowRight, CheckCircle2, Sparkles, FileText, BookOpen, SpellCheck, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const features = [
  { icon: FileText,    text: 'Generate a full essay from a topic',       color: 'text-pink-400',   bg: 'bg-pink-500/10'   },
  { icon: BookOpen,    text: 'Create outlines and introductions',         color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { icon: SpellCheck,  text: 'Fix grammar and spelling',                  color: 'text-cyan-400',   bg: 'bg-cyan-500/10'   },
  { icon: Wand2,       text: 'Improve sentence structure & vocabulary',   color: 'text-amber-400',  bg: 'bg-amber-500/10'  },
  { icon: Sparkles,    text: 'Add citations and references',              color: 'text-emerald-400',bg: 'bg-emerald-500/10'},
];

export default function EssayWriterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-12">
      <div className="max-w-2xl mx-auto space-y-10">

        {/* Hero */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pink-500/20 border border-pink-500/30 mb-2">
            <PenSquare className="h-8 w-8 text-pink-400" />
          </div>
          <h1 className="text-4xl font-bold text-white">Essay Writer</h1>
          <p className="text-slate-400 text-lg">AI-powered tools to help you write better essays, faster.</p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map(({ icon: Icon, text, color, bg }) => (
            <div key={text} className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 hover:border-pink-500/30 transition-colors">
              <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', bg)}>
                <Icon className={cn('h-5 w-5', color)} />
              </div>
              <p className="text-sm text-slate-300 leading-snug pt-1.5">{text}</p>
            </div>
          ))}
          {/* CTA card */}
          <div className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 hover:border-pink-500/30 transition-colors">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pink-500/10">
              <CheckCircle2 className="h-5 w-5 text-pink-400" />
            </div>
            <p className="text-sm text-slate-400 leading-snug pt-1.5">
              Designed to save time and help you write better, especially for assignments.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-pink-600 hover:bg-pink-500 text-white gap-2 px-8">
            <Link href="/dashboard/ai-tools/essay-writer/generate">
              Start Writing <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

      </div>
    </div>
  );
}
