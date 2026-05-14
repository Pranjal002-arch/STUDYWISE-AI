'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  BrainCircuit, LogOut, Sparkles, BookOpen, LayoutDashboard,
  Settings, ChevronRight, Compass, Calculator,
  PenSquare, Code, FileText, Presentation, Zap,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getUserProfile } from '@/lib/user-store';

const AI_TOOLS = [
  { label: 'Explore Tools',       href: '/dashboard/ai-tools',              icon: Compass,      color: 'text-violet-400' },
  { label: 'Interview Readiness', href: '/dashboard/interview',              icon: Sparkles,     color: 'text-amber-400'  },
  { label: 'Presentation Maker',  href: '/dashboard/ai-tools/presentation',  icon: Presentation, color: 'text-rose-400'   },
  { label: 'Resume Builder',      href: '/dashboard/ai-tools/resume',        icon: FileText,     color: 'text-emerald-400'},
  { label: 'Code Explainer',      href: '/dashboard/ai-tools/code-examiner', icon: Code,         color: 'text-blue-400'   },
  { label: 'Essay Writer',        href: '/dashboard/ai-tools/essay-writer',  icon: PenSquare,    color: 'text-pink-400'   },
  { label: 'Math Solver',         href: '/dashboard/ai-tools/math-solver',   icon: Calculator,   color: 'text-orange-400' },
];

