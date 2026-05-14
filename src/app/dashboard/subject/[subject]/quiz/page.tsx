'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState, useCallback, useRef } from 'react';
import { getSubjectScore, saveQuizScore, markModuleViewed, isModuleComplete } from '@/lib/results-store';
import { ArrowLeft, Lock, Brain, CheckCircle2, XCircle, Clock, Trophy, RotateCcw, ChevronRight, Zap, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type Question = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const TIMER_SECONDS = 30;

// ── Lock Screen ──────────────────────────────────────────────────────────────
function LockScreen({ subject, missing }: { subject: string; missing: string[] }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
            <Lock className="h-9 w-9 text-slate-400" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Quiz Locked</h1>
          <p className="text-slate-400 mt-2 text-sm">Complete the following modules first to unlock the quiz for <span className="text-white font-medium">{subject}</span></p>
        </div>
        <div className="space-y-3">
          {missing.map((m) => (
            <div key={m} className="flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3">
              <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
              <span className="text-sm text-amber-300 font-medium">{m}</span>
              <span className="ml-auto text-xs text-amber-500">Not completed</span>
            </div>
          ))}
        </div>
        <Link
          href={`/dashboard/subject/${encodeURIComponent(subject)}`}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-5 py-2.5 text-sm font-medium text-white transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Subject
        </Link>
      </div>
    </div>
  );
}

