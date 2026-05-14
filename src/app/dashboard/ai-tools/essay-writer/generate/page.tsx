'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { PenSquare, Loader2, Sparkles, FileText, SpellCheck, Wand2, BookOpen, Trash2, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/lib/utils';

const MODES = [
  { id: 'full',      label: 'Full Essay',    icon: FileText,   desc: 'Generate a complete essay from a topic',    needsTopic: true,  color: 'text-pink-400',    bg: 'bg-pink-500/10',    active: 'border-pink-500/60 bg-pink-500/10'    },
  { id: 'outline',   label: 'Outline',       icon: BookOpen,   desc: 'Create an outline & introduction',          needsTopic: true,  color: 'text-violet-400',  bg: 'bg-violet-500/10',  active: 'border-violet-500/60 bg-violet-500/10' },
  { id: 'grammar',   label: 'Fix Grammar',   icon: SpellCheck, desc: 'Fix grammar and spelling mistakes',         needsTopic: false, color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    active: 'border-cyan-500/60 bg-cyan-500/10'    },
  { id: 'improve',   label: 'Improve',       icon: Wand2,      desc: 'Improve sentence structure & vocabulary',   needsTopic: false, color: 'text-amber-400',   bg: 'bg-amber-500/10',   active: 'border-amber-500/60 bg-amber-500/10'  },
  { id: 'citations', label: 'Citations',     icon: Sparkles,   desc: 'Add APA citations and references',          needsTopic: false, color: 'text-emerald-400', bg: 'bg-emerald-500/10', active: 'border-emerald-500/60 bg-emerald-500/10'},
];

export default function EssayGeneratePage() {
  const [mode, setMode] = useState('full');
  const [topic, setTopic] = useState('');
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const currentMode = MODES.find((m) => m.id === mode)!;

  const generate = async () => {
    if (currentMode.needsTopic ? !topic.trim() : !text.trim()) return;
    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await fetch('/api/essay-writer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, mode, text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.result);
    } catch (e: any) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canSubmit = currentMode.needsTopic ? topic.trim().length > 0 : text.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pink-500/20 border border-pink-500/30 mb-3">
            <PenSquare className="h-7 w-7 text-pink-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Essay Writer</h1>
          <p className="text-slate-400 mt-1">Generate, improve, and polish your essays with AI</p>
        </div>

        {/* Mode selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-w-3xl mx-auto">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => { setMode(m.id); setResult(''); setError(''); }}
              className={cn(
                'flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all text-center',
                mode === m.id
                  ? m.active + ' text-white'
                  : 'border-slate-700/50 bg-slate-800/50 text-slate-400 hover:border-slate-600'
              )}
            >
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', m.bg)}>
                <m.icon className={cn('h-4 w-4', m.color)} />
              </div>
              <span className="text-xs font-medium leading-tight">{m.label}</span>
            </button>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500">{currentMode.desc}</p>

        {/* Main area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Input panel */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5 space-y-4">
            <p className="text-sm font-medium text-slate-300">
              {currentMode.needsTopic ? 'Enter your topic' : 'Paste your text'}
            </p>

            {currentMode.needsTopic ? (
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && generate()}
                placeholder="e.g. The impact of social media on mental health"
                className="bg-slate-900/60 border-slate-700 text-white placeholder:text-slate-500 focus:border-pink-500/50"
              />
            ) : (
              <div className="space-y-2">
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste your essay text here..."
                  className="bg-slate-900/60 border-slate-700 text-white placeholder:text-slate-500 min-h-[320px] resize-none focus:border-pink-500/50 text-sm"
                />
                <button
                  onClick={() => { setText(''); setResult(''); }}
                  className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <Trash2 className="h-3 w-3" /> Clear
                </button>
              </div>
            )}

            <Button
              onClick={generate}
              disabled={loading || !canSubmit}
              className="w-full bg-pink-600 hover:bg-pink-500 text-white gap-2"
            >
              {loading
                ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
                : <><Sparkles className="h-4 w-4" /> Generate {currentMode.label}</>}
            </Button>
          </div>

          {/* Output panel */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5 flex flex-col min-h-[420px]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-pink-400" /> Result
              </p>
              {result && (
                <button
                  onClick={copyResult}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  {copied ? <><Check className="h-3 w-3 text-emerald-400" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-auto">
              {loading && (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-400">
                  <div className="flex gap-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-6 bg-pink-500/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 120}ms` }} />
                    ))}
                  </div>
                  <p className="text-sm animate-pulse">Writing your essay...</p>
                </div>
              )}
              {error && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}
              {!loading && !error && !result && (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-600">
                  <PenSquare className="h-12 w-12 opacity-30" />
                  <p className="text-sm">Your essay will appear here</p>
                </div>
              )}
              {result && (
                <div className="prose prose-sm prose-invert max-w-none text-slate-300 leading-relaxed">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
