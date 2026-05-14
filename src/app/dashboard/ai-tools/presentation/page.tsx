'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Presentation, Loader2, ChevronLeft, ChevronRight, Download, Sparkles, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

type Slide = {
  slideNumber: number;
  title: string;
  subtitle: string;
  bullets: string[];
  emoji: string;
  type: 'title' | 'content' | 'quote' | 'stats' | 'conclusion';
};

const THEMES = [
  { name: 'Ocean', bg: 'from-blue-900 via-cyan-900 to-slate-900', accent: 'text-cyan-300', border: 'border-cyan-500/30', bullet: 'bg-cyan-400' },
  { name: 'Violet', bg: 'from-purple-900 via-violet-900 to-slate-900', accent: 'text-violet-300', border: 'border-violet-500/30', bullet: 'bg-violet-400' },
  { name: 'Sunset', bg: 'from-orange-900 via-rose-900 to-slate-900', accent: 'text-orange-300', border: 'border-orange-500/30', bullet: 'bg-orange-400' },
  { name: 'Forest', bg: 'from-green-900 via-emerald-900 to-slate-900', accent: 'text-emerald-300', border: 'border-emerald-500/30', bullet: 'bg-emerald-400' },
];

export default function PresentationPage() {
  const [topic, setTopic] = useState('');
  const [slides, setSlides] = useState<Slide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [themeIdx, setThemeIdx] = useState(0);
  const theme = THEMES[themeIdx];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    setSlides([]);
    setCurrent(0);
    try {
      const res = await fetch('/api/presentation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSlides(data.slides);
    } catch (err: any) {
      setError(err.message || 'Failed to generate. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(slides.length - 1, c + 1));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  const handleDownload = () => {
    const content = slides.map((s) =>
      `Slide ${s.slideNumber}: ${s.title}\n${s.subtitle ? s.subtitle + '\n' : ''}${s.bullets.map((b) => `• ${b}`).join('\n')}`
    ).join('\n\n---\n\n');
    const blob = new Blob([`${topic.toUpperCase()}\n${'='.repeat(topic.length)}\n\n${content}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.replace(/\s+/g, '_')}_presentation.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const slide = slides[current];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-8" onKeyDown={handleKeyDown} tabIndex={0}>
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/30 mb-3">
            <Presentation className="h-7 w-7 text-rose-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">AI Presentation Maker</h1>
          <p className="text-slate-400 mt-1">Generate a 10-slide presentation on any topic instantly</p>
        </div>

        {/* Input */}
        <form onSubmit={handleGenerate} className="flex gap-3 max-w-2xl mx-auto">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter any topic... e.g. Machine Learning, Climate Change"
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 flex-1"
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !topic.trim()} className="bg-rose-600 hover:bg-rose-500 shrink-0">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'Generating...' : 'Generate'}
          </Button>
        </form>

        {error && <p className="text-center text-red-400 text-sm">{error}</p>}

        {/* Loading skeleton */}
        {loading && (
          <div className="flex flex-col items-center gap-4 py-12">
            <div className="flex gap-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="w-2 h-8 bg-rose-500/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
              ))}
            </div>
            <p className="text-slate-400 animate-pulse">Shanaya is building your presentation...</p>
          </div>
        )}

        {/* Presentation viewer */}
        {slides.length > 0 && (
          <div className="space-y-4">
            {/* Controls bar */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {THEMES.map((t, i) => (
                  <button key={t.name} onClick={() => setThemeIdx(i)}
                    className={cn('w-6 h-6 rounded-full border-2 transition-all bg-gradient-to-br', t.bg,
                      i === themeIdx ? 'border-white scale-110' : 'border-transparent opacity-60')} />
                ))}
                <span className="text-slate-500 text-xs self-center ml-1">Theme</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">{current + 1} / {slides.length}</span>
                <Button variant="outline" size="sm" onClick={handleDownload}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5">
                  <Download className="h-4 w-4" /> Download
                </Button>
                <Button variant="outline" size="sm" onClick={() => { setSlides([]); setTopic(''); }}
                  className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5">
                  <RotateCcw className="h-4 w-4" /> New
                </Button>
              </div>
            </div>

            {/* Slide */}
            <div className={cn('relative w-full rounded-2xl bg-gradient-to-br border overflow-hidden', theme.bg, theme.border)}
              style={{ aspectRatio: '16/9', minHeight: '360px' }}>

              {/* Slide number badge */}
              <div className="absolute top-4 right-4 text-xs text-white/40 font-mono">
                {slide.slideNumber} / 10
              </div>

              {/* Decorative circles */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/5" />
              <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-white/5" />

              <div className="absolute inset-0 flex flex-col justify-center px-12 py-8">
                {slide.type === 'title' ? (
                  /* Title slide */
                  <div className="text-center space-y-4">
                    <div className="text-6xl mb-2">{slide.emoji}</div>
                    <h1 className="text-4xl font-bold text-white leading-tight">{slide.title}</h1>
                    {slide.subtitle && <p className={cn('text-xl', theme.accent)}>{slide.subtitle}</p>}
                    <div className={cn('w-24 h-1 mx-auto rounded-full mt-4', theme.bullet)} />
                    {slide.bullets.length > 0 && (
                      <div className="flex flex-wrap justify-center gap-3 mt-4">
                        {slide.bullets.map((b, i) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-sm">{b}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : slide.type === 'conclusion' ? (
                  /* Conclusion slide */
                  <div className="text-center space-y-5">
                    <div className="text-5xl">{slide.emoji}</div>
                    <h2 className="text-3xl font-bold text-white">{slide.title}</h2>
                    <div className={cn('w-16 h-1 mx-auto rounded-full', theme.bullet)} />
                    <ul className="space-y-2 max-w-lg mx-auto">
                      {slide.bullets.map((b, i) => (
                        <li key={i} className="flex items-center justify-center gap-2 text-white/80 text-base">
                          <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', theme.bullet)} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  /* Content / stats / quote slide */
                  <div className="flex gap-8 items-start">
                    <div className="flex-shrink-0 text-5xl mt-1">{slide.emoji}</div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <h2 className="text-2xl font-bold text-white leading-tight">{slide.title}</h2>
                        <div className={cn('w-12 h-0.5 mt-2 rounded-full', theme.bullet)} />
                      </div>
                      <ul className="space-y-3">
                        {slide.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/85 text-base leading-relaxed">
                            <span className={cn('w-2 h-2 rounded-full flex-shrink-0 mt-2', theme.bullet)} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={prev} disabled={current === 0}
                className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5">
                <ChevronLeft className="h-4 w-4" /> Previous
              </Button>

              {/* Dot navigation */}
              <div className="flex gap-1.5">
                {slides.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className={cn('rounded-full transition-all duration-200',
                      i === current ? 'w-6 h-2.5 bg-rose-400' : 'w-2.5 h-2.5 bg-slate-600 hover:bg-slate-500'
                    )} />
                ))}
              </div>

              <Button variant="outline" onClick={next} disabled={current === slides.length - 1}
                className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5">
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Slide thumbnails */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {slides.map((s, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={cn('rounded-lg p-2 text-left transition-all border',
                    i === current
                      ? 'border-rose-500/60 bg-rose-500/10'
                      : 'border-slate-700/50 bg-slate-800/50 hover:border-slate-600'
                  )}>
                  <p className="text-[10px] text-slate-500 mb-0.5">Slide {s.slideNumber}</p>
                  <p className="text-[11px] text-white font-medium leading-tight line-clamp-2">{s.title}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
