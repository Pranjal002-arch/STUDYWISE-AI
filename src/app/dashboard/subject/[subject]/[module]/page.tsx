'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useParams, useRouter } from 'next/navigation';
import RoadmapContent from '../roadmap-content';
import { pyqData } from '@/lib/pyq-data';
import { assessmentData, type AssessmentTask } from '@/lib/assessment-data';
import {
  BookOpen, HelpCircle, Download, CheckCircle2, ArrowLeft, Circle,
  Code2, FlaskConical, Bug, Lightbulb, PenLine, Cpu, Database,
  Globe, Shield, Brain, Network, GitBranch, Terminal, Layers,
  BookOpenCheck, Trophy, Star, Flame, Calculator, TrendingUp,
  MessageSquare, Wrench, ClipboardList,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { markModuleViewed, unmarkModuleViewed, isModuleComplete } from '@/lib/results-store';

const sectionColors: Record<number, { border: string; badge: string; icon: string }> = {
  0: { border: 'border-blue-500/30',    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30',       icon: 'text-blue-400'    },
  1: { border: 'border-violet-500/30',  badge: 'bg-violet-500/10 text-violet-400 border-violet-500/30', icon: 'text-violet-400'  },
  2: { border: 'border-emerald-500/30', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30', icon: 'text-emerald-400' },
};

// ── Mark Complete Footer ────────────────────────────────────────────────────
function MarkCompleteBar({
  subjectName,
  moduleName,
  canMark,
  hint,
}: {
  subjectName: string;
  moduleName: string;
  canMark: boolean;
  hint?: string;
}) {
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDone(isModuleComplete(subjectName, moduleName));
  }, [subjectName, moduleName]);

  const handleMark = () => {
    if (done) {
      unmarkModuleViewed(subjectName, moduleName);
      setDone(false);
    } else {
      markModuleViewed(subjectName, moduleName);
      setDone(true);
    }
  };

  return (
    <div className="sticky bottom-0 mt-8 border-t border-slate-700/50 bg-slate-950/90 backdrop-blur-sm px-4 py-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          {mounted && done ? (
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5" />
              Module marked as complete!
            </div>
          ) : (
            <div className="text-sm text-slate-400">
              {canMark ? 'Ready to mark this module as complete?' : hint}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.back()}
            className="gap-2 border-slate-700 text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          {mounted && done ? (
            <Button
              size="sm"
              variant="outline"
              onClick={handleMark}
              className="gap-2 border-emerald-500/40 text-emerald-400 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400"
            >
              <CheckCircle2 className="h-4 w-4" /> Completed — Undo
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={handleMark}
              disabled={!canMark}
              className={cn(
                'gap-2 transition-all',
                canMark
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'opacity-40 cursor-not-allowed bg-slate-700 text-slate-400'
              )}
            >
              <Circle className="h-4 w-4" /> Mark as Complete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── PYQ Content ─────────────────────────────────────────────────────────────
function PYQContent({ subjectName }: { subjectName: string }) {
  const data = pyqData[subjectName];
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPDF = () => {
    if (!data) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${subjectName} - Previous Year Questions</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Times New Roman', serif; padding: 40px; color: #000; font-size: 13px; line-height: 1.6; }
          h1 { font-size: 20px; font-weight: bold; text-align: center; margin-bottom: 4px; }
          .subject { text-align: center; font-size: 13px; color: #555; margin-bottom: 20px; }
          .divider { border: none; border-top: 2px solid #000; margin: 12px 0; }
          .section-title { font-size: 15px; font-weight: bold; margin: 20px 0 4px; }
          .instruction { font-size: 12px; font-style: italic; color: #444; margin-bottom: 10px; }
          ol { padding-left: 20px; }
          li { margin-bottom: 10px; }
          .marks { float: right; font-weight: bold; font-size: 12px; }
          @media print { body { padding: 30px; } }
        </style>
      </head>
      <body>
        <h1>Previous Year Questions</h1>
        <p class="subject">${subjectName}</p>
        <hr class="divider" />
        ${data.sections.map((section) => `
          <div class="section-title">${section.title}</div>
          <div class="instruction">${section.instruction}</div>
          <ol>
            ${section.questions.map((q) => `
              <li>
                <span class="marks">[${q.marks ?? ''} marks]</span>
                ${q.question}
              </li>
            `).join('')}
          </ol>
        `).join('')}
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => { printWindow.print(); printWindow.close(); }, 500);
    setDownloaded(true);
  };

  if (!data) {
    return (
      <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
        <div>
          <p className="text-sm text-muted-foreground">{subjectName}</p>
          <h1 className="text-3xl font-bold tracking-tight">Previous Year Questions</h1>
        </div>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <HelpCircle className="h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">No previous year questions available for this subject yet.</p>
          </CardContent>
        </Card>
        <MarkCompleteBar
          subjectName={subjectName}
          moduleName="Previous Year Questions"
          canMark={true}
          hint="No questions available — you can still mark as complete."
        />
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{subjectName}</p>
          <h1 className="text-3xl font-bold tracking-tight">Previous Year Questions</h1>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">
            {data.sections.reduce((a, s) => a + s.questions.length, 0)} Questions
          </Badge>
          <Button size="sm" onClick={handleDownloadPDF} className={cn('gap-2', downloaded && 'bg-emerald-600 hover:bg-emerald-500')}>
            <Download className="h-4 w-4" />
            {downloaded ? 'Downloaded ✓' : 'Download PDF'}
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {data.sections.map((section, si) => {
          const colors = sectionColors[si] ?? sectionColors[0];
          return (
            <Card key={si} className={cn('border', colors.border)}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className={cn('h-5 w-5', colors.icon)} />
                    {section.title}
                  </CardTitle>
                  <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full border', colors.badge)}>
                    {section.instruction}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {section.questions.map((q, qi) => (
                    <li key={qi} className="flex items-start gap-3 rounded-xl border border-border/50 bg-muted/30 p-4 hover:bg-muted/50 transition-colors">
                      <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold border', colors.badge)}>
                        {qi + 1}
                      </span>
                      <div className="flex-1 flex items-start justify-between gap-4">
                        <p className="text-sm leading-relaxed text-foreground">{q.question}</p>
                        {q.marks && (
                          <Badge variant="secondary" className="shrink-0 text-xs">{q.marks} marks</Badge>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <MarkCompleteBar
        subjectName={subjectName}
        moduleName="Previous Year Questions"
        canMark={downloaded}
        hint="📥 Download the PDF first to mark this module as complete."
      />
    </div>
  );
}

// ── Roadmap wrapper with mark complete ──────────────────────────────────────
function RoadmapWithComplete({ subjectName }: { subjectName: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = document.querySelector('main');
    if (!container) return;
    const onScroll = () => {
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 100)
        setScrolled(true);
    };
    container.addEventListener('scroll', onScroll);
    onScroll();
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <RoadmapContent subjectName={subjectName} />
      <MarkCompleteBar
        subjectName={subjectName}
        moduleName="Roadmap"
        canMark={scrolled}
        hint="📖 Scroll through the roadmap to mark it as complete."
      />
    </>
  );
}

// ── Default module with mark complete ───────────────────────────────────────
function DefaultModuleWithComplete({ subjectName, moduleName }: { subjectName: string; moduleName: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = document.querySelector('main');
    if (!container) return;
    const onScroll = () => {
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 100) setScrolled(true);
    };
    container.addEventListener('scroll', onScroll);
    setTimeout(() => setScrolled(true), 3000);
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <p className="text-sm text-muted-foreground">{subjectName}</p>
            <h1 className="text-3xl font-bold tracking-tight">{moduleName}</h1>
          </div>
        </div>
        <Card>
          <CardHeader><CardTitle>{moduleName} Content</CardTitle></CardHeader>
          <CardContent>
            <p>Content for the {moduleName} module of {subjectName} will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
      <MarkCompleteBar
        subjectName={subjectName}
        moduleName={moduleName}
        canMark={scrolled}
        hint="⏳ Please view the content before marking as complete."
      />
    </>
  );
}

// ── Assessment Content ──────────────────────────────────────────────────────
const taskMeta: Record<AssessmentTask['type'], { icon: React.ElementType; color: string; badge: string }> = {
  'problem':      { icon: Calculator,     color: 'text-blue-400',    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
  'case-study':   { icon: TrendingUp,     color: 'text-amber-400',   badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  'viva':         { icon: MessageSquare,  color: 'text-violet-400',  badge: 'bg-violet-500/10 text-violet-400 border-violet-500/30' },
  'mini-project': { icon: Wrench,         color: 'text-emerald-400', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
};

function AssessmentContent({ subjectName }: { subjectName: string }) {
  const data = assessmentData[subjectName];
  const [checked, setChecked] = useState<Record<string, boolean[]>>({});

  useEffect(() => {
    if (!data) return;
    const init: Record<string, boolean[]> = {};
    data.tasks.forEach((t) => { init[t.id] = Array(t.items.length).fill(false); });
    setChecked(init);
  }, [data]);

  const totalChecked = Object.values(checked).flat().filter(Boolean).length;
  const totalItems   = data ? data.tasks.reduce((s, t) => s + t.items.length, 0) : 0;
  const allDone      = totalItems > 0 && totalChecked === totalItems;

  const toggle = (taskId: string, idx: number) =>
    setChecked((prev) => {
      const arr = [...(prev[taskId] ?? [])];
      arr[idx] = !arr[idx];
      return { ...prev, [taskId]: arr };
    });

  if (!data) {
    return (
      <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Review and Assessment</h1>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <ClipboardList className="h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">No assessment available for <span className="font-medium text-foreground">{subjectName}</span> yet.</p>
          </CardContent>
        </Card>
        <MarkCompleteBar subjectName={subjectName} moduleName="Review and Assessment" canMark={true} />
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm text-muted-foreground">{subjectName}</p>
          <h1 className="text-3xl font-bold tracking-tight">Review and Assessment</h1>
          <p className="text-sm text-slate-400 mt-1">{data.duration} · Total Marks: {data.totalMarks}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">{data.tasks.length} Tasks</Badge>
          <Badge
            className={cn('text-xs border', allDone
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-slate-700/50 text-slate-400 border-slate-600/30'
            )}
          >
            {totalChecked}/{totalItems} items checked
          </Badge>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full rounded-full bg-slate-700/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
          style={{ width: totalItems ? `${(totalChecked / totalItems) * 100}%` : '0%' }}
        />
      </div>

      {/* Task cards */}
      <div className="space-y-5">
        {data.tasks.map((task) => {
          const meta = taskMeta[task.type];
          const Icon = meta.icon;
          const taskChecked = checked[task.id] ?? [];
          const taskDone = taskChecked.length > 0 && taskChecked.every(Boolean);
          return (
            <Card key={task.id} className={cn('border transition-colors', taskDone ? 'border-emerald-500/30' : 'border-border/50')}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Icon className={cn('h-5 w-5 shrink-0', taskDone ? 'text-emerald-400' : meta.color)} />
                    {task.title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {taskDone && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Done
                      </span>
                    )}
                    <span className={cn('text-[11px] font-semibold px-2.5 py-1 rounded-full border', meta.badge)}>
                      {task.marks} marks
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2">
                  {task.items.map((item, idx) => (
                    <li
                      key={idx}
                      onClick={() => toggle(task.id, idx)}
                      className={cn(
                        'flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors select-none',
                        taskChecked[idx]
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : 'border-border/50 bg-muted/30 hover:bg-muted/50'
                      )}
                    >
                      <span className={cn(
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold border mt-0.5',
                        taskChecked[idx] ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : meta.badge
                      )}>
                        {taskChecked[idx] ? '✓' : idx + 1}
                      </span>
                      <p className={cn('text-sm leading-relaxed flex-1', taskChecked[idx] && 'line-through text-muted-foreground')}>
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <MarkCompleteBar
        subjectName={subjectName}
        moduleName="Review and Assessment"
        canMark={allDone}
        hint="✅ Check off all items in every task to mark this module as complete."
      />
    </div>
  );
}

// ── Quiz redirect ────────────────────────────────────────────────────────────
function QuizRedirect({ subjectName }: { subjectName: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(`/dashboard/subject/${encodeURIComponent(subjectName)}/quiz`);
  }, [subjectName, router]);
  return null;
}

// ── Main export ──────────────────────────────────────────────────────────────
export default function ModulePage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);
  const moduleName = decodeURIComponent(params.module as string);

  if (moduleName === 'Roadmap') return <RoadmapWithComplete subjectName={subjectName} />;
  if (moduleName === 'Previous Year Questions') return <PYQContent subjectName={subjectName} />;
  if (moduleName === 'Quizzes') return <QuizRedirect subjectName={subjectName} />;
  if (moduleName === 'Review and Assessment') return <AssessmentContent subjectName={subjectName} />;
  return <DefaultModuleWithComplete subjectName={subjectName} moduleName={moduleName} />;
}