// ── Loading Screen ───────────────────────────────────────────────────────────
function LoadingScreen({ subject }: { subject: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="text-center space-y-5">
        <div className="relative flex justify-center">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-center animate-pulse">
            <Brain className="h-9 w-9 text-white" />
          </div>
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Generating AI Quiz</h2>
          <p className="text-slate-400 text-sm mt-1">Creating questions for <span className="text-emerald-400">{subject}</span>…</p>
        </div>
        <div className="flex justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-2 w-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Results Screen ───────────────────────────────────────────────────────────
function ResultsScreen({ subject, score, total, answers, questions, onRetry }: {
  subject: string; score: number; total: number; answers: (number | null)[];
  questions: Question[]; onRetry: () => void;
}) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = pct >= 75;
  const [marked, setMarked] = useState(() => isModuleComplete(subject, 'Quizzes'));
  const grade = pct >= 80 ? { label: 'Excellent!', color: 'text-emerald-400', bg: 'from-emerald-600 to-teal-500' }
    : pct >= 60 ? { label: 'Good Job!', color: 'text-blue-400', bg: 'from-blue-600 to-cyan-500' }
    : pct >= 40 ? { label: 'Keep Practicing', color: 'text-amber-400', bg: 'from-amber-600 to-orange-500' }
    : { label: 'Needs Improvement', color: 'text-red-400', bg: 'from-red-600 to-rose-500' };

  const handleMark = () => {
    markModuleViewed(subject, 'Quizzes');
    setMarked(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8 text-center space-y-4">
          <div className={cn('inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br shadow-2xl', grade.bg)}>
            <Trophy className="h-9 w-9 text-white" />
          </div>
          <div>
            <p className={cn('text-2xl font-bold', grade.color)}>{grade.label}</p>
            <p className="text-5xl font-black text-white mt-2">{score}<span className="text-2xl text-slate-400">/{total}</span></p>
            <p className="text-slate-400 text-sm mt-1">{pct}% correct</p>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-700 overflow-hidden">
            <div className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-1000', grade.bg)} style={{ width: `${pct}%` }} />
          </div>
          <div className="flex gap-3 justify-center pt-2 flex-wrap">
            <button onClick={onRetry} className="flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition-all">
              <RotateCcw className="h-4 w-4" /> Retake Quiz
            </button>
            <Link href={`/dashboard/subject/${encodeURIComponent(subject)}`} className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-5 py-2.5 text-sm font-medium text-white transition-all">
              <ArrowLeft className="h-4 w-4" /> Back
            </Link>
            {passed && (
              marked ? (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> Marked as Complete
                </div>
              ) : (
                <button onClick={handleMark} className="flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition-all">
                  <CheckCircle2 className="h-4 w-4" /> Mark as Complete
                </button>
              )
            )}
            {!passed && (
              <div className="w-full text-center text-xs text-amber-400 mt-1">
                Score at least 75% to mark this quiz as complete.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Question Review</h3>
          {questions.map((q, i) => {
            const chosen = answers[i];
            const correct = chosen === q.correctIndex;
            const skipped = chosen === null;
            return (
              <div key={i} className={cn('rounded-xl border p-4 space-y-3', correct ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-red-500/30 bg-red-500/5')}>
                <div className="flex items-start gap-3">
                  {correct ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />}
                  <p className="text-sm text-white font-medium">{i + 1}. {q.question}</p>
                </div>
                <div className="grid grid-cols-1 gap-1.5 pl-7">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className={cn('text-xs px-3 py-1.5 rounded-lg',
                      oi === q.correctIndex ? 'bg-emerald-500/20 text-emerald-300 font-medium' :
                      oi === chosen && !correct ? 'bg-red-500/20 text-red-300' : 'text-slate-500'
                    )}>
                      {String.fromCharCode(65 + oi)}. {opt}
                    </div>
                  ))}
                </div>
                {!correct && (
                  <p className="text-xs text-slate-400 pl-7 italic">{skipped ? '⏭ Skipped — ' : ''}{q.explanation}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Main Quiz Page ───────────────────────────────────────────────────────────
export default function QuizPage() {
  const params = useParams();
  const subject = decodeURIComponent(params.subject as string);

  const [status, setStatus] = useState<'checking' | 'locked' | 'loading' | 'ready' | 'done' | 'error'>('checking');
  const [missingModules, setMissingModules] = useState<string[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Check lock
  useEffect(() => {
    const completed = getSubjectScore(subject).completedModules ?? [];
    const required = ['Roadmap', 'Previous Year Questions'];
    const missing = required.filter((m) => !completed.includes(m));
    if (missing.length > 0) {
      setMissingModules(missing);
      setStatus('locked');
    } else {
      setStatus('loading');
    }
  }, [subject]);

  // Fetch questions
  useEffect(() => {
    if (status !== 'loading') return;
    let cancelled = false;
    fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject }),
    })
      .then(async (r) => {
        const text = await r.text();
        try {
          return JSON.parse(text);
        } catch {
          const match = text.match(/"questions"\s*:\s*(\[[\s\S]*)/);
          if (!match) throw new Error('Invalid JSON');
          let arr = match[1];
          const lastBrace = arr.lastIndexOf('}');
          if (lastBrace !== -1) arr = arr.slice(0, lastBrace + 1) + ']';
          return { questions: JSON.parse(arr) };
        }
      })
      .then((data) => {
        if (cancelled) return;
        const qs: Question[] = (data.questions ?? []).filter(
          (q: Question) => q.question && Array.isArray(q.options) && q.options.length === 4 && typeof q.correctIndex === 'number'
        ).map((q: Question) => ({
          ...q,
          options: q.options.map((o: string) => o.replace(/^[A-D][\.\)\:]\s*/i, '')),
        }));
        if (qs.length === 0) { setStatus('error'); return; }
        setQuestions(qs);
        setAnswers(new Array(qs.length).fill(null));
        setStatus('ready');
      })
      .catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [status, subject]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const goNext = useCallback((chosenIndex: number | null) => {
    stopTimer();
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = chosenIndex;
      return next;
    });
    const isCorrect = chosenIndex !== null && chosenIndex === questions[current]?.correctIndex;
    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);

    if (current + 1 >= questions.length) {
      saveQuizScore(subject, Math.round((newScore / questions.length) * 100));
      setStatus('done');
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setRevealed(false);
      setTimeLeft(TIMER_SECONDS);
    }
  }, [current, questions, score, stopTimer, subject]);

  // Timer
  useEffect(() => {
    if (status !== 'ready') return;
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          goNext(null);
          return TIMER_SECONDS;
        }
        return t - 1;
      });
    }, 1000);
    return stopTimer;
  }, [status, current, goNext, stopTimer]);

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    stopTimer();
    setTimeout(() => goNext(idx), 1000);
  };

  const handleRetry = () => {
    setQuestions([]);
    setAnswers([]);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setTimeLeft(TIMER_SECONDS);
    setScore(0);
    setStatus('loading');
  };

  if (status === 'checking') return null;
  if (status === 'locked') return <LockScreen subject={subject} missing={missingModules} />;
  if (status === 'loading') return <LoadingScreen subject={subject} />;
  if (status === 'error') return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="text-center space-y-4">
        <XCircle className="h-12 w-12 text-red-400 mx-auto" />
        <p className="text-white font-semibold">Failed to generate quiz</p>
        <p className="text-slate-400 text-sm">Please try again.</p>
        <button onClick={handleRetry} className="flex items-center gap-2 mx-auto rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition-all">
          <RotateCcw className="h-4 w-4" /> Try Again
        </button>
      </div>
    </div>
  );
  if (status === 'done') return (
    <ResultsScreen subject={subject} score={score} total={questions.length}
      answers={answers} questions={questions} onRetry={handleRetry} />
  );

  const q = questions[current];
  if (!q) return <LoadingScreen subject={subject} />;

  const total = questions.length;
  const timerPct = (timeLeft / TIMER_SECONDS) * 100;
  const timerColor = timeLeft > 15 ? 'bg-emerald-500' : timeLeft > 7 ? 'bg-amber-500' : 'bg-red-500';
  const progress = (current / total) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-6">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link href={`/dashboard/subject/${encodeURIComponent(subject)}`}
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Exit
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5">
            <Brain className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-xs font-medium text-white">{subject}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-white">
            <Zap className="h-4 w-4 text-amber-400" />
            {score} pts
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Question {current + 1} of {total}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-800/40 px-4 py-3">
          <Clock className={cn('h-4 w-4 shrink-0', timeLeft <= 7 ? 'text-red-400 animate-pulse' : 'text-slate-400')} />
          <div className="flex-1 h-2 rounded-full bg-slate-700 overflow-hidden">
            <div className={cn('h-full rounded-full transition-all duration-1000', timerColor)} style={{ width: `${timerPct}%` }} />
          </div>
          <span className={cn('text-sm font-bold w-6 text-right tabular-nums', timeLeft <= 7 ? 'text-red-400' : 'text-white')}>{timeLeft}</span>
        </div>

        {/* Question card */}
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 space-y-5">
          <div className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-400">
              {current + 1}
            </span>
            <p className="text-white font-medium leading-relaxed">{q.question}</p>
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correctIndex;
              const isChosen = i === selected;
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={revealed}
                  className={cn(
                    'w-full flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all duration-200',
                    !revealed
                      ? 'border-slate-700/60 bg-slate-800/60 text-slate-300 hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:text-white'
                      : isCorrect
                        ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300 font-medium'
                        : isChosen
                          ? 'border-red-500/60 bg-red-500/10 text-red-300'
                          : 'border-slate-700/30 bg-slate-800/30 text-slate-500'
                  )}
                >
                  <span className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold border',
                    !revealed ? 'border-slate-600 text-slate-400'
                      : isCorrect ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-400'
                      : isChosen ? 'border-red-500/60 bg-red-500/20 text-red-400'
                      : 'border-slate-700 text-slate-600'
                  )}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {revealed && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                  {revealed && isChosen && !isCorrect && <XCircle className="h-4 w-4 text-red-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {revealed && (
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3">
              <p className="text-xs text-blue-300"><span className="font-semibold">Explanation: </span>{q.explanation}</p>
            </div>
          )}
        </div>

        {/* Skip button */}
        {!revealed && (
          <button onClick={() => goNext(null)} className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-700/50 bg-slate-800/40 py-3 text-sm text-slate-400 hover:text-white hover:border-slate-600 transition-all">
            Skip <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
