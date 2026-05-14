'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { useMemo, useEffect, useState } from 'react';
import { getAverageScore, getAllScores } from '@/lib/results-store';
import { TrendingUp, BarChart3, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

const fallbackScores: Record<string, number> = { '1': 85, '2': 78, '3': 92, '4': 81, '5': 75, '6': 88, '7': 70 };

const SEM_COLORS = [
  { c1: '#6366f1', c2: '#818cf8', glow: '#6366f150' },
  { c1: '#8b5cf6', c2: '#a78bfa', glow: '#8b5cf650' },
  { c1: '#ec4899', c2: '#f472b6', glow: '#ec489950' },
  { c1: '#14b8a6', c2: '#2dd4bf', glow: '#14b8a650' },
  { c1: '#f59e0b', c2: '#fbbf24', glow: '#f59e0b50' },
  { c1: '#10b981', c2: '#34d399', glow: '#10b98150' },
  { c1: '#3b82f6', c2: '#60a5fa', glow: '#3b82f650' },
];

function getGrade(score: number) {
  if (score >= 85) return { label: 'Excellent', color: '#34d399', bg: 'rgba(52,211,153,0.1)' };
  if (score >= 70) return { label: 'Good', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' };
  if (score >= 55) return { label: 'Average', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' };
  return { label: 'Needs Work', color: '#f87171', bg: 'rgba(248,113,113,0.1)' };
}

type Tab = 'bar' | 'line' | 'subjects';

export default function PerformanceChart() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSemester = searchParams.get('semester') || '1';
  const [scores, setScores] = useState<Record<string, number>>({});
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [animated, setAnimated] = useState(false);
  const [tab, setTab] = useState<Tab>('bar');
  const [subjectScores, setSubjectScores] = useState<{ subject: string; score: number; sem: string }[]>([]);

  useEffect(() => {
    setMounted(true);
    const computed: Record<string, number> = {};
    Object.entries(semesterSubjects).forEach(([sem, subs]) => {
      const subScores = subs.map(getAverageScore).filter((s): s is number => s !== null);
      computed[sem] = subScores.length
        ? Math.round(subScores.reduce((a, b) => a + b, 0) / subScores.length)
        : fallbackScores[sem] ?? 75;
    });
    setScores(computed);
    setTimeout(() => setAnimated(true), 100);

    // Subject breakdown
    const all = getAllScores();
    const breakdown: { subject: string; score: number; sem: string }[] = [];
    Object.entries(semesterSubjects).forEach(([sem, subs]) => {
      subs.forEach((sub) => {
        const s = all[sub];
        if (s && s.quizScores.length > 0) {
          const avg = Math.round(s.quizScores.reduce((a, b) => a + b, 0) / s.quizScores.length);
          breakdown.push({ subject: sub, score: avg, sem });
        }
      });
    });
    setSubjectScores(breakdown.sort((a, b) => b.score - a.score));
  }, []);

  const chartData = useMemo(() =>
    Object.keys(semesterSubjects).map((sem) => ({
      sem,
      label: `Sem ${sem}`,
      score: mounted ? (scores[sem] ?? fallbackScores[sem] ?? 75) : (fallbackScores[sem] ?? 75),
    })),
  [scores, mounted]);

  const handleClick = (sem: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('semester', sem);
    router.push(`/dashboard?${params.toString()}`);
  };

  const chartH = 160;
  const maxScore = Math.max(...chartData.map((d) => d.score), 1);

  // Line chart path
  const linePoints = chartData.map((d, i) => {
    const x = (i / (chartData.length - 1)) * 100;
    const y = 100 - (d.score / 100) * 90;
    return { x, y, ...d };
  });
  const linePath = linePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L 100 100 L 0 100 Z`;

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'bar', label: 'Bar Chart', icon: BarChart3 },
    { id: 'line', label: 'Trend', icon: TrendingUp },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
  ];

  return (
    <div className="w-full select-none space-y-4">

      {/* Tab switcher */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
              tab === id ? 'text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
            )}
            style={tab === id ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(139,92,246,0.3))', border: '1px solid rgba(139,92,246,0.3)' } : {}}
          >
            <Icon className="h-3 w-3" />
            {label}
          </button>
        ))}
      </div>

      {/* ── BAR CHART ── */}
      {tab === 'bar' && (
        <div className="w-full">
          {/* Y-axis grid lines */}
          <div className="relative" style={{ height: chartH + 48 }}>
            {[25, 50, 75, 100].map((tick) => (
              <div
                key={tick}
                className="absolute left-0 right-0 flex items-center gap-2"
                style={{ bottom: (tick / 100) * chartH + 32 }}
              >
                <span className="text-[9px] text-slate-700 w-6 text-right shrink-0">{tick}</span>
                <div className="flex-1 border-t border-dashed border-white/5" />
              </div>
            ))}

            {/* Bars */}
            <div className="absolute bottom-8 left-8 right-0 flex items-end justify-between gap-2">
              {chartData.map((d, i) => {
                const cfg = SEM_COLORS[i % SEM_COLORS.length];
                const isActive = currentSemester === d.sem;
                const isHovered = hovered === d.sem;
                const highlight = isActive || isHovered;
                const barH = animated ? Math.max((d.score / 100) * chartH, 8) : 4;
                const grade = getGrade(d.score);

                return (
                  <div
                    key={d.sem}
                    className="relative flex flex-col items-center cursor-pointer flex-1 group"
                    onClick={() => handleClick(d.sem)}
                    onMouseEnter={() => setHovered(d.sem)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Tooltip */}
                    <div
                      className="absolute z-20 pointer-events-none transition-all duration-200"
                      style={{
                        bottom: barH + 12,
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                      }}
                    >
                      <div
                        className="rounded-xl px-3 py-2 text-center whitespace-nowrap shadow-2xl"
                        style={{ background: '#0d1526', border: '1px solid rgba(139,92,246,0.3)', backdropFilter: 'blur(12px)' }}
                      >
                        <p className="text-white font-black text-sm">{d.score}%</p>
                        <p className="text-[10px] font-semibold" style={{ color: grade.color }}>{grade.label}</p>
                      </div>
                      <div className="w-2 h-2 mx-auto -mt-1 rotate-45" style={{ background: '#0d1526', border: '1px solid rgba(139,92,246,0.3)', borderTop: 'none', borderLeft: 'none' }} />
                    </div>

                    {/* Score label */}
                    <span
                      className="text-[10px] font-black mb-1 transition-all duration-300 tabular-nums"
                      style={{ color: highlight ? cfg.c1 : 'transparent' }}
                    >
                      {d.score}%
                    </span>

                    {/* Bar */}
                    <div className="relative w-full" style={{ height: chartH }}>
                      {/* Glow */}
                      {highlight && (
                        <div
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full blur-xl transition-all duration-300"
                          style={{ width: '70%', height: barH * 0.5, background: cfg.c1, opacity: 0.4 }}
                        />
                      )}
                      {/* Bar fill */}
                      <div
                        className="absolute bottom-0 left-0 right-0 overflow-hidden"
                        style={{
                          height: barH,
                          borderRadius: '8px 8px 3px 3px',
                          background: highlight
                            ? `linear-gradient(180deg, ${cfg.c1}, ${cfg.c2}80)`
                            : `linear-gradient(180deg, ${cfg.c1}60, ${cfg.c2}30)`,
                          transition: 'height 0.9s cubic-bezier(0.34,1.56,0.64,1), background 0.3s ease',
                          boxShadow: highlight ? `0 0 20px ${cfg.glow}, inset 0 1px 0 rgba(255,255,255,0.2)` : 'none',
                        }}
                      >
                        {/* Shine */}
                        <div className="absolute top-0 left-[15%] w-[12%] h-full rounded-full opacity-20" style={{ background: 'white' }} />
                        <div className="absolute top-0 left-0 right-0 h-[6px] rounded-t-lg opacity-30" style={{ background: 'white' }} />
                        {/* Active border */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-[8px_8px_3px_3px]" style={{ boxShadow: `inset 0 0 0 1.5px ${cfg.c1}` }} />
                        )}
                      </div>
                    </div>

                    {/* Label */}
                    <span className={cn('text-[10px] font-semibold mt-1.5 transition-colors', highlight ? 'text-white' : 'text-slate-600')}>
                      {d.label}
                    </span>
                    {/* Active dot */}
                    <div
                      className="mt-1 rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? 6 : 3, height: isActive ? 6 : 3,
                        background: isActive ? cfg.c1 : 'transparent',
                        boxShadow: isActive ? `0 0 8px ${cfg.c1}` : 'none',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── LINE CHART (Trend) ── */}
      {tab === 'line' && (
        <div className="w-full">
          <svg viewBox="0 0 100 110" className="w-full" style={{ height: 200 }} preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <filter id="lineGlow">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Grid lines */}
            {[25, 50, 75].map((tick) => {
              const y = 100 - (tick / 100) * 90;
              return (
                <g key={tick}>
                  <line x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="2 2" />
                  <text x="0" y={y - 1} fontSize="3.5" fill="#475569">{tick}%</text>
                </g>
              );
            })}

            {/* Area fill */}
            <path d={areaPath} fill="url(#lineGrad)" />

            {/* Line */}
            <path d={linePath} fill="none" stroke="url(#strokeGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#lineGlow)" />

            {/* Data points */}
            {linePoints.map((p, i) => {
              const cfg = SEM_COLORS[i % SEM_COLORS.length];
              const isActive = currentSemester === p.sem;
              return (
                <g key={p.sem} style={{ cursor: 'pointer' }} onClick={() => handleClick(p.sem)}>
                  <circle cx={p.x} cy={p.y} r={isActive ? 2.5 : 1.8} fill={cfg.c1} filter="url(#lineGlow)" />
                  {isActive && <circle cx={p.x} cy={p.y} r="4" fill="none" stroke={cfg.c1} strokeWidth="0.8" opacity="0.5" />}
                  <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="3" fill={cfg.c1} fontWeight="bold">{p.score}%</text>
                  <text x={p.x} y="107" textAnchor="middle" fontSize="3" fill="#475569">{p.label}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* ── SUBJECT BREAKDOWN ── */}
      {tab === 'subjects' && (
        <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(139,92,246,0.3) transparent' }}>
          {subjectScores.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <BookOpen className="h-8 w-8 text-slate-700 mb-2" />
              <p className="text-sm text-slate-500">No quiz data yet</p>
              <p className="text-xs text-slate-600 mt-1">Complete quizzes to see subject breakdown</p>
            </div>
          ) : (
            subjectScores.map((s, i) => {
              const grade = getGrade(s.score);
              const cfg = SEM_COLORS[(parseInt(s.sem) - 1) % SEM_COLORS.length];
              return (
                <div key={s.subject} className="flex items-center gap-3 group">
                  <span className="text-[10px] text-slate-600 w-4 text-right shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300 truncate font-medium">{s.subject}</span>
                      <span className="text-xs font-black ml-2 shrink-0" style={{ color: grade.color }}>{s.score}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: animated ? `${s.score}%` : '0%',
                          background: `linear-gradient(90deg, ${cfg.c1}, ${cfg.c2})`,
                          boxShadow: `0 0 8px ${cfg.glow}`,
                          transitionDelay: `${i * 50}ms`,
                        }}
                      />
                    </div>
                  </div>
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                    style={{ color: grade.color, background: grade.bg }}
                  >
                    {grade.label}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 flex-wrap pt-1">
        {[
          { label: 'Excellent', color: '#34d399' },
          { label: 'Good', color: '#60a5fa' },
          { label: 'Average', color: '#fbbf24' },
          { label: 'Needs Work', color: '#f87171' },
        ].map((g) => (
          <div key={g.label} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: g.color, boxShadow: `0 0 6px ${g.color}` }} />
            <span className="text-[10px] text-slate-500">{g.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
