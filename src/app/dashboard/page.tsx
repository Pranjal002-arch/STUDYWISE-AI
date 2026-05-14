'use client';

import { useSearchParams } from 'next/navigation';
import {
  Book, BrainCircuit, TrendingDown, BarChart2,
  Lightbulb, Trophy, Target, HelpCircle, CheckCircle2,
  Star, Mic, Zap, ArrowRight, Flame, TrendingUp,
} from 'lucide-react';
import PerformanceChart from './components/performance-chart';
import Recommendations from './components/recommendations';
import semesterSubjects from '@/lib/subjects';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useMemo, useEffect, useState } from 'react';
import { getUserProfile } from '@/lib/user-store';
import { getAverageScore, getAllScores, getInterviewReadiness, getCompletedSubjectsCount } from '@/lib/results-store';
import { assessmentData } from '@/lib/assessment-data';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function Speedometer({ value }: { value: number }) {
  const r = 54; const cx = 80; const cy = 74;
  const circumference = Math.PI * r;
  const progress = Math.min(Math.max(value, 0), 100) / 100;
  const dashOffset = circumference * (1 - progress);
  const needleAngle = -180 + progress * 180;
  const needleRad = (needleAngle * Math.PI) / 180;
  const nx = cx + 42 * Math.cos(needleRad);
  const ny = cy + 42 * Math.sin(needleRad);
  const color = value >= 75 ? '#34d399' : value >= 50 ? '#60a5fa' : value >= 25 ? '#fbbf24' : '#f87171';
  const label = value >= 75 ? 'Excellent' : value >= 50 ? 'Good' : value >= 25 ? 'Fair' : value > 0 ? 'Beginner' : 'Not started';

  return (
    <div className="flex flex-col items-center">
      <svg width="160" height="92" viewBox="0 0 160 92">
        <defs>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={dashOffset} filter="url(#glow2)"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.4,0,.2,1), stroke 0.4s ease' }} />
        {[0, 25, 50, 75, 100].map((tick) => {
          const a = ((-180 + (tick / 100) * 180) * Math.PI) / 180;
          return <line key={tick} x1={cx + (r - 16) * Math.cos(a)} y1={cy + (r - 16) * Math.sin(a)}
            x2={cx + (r - 8) * Math.cos(a)} y2={cy + (r - 8) * Math.sin(a)} stroke="#334155" strokeWidth="2" />;
        })}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={color} strokeWidth="3" strokeLinecap="round"
          filter="url(#glow2)" style={{ transition: 'all 1s cubic-bezier(.4,0,.2,1)' }} />
        <circle cx={cx} cy={cy} r="6" fill={color} filter="url(#glow2)" style={{ transition: 'fill 0.4s' }} />
        <circle cx={cx} cy={cy} r="3" fill="#0f172a" />
        <text x="24" y="88" fill="#475569" fontSize="9" textAnchor="middle">0</text>
        <text x="136" y="88" fill="#475569" fontSize="9" textAnchor="middle">100</text>
      </svg>
      <p className="text-3xl font-black -mt-1 tabular-nums" style={{ color }}>
        {value > 0 ? `${value}%` : '—'}
      </p>
      <span className="text-xs font-semibold mt-0.5 px-2.5 py-0.5 rounded-full" style={{ color, background: `${color}18` }}>{label}</span>
    </div>
  );
}

