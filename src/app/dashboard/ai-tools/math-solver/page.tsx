'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Calculator, Loader2, Sparkles, Trash2, Copy, Check,
  BookOpen, Upload, Camera, X, ImageIcon,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/lib/utils';

const EXAMPLES = [
  { label: 'Quadratic',    problem: 'Solve: 2x² + 5x - 3 = 0' },
  { label: 'Integration',  problem: 'Find the integral of x² + 3x + 2 dx' },
  { label: 'Probability',  problem: 'A bag has 5 red and 3 blue balls. What is the probability of picking 2 red balls without replacement?' },
  { label: 'Geometry',     problem: 'Find the area and perimeter of a triangle with sides 5cm, 12cm, and 13cm' },
  { label: 'Limits',       problem: 'Find the limit of (x² - 4) / (x - 2) as x approaches 2' },
  { label: 'Statistics',   problem: 'Find the mean, median, and mode of: 4, 7, 2, 9, 4, 1, 7, 4' },
];

const TOPICS = [
  { label: 'Algebra',      color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { label: 'Calculus',     color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'Geometry',     color: 'text-cyan-400',   bg: 'bg-cyan-500/10'   },
  { label: 'Statistics',   color: 'text-emerald-400',bg: 'bg-emerald-500/10'},
  { label: 'Trigonometry', color: 'text-pink-400',   bg: 'bg-pink-500/10'   },
  { label: 'Arithmetic',   color: 'text-amber-400',  bg: 'bg-amber-500/10'  },
];

type InputMode = 'text' | 'image';

export default function MathSolverPage() {
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [problem, setProblem] = useState('');
  const [image, setImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const base64 = dataUrl.split(',')[1];
      setImage({ base64, mimeType: file.type, preview: dataUrl });
      setResult('');
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processImageFile(file);
  };

  const clearImage = () => {
    setImage(null);
    setResult('');
    setError('');
  };

  const solve = async () => {
    if (inputMode === 'text' && !problem.trim()) return;
    if (inputMode === 'image' && !image) return;

    setLoading(true);
    setResult('');
    setError('');
    try {
      const body = inputMode === 'image'
        ? { problem, imageBase64: image!.base64, mimeType: image!.mimeType }
        : { problem };

      const res = await fetch('/api/math-solver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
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

  const clearAll = () => {
    setProblem('');
    setImage(null);
    setResult('');
    setError('');
  };

  const canSubmit = inputMode === 'text' ? problem.trim().length > 0 : !!image;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 mb-2">
            <Calculator className="h-7 w-7 text-orange-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Math Problem Solver</h1>
          <p className="text-slate-400">Type, upload an image, or take a photo — get a full step-by-step solution</p>
        </div>

        {/* Topic badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {TOPICS.map((t) => (
            <span key={t.label} className={cn('px-3 py-1 rounded-full text-xs font-medium border border-slate-700/50', t.bg, t.color)}>
              {t.label}
            </span>
          ))}
        </div>

        {/* Input mode toggle */}
        <div className="flex justify-center">
          <div className="flex rounded-xl border border-slate-700/50 bg-slate-800/50 p-1 gap-1">
            {(['text', 'image'] as InputMode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setInputMode(m); setResult(''); setError(''); }}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  inputMode === m
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-400 hover:text-white'
                )}
              >
                {m === 'text' ? <><Calculator className="h-4 w-4" /> Type Problem</> : <><ImageIcon className="h-4 w-4" /> Image / Camera</>}
              </button>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Input panel */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5 space-y-4">

              {inputMode === 'text' ? (
                <>
                  <p className="text-sm font-medium text-slate-300">Enter your math problem</p>
                  <Textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder={'e.g. Solve 2x² + 5x - 3 = 0\ne.g. Find the derivative of sin(x) * e^x\ne.g. What is the area of a circle with radius 7?'}
                    className="bg-slate-900/60 border-slate-700 text-white placeholder:text-slate-500 min-h-[180px] resize-none focus:border-orange-500/50 text-sm"
                  />
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-slate-300">Upload or capture your math problem</p>

                  {/* Hidden inputs */}
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />

                  {!image ? (
                    <div
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      className="border-2 border-dashed border-slate-700 rounded-xl p-6 text-center space-y-4 hover:border-orange-500/50 transition-colors"
                    >
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="flex flex-col items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-4 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all"
                        >
                          <Upload className="h-6 w-6 text-orange-400" />
                          <span className="text-xs text-slate-300 font-medium">Upload File</span>
                          <span className="text-xs text-slate-500">JPG, PNG, PDF</span>
                        </button>
                        <button
                          onClick={() => cameraInputRef.current?.click()}
                          className="flex flex-col items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-4 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all"
                        >
                          <Camera className="h-6 w-6 text-orange-400" />
                          <span className="text-xs text-slate-300 font-medium">Take Photo</span>
                          <span className="text-xs text-slate-500">Use camera</span>
                        </button>
                      </div>
                      <p className="text-xs text-slate-500">or drag & drop an image here</p>
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden border border-slate-700">
                      <img src={image.preview} alt="Math problem" className="w-full max-h-48 object-contain bg-slate-900" />
                      <button
                        onClick={clearImage}
                        className="absolute top-2 right-2 rounded-full bg-slate-900/80 border border-slate-700 p-1 hover:bg-red-500/20 hover:border-red-500/50 transition-all"
                      >
                        <X className="h-4 w-4 text-slate-300" />
                      </button>
                    </div>
                  )}

                  {/* Optional extra context */}
                  <Textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="Optional: add extra context or specific question about the image..."
                    className="bg-slate-900/60 border-slate-700 text-white placeholder:text-slate-500 min-h-[70px] resize-none focus:border-orange-500/50 text-sm"
                  />
                </>
              )}

              <div className="flex gap-2">
                <Button
                  onClick={solve}
                  disabled={loading || !canSubmit}
                  className="flex-1 bg-orange-600 hover:bg-orange-500 text-white gap-2"
                >
                  {loading
                    ? <><Loader2 className="h-4 w-4 animate-spin" /> Solving...</>
                    : <><Sparkles className="h-4 w-4" /> Solve Problem</>}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearAll}
                  className="text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Example problems — only in text mode */}
            {inputMode === 'text' && (
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5 space-y-3">
                <p className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> Try an example
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      onClick={() => { setProblem(ex.problem); setResult(''); setError(''); }}
                      className="text-left rounded-lg border border-slate-700/50 bg-slate-900/40 px-3 py-2 hover:border-orange-500/40 hover:bg-orange-500/5 transition-all"
                    >
                      <p className="text-xs font-medium text-orange-400">{ex.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{ex.problem}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Output panel */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5 flex flex-col min-h-[480px]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-orange-400" /> Solution
              </p>
              {result && (
                <button
                  onClick={copyResult}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  {copied
                    ? <><Check className="h-3 w-3 text-emerald-400" /> Copied</>
                    : <><Copy className="h-3 w-3" /> Copy</>}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-auto">
              {loading && (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-400">
                  <div className="flex gap-1.5">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-6 bg-orange-500/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                  <p className="text-sm animate-pulse">Solving step by step...</p>
                </div>
              )}
              {error && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}
              {!loading && !error && !result && (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-600">
                  <Calculator className="h-14 w-14 opacity-20" />
                  <p className="text-sm">Your step-by-step solution will appear here</p>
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