const SEM_DOTS = ['bg-blue-400','bg-violet-400','bg-emerald-400','bg-amber-400','bg-rose-400','bg-cyan-400','bg-pink-400'];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSemester = searchParams.get('semester') || '1';
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [aiToolsOpen, setAiToolsOpen] = useState(false);
  const [userName, setUserName] = useState('Student');
  const [userEmail, setUserEmail] = useState('student@example.com');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const p = getUserProfile();
    setUserName(p.name);
    setUserEmail(p.email);
  }, []);

  const handleSemesterChange = (semester: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('semester', semester);
    router.push(`/dashboard?${params.toString()}`);
  };

  const isActive = (path: string) => {
    if (path === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(path);
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    const { clearUserProfile } = await import('@/lib/user-store');
    clearUserProfile();
    router.push('/login');
  };

  const initials = mounted ? userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'S';

  return (
    <div className="flex h-full flex-col bg-[#070d1b] border-r border-white/5 overflow-hidden">

      {/* Top glow */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-blue-600/6 to-transparent pointer-events-none" />

      {/* ── Logo ── */}
      <div className="relative px-5 pt-6 pb-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">
            <BrainCircuit className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <div className="text-sm font-black tracking-tight text-white">StudyWise</div>
            <div className="text-[10px] text-slate-600 tracking-widest uppercase font-medium">AI Learning</div>
          </div>
          <div className="ml-auto flex items-center gap-1 bg-emerald-500/8 border border-emerald-500/15 rounded-full px-2 py-0.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Live</span>
          </div>
        </div>
      </div>

      {/* ── User Profile ── */}
      <div className="px-4 py-3">
        <Link href="/dashboard/settings">
          <div className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/3 px-3 py-2.5 hover:bg-white/5 hover:border-white/10 transition-all duration-200 cursor-pointer">
            <div className="relative shrink-0">
              <Avatar className="h-8 w-8 ring-1 ring-blue-500/30 ring-offset-1 ring-offset-[#070d1b]">
                <AvatarImage src="https://github.com/shadcn.png" alt="student" />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-600 text-white text-xs font-black">{initials}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[#070d1b]" />
            </div>
            <div className="overflow-hidden flex-1 min-w-0">
              <div className="truncate text-xs font-bold text-white group-hover:text-blue-300 transition-colors">{mounted ? userName : 'Student'}</div>
              <div className="truncate text-[10px] text-slate-600">{mounted ? userEmail : 'student@example.com'}</div>
            </div>
            <Settings className="h-3 w-3 text-slate-600 group-hover:text-slate-400 transition-colors shrink-0" />
          </div>
        </Link>
      </div>

      {/* Semester badge */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 bg-blue-500/6 border border-blue-500/12 rounded-lg px-3 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          <span className="text-[11px] text-slate-400 font-medium">Active:</span>
          <span className="text-[11px] font-bold text-blue-400">Semester {currentSemester}</span>
        </div>
      </div>

      <div className="h-px bg-white/5 mx-4 mb-2" />

      {/* ── Nav ── */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-800">

        {/* Dashboard */}
        <Link href={`/dashboard?${searchParams.toString()}`}
          className={cn(
            'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150',
            isActive('/dashboard')
              ? 'bg-blue-500/10 text-white border border-blue-500/20'
              : 'text-slate-500 hover:text-white hover:bg-white/4 border border-transparent'
          )}>
          <LayoutDashboard className={cn('h-4 w-4 shrink-0', isActive('/dashboard') ? 'text-blue-400' : 'text-slate-600 group-hover:text-slate-400')} />
          Dashboard
          {isActive('/dashboard') && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />}
        </Link>

        {/* AI Tools */}
        <Collapsible open={aiToolsOpen} onOpenChange={setAiToolsOpen}>
          <CollapsibleTrigger className={cn(
            'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 border',
            aiToolsOpen ? 'text-white bg-white/4 border-white/8' : 'text-slate-500 hover:text-white hover:bg-white/4 border-transparent'
          )}>
            <Zap className={cn('h-4 w-4 shrink-0', aiToolsOpen ? 'text-violet-400' : 'text-slate-600 group-hover:text-slate-400')} />
            <span>AI Tools</span>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="text-[9px] font-bold bg-violet-500/15 text-violet-400 border border-violet-500/20 px-1.5 py-0.5 rounded-full">7</span>
              <ChevronRight className={cn('h-3.5 w-3.5 text-slate-600 transition-transform duration-200', aiToolsOpen && 'rotate-90')} />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="ml-4 mt-1 mb-1 space-y-0.5 border-l border-white/6 pl-3">
              {AI_TOOLS.map((tool) => (
                <Link key={tool.href} href={tool.href}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150',
                    pathname === tool.href
                      ? 'text-white bg-white/6 border border-white/8'
                      : 'text-slate-600 hover:text-slate-200 hover:bg-white/4 border border-transparent'
                  )}>
                  <tool.icon className={cn('h-3.5 w-3.5 shrink-0', pathname === tool.href ? 'text-white' : tool.color)} />
                  {tool.label}
                </Link>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Academics */}
        <Collapsible open={academicsOpen} onOpenChange={setAcademicsOpen}>
          <CollapsibleTrigger className={cn(
            'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 border',
            academicsOpen ? 'text-white bg-white/4 border-white/8' : 'text-slate-500 hover:text-white hover:bg-white/4 border-transparent'
          )}>
            <BookOpen className={cn('h-4 w-4 shrink-0', academicsOpen ? 'text-emerald-400' : 'text-slate-600 group-hover:text-slate-400')} />
            <span>Academics</span>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="text-[9px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">7</span>
              <ChevronRight className={cn('h-3.5 w-3.5 text-slate-600 transition-transform duration-200', academicsOpen && 'rotate-90')} />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="ml-4 mt-1 mb-1 space-y-0.5 border-l border-white/6 pl-3">
              {Object.keys(semesterSubjects).map((sem) => {
                const isCurrentSem = currentSemester === sem;
                const dot = SEM_DOTS[(Number(sem) - 1) % SEM_DOTS.length];
                return (
                  <button key={sem} onClick={() => handleSemesterChange(sem)}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 border',
                      isCurrentSem
                        ? 'text-white bg-white/6 border-white/8'
                        : 'text-slate-600 hover:text-slate-200 hover:bg-white/4 border-transparent'
                    )}>
                    <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', dot)} />
                    Semester {sem}
                    {isCurrentSem && <div className="ml-auto h-1 w-1 rounded-full bg-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="h-px bg-white/5 mx-4 mb-1" />

      {/* ── Footer ── */}
      <div className="px-3 py-3 space-y-0.5">
        <Link href="/dashboard/settings"
          className={cn(
            'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 border',
            isActive('/dashboard/settings')
              ? 'text-white bg-white/4 border-white/8'
              : 'text-slate-500 hover:text-white hover:bg-white/4 border-transparent'
          )}>
          <Settings className="h-4 w-4 shrink-0 text-slate-600 group-hover:text-slate-400" />
          Settings
        </Link>
        <button onClick={handleLogout}
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:text-red-400 hover:bg-red-500/6 border border-transparent transition-all duration-150">
          <LogOut className="h-4 w-4 shrink-0 text-slate-600 group-hover:text-red-400" />
          Log Out
        </button>
      </div>

    </div>
  );
}