function StatCard({ title, value, sub, icon: Icon, accent }: {
  title: string; value: string; sub: string;
  icon: React.ElementType; accent: string;
}) {
  return (
    <div className={cn(
      'group relative overflow-hidden rounded-2xl border bg-[#0d1526]/80 backdrop-blur-sm p-5',
      'shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
      accent === 'blue' && 'border-blue-500/15 hover:border-blue-500/40',
      accent === 'red' && 'border-rose-500/15 hover:border-rose-500/40',
      accent === 'amber' && 'border-amber-500/15 hover:border-amber-500/40',
    )}>
      <div className={cn(
        'absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-10 pointer-events-none transition-all duration-500 group-hover:opacity-30 group-hover:scale-110',
        accent === 'blue' && 'bg-blue-500',
        accent === 'red' && 'bg-rose-500',
        accent === 'amber' && 'bg-amber-500',
      )} />
      <div className="relative">
        <div className={cn(
          'inline-flex h-10 w-10 items-center justify-center rounded-xl mb-4 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3',
          accent === 'blue' && 'bg-blue-500/15 text-blue-400',
          accent === 'red' && 'bg-rose-500/15 text-rose-400',
          accent === 'amber' && 'bg-amber-500/15 text-amber-400',
        )}>
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest mb-1">{title}</p>
        <p className="animate-count-up text-xl font-black text-white truncate leading-tight">{value}</p>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{sub}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const semester = searchParams.get('semester') || '1';
  const subjects = semesterSubjects[semester] || [];
  const [userName, setUserName] = useState('Student');
  const [weakest, setWeakest] = useState<string | null>(null);
  const [greeting, setGreeting] = useState('Good morning');
  const [mounted, setMounted] = useState(false);
  const [interviewReadiness, setInterviewReadiness] = useState(0);
  const [quizResults, setQuizResults] = useState<{ subject: string; best: number; attempts: number; avg: number }[]>([]);
  const [completedSubjects, setCompletedSubjects] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    setGreeting(getGreeting());
    setUserName(getUserProfile().name);
    setSelectedSubject(subjects[0] || '');
    setInterviewReadiness(getInterviewReadiness());
    // Load latest progress from DB then refresh UI
    import('@/lib/results-store').then(({ loadFromDB, getInterviewReadiness: getIR, getAllScores, getCompletedSubjectsCount: getCSC }) => {
      loadFromDB().then(() => {
        setInterviewReadiness(getIR());
        const allSubjects = Object.values(semesterSubjects).flat();
        const moduleMap: Record<string, string[]> = {};
        allSubjects.forEach((s) => {
          const base = ['Roadmap', 'Previous Year Questions', 'Quizzes'];
          if (s in assessmentData) base.push('Review and Assessment');
          moduleMap[s] = base;
        });
        setCompletedSubjects(getCSC(moduleMap));
        let lowestScore = Infinity; let lowestSubject: string | null = null;
        Object.values(semesterSubjects).flat().forEach((s) => {
          const score = getAverageScore(s);
          if (score !== null && score < lowestScore) { lowestScore = score; lowestSubject = s; }
        });
        setWeakest(lowestSubject);
        const allScores = getAllScores();
        const results = Object.values(allScores)
          .filter((s) => s.quizScores.length > 0)
          .map((s) => ({ subject: s.subject, best: Math.max(...s.quizScores), avg: Math.round(s.quizScores.reduce((a, b) => a + b, 0) / s.quizScores.length), attempts: s.quizScores.length }))
          .sort((a, b) => b.best - a.best);
        setQuizResults(results);
      });
    });
  }, [semester, subjects.join(',')]);

  const totalSubjects = Object.values(semesterSubjects).flat().length;
  const overallPct = Math.round((completedSubjects / totalSubjects) * 100);
  const emoji = greeting.includes('morning') ? '🌅' : greeting.includes('afternoon') ? '☀️' : '🌙';

  return (
    <div className="min-h-screen bg-[#070d1b]">
      {/* Ambient blobs — animated */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="animate-blob delay-0 absolute -top-60 -left-60 w-[500px] h-[500px] bg-blue-700/8 rounded-full blur-[120px]" />
        <div className="animate-blob delay-300 absolute top-1/2 -right-60 w-[400px] h-[400px] bg-violet-700/8 rounded-full blur-[120px]" />
        <div className="animate-blob delay-600 absolute bottom-0 left-1/4 w-[350px] h-[350px] bg-emerald-700/6 rounded-full blur-[100px]" />
        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <div key={i} className="animate-float absolute rounded-full opacity-20"
            style={{
              width: `${4 + (i % 4) * 3}px`, height: `${4 + (i % 4) * 3}px`,
              left: `${8 + i * 7.5}%`, top: `${10 + (i % 5) * 18}%`,
              background: ['#3b82f6','#8b5cf6','#34d399','#f59e0b','#ec4899'][i % 5],
              animationDelay: `${i * 0.4}s`, animationDuration: `${3 + (i % 3)}s`,
            }} />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto p-6 md:p-8 space-y-6">

        {/* ── Hero ── */}
        <div className="animate-fade-up delay-0 relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#0d1526] via-[#0f1a2e] to-[#0d1526] p-7 md:p-9 shadow-2xl animate-border-glow">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-600/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          {/* Spinning decorative ring */}
          <div className="animate-spin-slow absolute -top-16 -right-16 w-48 h-48 rounded-full border border-dashed border-violet-500/10 pointer-events-none" />
          <div className="animate-spin-slow absolute -bottom-10 -left-10 w-32 h-32 rounded-full border border-dashed border-blue-500/10 pointer-events-none" style={{animationDirection:'reverse'}} />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Animated SVG illustration */}
            <div className="hidden lg:block absolute right-48 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none select-none">
              <svg width="180" height="160" viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Orbiting rings */}
                <ellipse cx="90" cy="80" rx="70" ry="30" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 3" opacity="0.6">
                  <animateTransform attributeName="transform" type="rotate" from="0 90 80" to="360 90 80" dur="12s" repeatCount="indefinite" />
                </ellipse>
                <ellipse cx="90" cy="80" rx="50" ry="22" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 4" opacity="0.5">
                  <animateTransform attributeName="transform" type="rotate" from="360 90 80" to="0 90 80" dur="8s" repeatCount="indefinite" />
                </ellipse>
                {/* Central brain/book icon */}
                <circle cx="90" cy="80" r="22" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5">
                  <animate attributeName="r" values="22;24;22" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x="90" y="87" textAnchor="middle" fontSize="20" fill="#60a5fa">🎓</text>
                {/* Orbiting dots */}
                <circle cx="160" cy="80" r="5" fill="#3b82f6">
                  <animateTransform attributeName="transform" type="rotate" from="0 90 80" to="360 90 80" dur="12s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="90" cy="50" r="4" fill="#8b5cf6">
                  <animateTransform attributeName="transform" type="rotate" from="360 90 80" to="0 90 80" dur="8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="40" cy="80" r="3.5" fill="#34d399">
                  <animateTransform attributeName="transform" type="rotate" from="180 90 80" to="540 90 80" dur="10s" repeatCount="indefinite" />
                </circle>
                {/* Floating data points */}
                {[{x:30,y:20,d:'2s'},{x:150,y:25,d:'3s'},{x:20,y:130,d:'2.5s'},{x:155,y:135,d:'1.8s'}].map((p,i)=>(
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r="3" fill={['#3b82f6','#8b5cf6','#34d399','#f59e0b'][i]} opacity="0.7">
                      <animate attributeName="cy" values={`${p.y};${p.y-8};${p.y}`} dur={p.d} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;1;0.7" dur={p.d} repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
                {/* Connecting lines */}
                <line x1="90" y1="58" x2="90" y2="20" stroke="#3b82f6" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="90" y1="102" x2="90" y2="140" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.5s" repeatCount="indefinite" />
                </line>
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{emoji}</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-[0.15em]">{greeting}</span>
              </div>
              <h1 className="animate-fade-up delay-100 text-3xl md:text-4xl font-black text-white tracking-tight leading-none">
                {mounted ? userName : 'Student'}
              </h1>
              <p className="animate-fade-up delay-200 text-slate-500 mt-2 text-sm max-w-md">Your AI-powered learning journey is in progress. Keep pushing forward.</p>

              <div className="animate-fade-up delay-300 flex flex-wrap items-center gap-2 mt-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-400/8 border border-emerald-400/15 rounded-full px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Semester {semester} Active
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 bg-blue-400/8 border border-blue-400/15 rounded-full px-3 py-1">
                  <Flame className="h-3 w-3" />
                  {subjects.length} Subjects
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 bg-violet-400/8 border border-violet-400/15 rounded-full px-3 py-1">
                  <Zap className="h-3 w-3" />
                  {completedSubjects} Completed
                </span>
              </div>
            </div>

            {/* Progress ring */}
            <div className="animate-fade-in delay-400 flex flex-col items-center gap-2 shrink-0">
              <div className="animate-float relative w-28 h-28">
                <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
                  <circle cx="56" cy="56" r="46" fill="none" stroke="#1e293b" strokeWidth="8" />
                  <circle cx="56" cy="56" r="46" fill="none" stroke="url(#heroRing)" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 46}`}
                    strokeDashoffset={`${2 * Math.PI * 46 * (1 - completedSubjects / totalSubjects)}`}
                    style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }} />
                  <defs>
                    <linearGradient id="heroRing" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white">{overallPct}%</span>
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium tracking-wide">Overall Progress</span>
            </div>
          </div>
        </div>

        {/* ── Animated SVG Banner ── */}
        <div className="animate-fade-up delay-100 relative overflow-hidden rounded-2xl border border-white/5 bg-[#0d1526]/60 p-4">
          <svg width="100%" height="90" viewBox="0 0 900 90" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0"/>
                <stop offset="30%" stopColor="#3b82f6" stopOpacity="1"/>
                <stop offset="70%" stopColor="#8b5cf6" stopOpacity="1"/>
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
              </linearGradient>
              <filter id="glow3"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            {/* Animated sine wave */}
            <path d="M0,45 C75,15 150,75 225,45 C300,15 375,75 450,45 C525,15 600,75 675,45 C750,15 825,75 900,45" fill="none" stroke="url(#lineGrad)" strokeWidth="2" opacity="0.6" filter="url(#glow3)">
              <animate attributeName="d" dur="4s" repeatCount="indefinite"
                values="M0,45 C75,15 150,75 225,45 C300,15 375,75 450,45 C525,15 600,75 675,45 C750,15 825,75 900,45;
                        M0,45 C75,75 150,15 225,45 C300,75 375,15 450,45 C525,75 600,15 675,45 C750,75 825,15 900,45;
                        M0,45 C75,15 150,75 225,45 C300,15 375,75 450,45 C525,15 600,75 675,45 C750,15 825,75 900,45"/>
            </path>
            {/* Glowing dots on wave */}
            {[112,225,337,450,562,675,787].map((x,i)=>(
              <circle key={i} cx={x} cy="45" r="4" fill={['#3b82f6','#8b5cf6','#34d399','#f59e0b','#ec4899','#60a5fa','#a78bfa'][i]} filter="url(#glow3)">
                <animate attributeName="cy" values="45;20;45" dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
                <animate attributeName="opacity" values="1;0.5;1" dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
              </circle>
            ))}
            {/* Floating labels */}
            {[{x:80,t:'AI'},{x:250,t:'ML'},{x:430,t:'Data'},{x:610,t:'Quiz'},{x:790,t:'Learn'}].map((l,i)=>(
              <text key={i} x={l.x} y="80" textAnchor="middle" fontSize="10" fill="#475569" fontFamily="Inter,sans-serif">
                {l.t}
                <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2.5+i*0.4}s`} repeatCount="indefinite"/>
              </text>
            ))}
          </svg>
        </div>

        {/* ── Stat Cards ── */}
        <div className="animate-fade-up delay-200 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Current Subject" value={(selectedSubject || subjects[0]) || 'N/A'}
            sub={`Semester ${semester} · ${subjects.length} subjects`} icon={Book} accent="blue" />
          <StatCard title="Weakest Subject" value={mounted && weakest ? weakest : 'No data yet'}
            sub={mounted && weakest ? 'Lowest avg across all scores' : 'Complete quizzes to detect'} icon={TrendingDown} accent="red" />
          <StatCard title="Subjects Completed" value={`${completedSubjects} / ${totalSubjects}`}
            sub={completedSubjects > 0 ? "You're making great progress!" : 'Start your first semester!'} icon={Trophy} accent="amber" />

          {/* Interview Readiness */}
          <div className="group relative overflow-hidden rounded-2xl border border-violet-500/15 hover:border-violet-500/30 bg-[#0d1526]/80 backdrop-blur-sm p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-10 bg-violet-500 pointer-events-none group-hover:opacity-30 transition-all duration-500 group-hover:scale-110" />
            <div className="relative">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl mb-2 bg-violet-500/15 text-violet-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Mic className="h-5 w-5" />
              </div>
              <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest mb-1">Interview Readiness</p>
              <Speedometer value={mounted ? interviewReadiness : 0} />
              <p className="text-xs text-slate-500 mt-1 text-center">
                {interviewReadiness > 0 ? 'Based on Shanaya interview scores' : 'Complete an interview with Shanaya'}
              </p>
            </div>
          </div>
        </div>

        {/* ── Animated AI Brain ── */}
        <div className="animate-fade-up delay-300 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Neural network */}
          <div className="relative overflow-hidden rounded-2xl border border-blue-500/10 bg-[#0d1526]/80 p-4 flex items-center justify-center">
            <svg width="160" height="100" viewBox="0 0 160 100">
              <defs><filter id="ng"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              {/* Connections */}
              {[[20,25,80,15],[20,25,80,50],[20,25,80,85],[20,50,80,15],[20,50,80,50],[20,50,80,85],[20,75,80,50],[20,75,80,85],[80,15,140,35],[80,50,140,35],[80,50,140,65],[80,85,140,65]].map(([x1,y1,x2,y2],i)=>(
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="0.8" opacity="0.3">
                  <animate attributeName="opacity" values="0.3;0.7;0.3" dur={`${1.5+i*0.15}s`} repeatCount="indefinite"/>
                </line>
              ))}
              {/* Nodes layer 1 */}
              {[25,50,75].map((y,i)=>(<circle key={i} cx="20" cy={y} r="6" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" filter="url(#ng)"><animate attributeName="r" values="6;7.5;6" dur={`${2+i*0.3}s`} repeatCount="indefinite"/></circle>))}
              {/* Nodes layer 2 */}
              {[15,50,85].map((y,i)=>(<circle key={i} cx="80" cy={y} r="6" fill="#1e1a3f" stroke="#8b5cf6" strokeWidth="1.5" filter="url(#ng)"><animate attributeName="r" values="6;7.5;6" dur={`${1.8+i*0.4}s`} repeatCount="indefinite"/></circle>))}
              {/* Nodes layer 3 */}
              {[35,65].map((y,i)=>(<circle key={i} cx="140" cy={y} r="7" fill="#0f2a1f" stroke="#34d399" strokeWidth="1.5" filter="url(#ng)"><animate attributeName="r" values="7;9;7" dur={`${2.2+i*0.5}s`} repeatCount="indefinite"/></circle>))}
              {/* Travelling signal dots */}
              <circle r="3" fill="#60a5fa" filter="url(#ng)">
                <animateMotion dur="2s" repeatCount="indefinite" path="M20,25 L80,50 L140,35"/>
                <animate attributeName="opacity" values="0;1;1;0" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle r="3" fill="#a78bfa" filter="url(#ng)">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M20,75 L80,85 L140,65"/>
                <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" repeatCount="indefinite"/>
              </circle>
            </svg>
            <span className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-slate-500 font-semibold tracking-widest uppercase">Neural Network</span>
          </div>

          {/* DNA / helix */}
          <div className="relative overflow-hidden rounded-2xl border border-violet-500/10 bg-[#0d1526]/80 p-4 flex items-center justify-center">
            <svg width="80" height="100" viewBox="0 0 80 100">
              <defs><filter id="dg"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              {[0,1,2,3,4,5,6,7,8].map((i)=>{
                const y=8+i*10; const phase=i*0.7;
                const x1=40+28*Math.sin(phase); const x2=40-28*Math.sin(phase);
                return(
                  <g key={i}>
                    <line x1={x1} y1={y} x2={x2} y2={y} stroke="#8b5cf6" strokeWidth="1" opacity="0.4"/>
                    <circle cx={x1} cy={y} r="4" fill="#8b5cf6" filter="url(#dg)" opacity="0.8">
                      <animate attributeName="cx" values={`${x1};${x2};${x1}`} dur={`${3+i*0.1}s`} repeatCount="indefinite"/>
                    </circle>
                    <circle cx={x2} cy={y} r="4" fill="#34d399" filter="url(#dg)" opacity="0.8">
                      <animate attributeName="cx" values={`${x2};${x1};${x2}`} dur={`${3+i*0.1}s`} repeatCount="indefinite"/>
                    </circle>
                  </g>
                );
              })}
            </svg>
            <span className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-slate-500 font-semibold tracking-widest uppercase">Knowledge Helix</span>
          </div>

          {/* Radar chart */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/10 bg-[#0d1526]/80 p-4 flex items-center justify-center">
            <svg width="120" height="100" viewBox="0 0 120 100">
              <defs><filter id="rg"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              {[1,2,3].map(s=>(
                <polygon key={s} points={[0,1,2,3,4,5].map(i=>{const a=i*60-90;const r=s*14;return`${60+r*Math.cos(a*Math.PI/180)},${50+r*Math.sin(a*Math.PI/180)}`;}).join(' ')}
                  fill="none" stroke="#1e3a5f" strokeWidth="1"/>
              ))}
              {[0,1,2,3,4,5].map(i=>{const a=i*60-90;return<line key={i} x1="60" y1="50" x2={60+42*Math.cos(a*Math.PI/180)} y2={50+42*Math.sin(a*Math.PI/180)} stroke="#1e3a5f" strokeWidth="1"/>})}
              <polygon
                points={[0,1,2,3,4,5].map(i=>{const a=i*60-90;const r=[38,28,34,22,30,36][i];return`${60+r*Math.cos(a*Math.PI/180)},${50+r*Math.sin(a*Math.PI/180)}`;}).join(' ')}
                fill="#34d399" fillOpacity="0.15" stroke="#34d399" strokeWidth="1.5" filter="url(#rg)">
                <animate attributeName="points"
                  values={[
                    [38,28,34,22,30,36],[32,36,28,38,34,24],[38,28,34,22,30,36]
                  ].map(rs=>[0,1,2,3,4,5].map(i=>{const a=i*60-90;return`${60+rs[i]*Math.cos(a*Math.PI/180)},${50+rs[i]*Math.sin(a*Math.PI/180)}`;}).join(' ')).join(';')}
                  dur="4s" repeatCount="indefinite"/>
              </polygon>
              {[0,1,2,3,4,5].map(i=>{const a=i*60-90;const r=[38,28,34,22,30,36][i];return<circle key={i} cx={60+r*Math.cos(a*Math.PI/180)} cy={50+r*Math.sin(a*Math.PI/180)} r="3" fill="#34d399" filter="url(#rg)"/>})}
            </svg>
            <span className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-slate-500 font-semibold tracking-widest uppercase">Skill Radar</span>
          </div>
        </div>

        {/* ── Charts + Recommendations ── */}
        <div className="animate-fade-up delay-400 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-white/5 bg-[#0d1526]/80 backdrop-blur-sm p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <BarChart2 className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Semester Performance</h2>
                  <p className="text-xs text-slate-500">Click a bar to switch semester</p>
                </div>
              </div>
              <span className="text-xs text-slate-500 border border-white/5 rounded-lg px-3 py-1 bg-white/3">All Semesters</span>
            </div>
            <PerformanceChart />
          </div>

          <div className="rounded-2xl border border-white/5 bg-[#0d1526]/80 backdrop-blur-sm p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <Lightbulb className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">AI Recommendations</h2>
                <p className="text-xs text-slate-500">Personalised for you</p>
              </div>
            </div>
            <Recommendations currentSubject={selectedSubject || subjects[0] || 'General'} />
          </div>
        </div>

        {/* ── Quiz Results ── */}
        {mounted && quizResults.length > 0 && (
          <div className="animate-fade-up delay-500 rounded-2xl border border-white/5 bg-[#0d1526]/80 backdrop-blur-sm p-6 shadow-lg">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <HelpCircle className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Quiz Results</h2>
                  <p className="text-xs text-slate-500">{quizResults.length} subject{quizResults.length > 1 ? 's' : ''} attempted</p>
                </div>
              </div>
              <span className="text-xs text-slate-500 border border-white/5 rounded-lg px-3 py-1 bg-white/3">All Time</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {quizResults.map((r) => {
                const grade = r.best >= 80
                  ? { label: 'Excellent', color: 'text-emerald-400', bar: 'from-emerald-500 to-teal-400', border: 'border-emerald-500/15', bg: 'bg-emerald-500/5' }
                  : r.best >= 60
                  ? { label: 'Good', color: 'text-blue-400', bar: 'from-blue-500 to-cyan-400', border: 'border-blue-500/15', bg: 'bg-blue-500/5' }
                  : r.best >= 40
                  ? { label: 'Average', color: 'text-amber-400', bar: 'from-amber-500 to-yellow-400', border: 'border-amber-500/15', bg: 'bg-amber-500/5' }
                  : { label: 'Needs Work', color: 'text-red-400', bar: 'from-red-500 to-rose-400', border: 'border-red-500/15', bg: 'bg-red-500/5' };
                return (
                  <div key={r.subject} className={cn('rounded-xl border p-4 transition-all hover:-translate-y-0.5', grade.border, grade.bg)}>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className={cn('h-4 w-4 shrink-0', grade.color)} />
                        <span className="text-sm font-semibold text-white truncate">{r.subject}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className={cn('h-3.5 w-3.5 fill-current', grade.color)} />
                        <span className={cn('text-sm font-black', grade.color)}>{r.best}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden mb-2">
                      <div className={cn('h-full rounded-full bg-gradient-to-r animate-bar-fill', grade.bar)} style={{ width: `${r.best}%` }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">{r.attempts} attempt{r.attempts > 1 ? 's' : ''} · avg {r.avg}%</span>
                      <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full border', grade.border, grade.color)}>{grade.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Semester Subjects ── */}
        <div className="animate-fade-up delay-600 rounded-2xl border border-white/5 bg-[#0d1526]/80 backdrop-blur-sm p-6 shadow-lg">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Target className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Semester {semester} Subjects</h2>
                <p className="text-xs text-slate-500">{subjects.length} subjects this semester</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Mini animated chart icon */}
              <svg width="40" height="28" viewBox="0 0 40 28" fill="none" className="opacity-60">
                <rect x="2" y="18" width="6" height="8" rx="1" fill="#3b82f6">
                  <animate attributeName="height" values="8;14;8" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="y" values="18;12;18" dur="2s" repeatCount="indefinite" />
                </rect>
                <rect x="11" y="12" width="6" height="14" rx="1" fill="#8b5cf6">
                  <animate attributeName="height" values="14;8;14" dur="2.4s" repeatCount="indefinite" />
                  <animate attributeName="y" values="12;18;12" dur="2.4s" repeatCount="indefinite" />
                </rect>
                <rect x="20" y="8" width="6" height="18" rx="1" fill="#34d399">
                  <animate attributeName="height" values="18;22;18" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="y" values="8;4;8" dur="1.8s" repeatCount="indefinite" />
                </rect>
                <rect x="29" y="14" width="6" height="12" rx="1" fill="#f59e0b">
                  <animate attributeName="height" values="12;18;12" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="y" values="14;8;14" dur="2.2s" repeatCount="indefinite" />
                </rect>
              </svg>
              <div className="flex items-center gap-1.5 bg-white/3 border border-white/5 rounded-full px-3 py-1">
                <BrainCircuit className="h-3.5 w-3.5 text-slate-500" />
                <span className="text-xs text-slate-500 font-medium">Sem {semester}</span>
              </div>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, i) => {
              const accents = [
                { border: 'border-blue-500/15 hover:border-blue-500/35', dot: 'bg-blue-400', text: 'group-hover:text-blue-300' },
                { border: 'border-violet-500/15 hover:border-violet-500/35', dot: 'bg-violet-400', text: 'group-hover:text-violet-300' },
                { border: 'border-emerald-500/15 hover:border-emerald-500/35', dot: 'bg-emerald-400', text: 'group-hover:text-emerald-300' },
                { border: 'border-amber-500/15 hover:border-amber-500/35', dot: 'bg-amber-400', text: 'group-hover:text-amber-300' },
                { border: 'border-rose-500/15 hover:border-rose-500/35', dot: 'bg-rose-400', text: 'group-hover:text-rose-300' },
              ];
              const a = accents[i % accents.length];
              const isSelected = (selectedSubject || subjects[0]) === subject;
              return (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className={cn(
                    'animate-fade-up group flex items-center justify-between rounded-xl border bg-white/2 px-4 py-3',
                    'transition-all duration-200 hover:-translate-y-1 hover:bg-white/4 hover:shadow-lg hover:shadow-blue-500/5',
                    isSelected ? cn(a.border.split(' ')[1], 'bg-white/5 border-opacity-60') : a.border
                  )}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={cn('h-2 w-2 rounded-full shrink-0', a.dot)} />
                    <span className={cn('text-sm font-medium truncate transition-colors', isSelected ? 'text-white font-semibold' : 'text-slate-300', a.text)}>{subject}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isSelected && <span className="text-[10px] font-bold text-slate-400 bg-white/5 border border-white/10 rounded-full px-2 py-0.5">Active</span>}
                    <Link href={`/dashboard/subject/${encodeURIComponent(subject)}`} onClick={(e) => e.stopPropagation()}>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-600 shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-slate-400" />
                    </Link>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
