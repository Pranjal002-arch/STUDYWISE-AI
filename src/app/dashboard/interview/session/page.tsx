'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, SkipForward, X, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { saveInterviewScore } from '@/lib/results-store';

type Message = { role: 'ai' | 'user'; text: string };
type Phase = 'booting' | 'speaking' | 'listening' | 'evaluating' | 'fetching' | 'done';

function SessionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const subject = searchParams.get('subject') || 'General';
  const experienceLevel = searchParams.get('experienceLevel') || 'entry-level';
  const skills = searchParams.get('skills') || 'general';

  const [phase, setPhase] = useState<Phase>('booting');
  const [messages, setMessages] = useState<Message[]>([]);
  const [transcript, setTranscript] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [statusText, setStatusText] = useState('Starting interview...');
  const [mouthOpen, setMouthOpen] = useState(false);

  // Refs to hold latest values without stale closures
  const questionCountRef = useRef(0);
  const currentQuestionRef = useRef('');
  const askedQuestionsRef = useRef<string[]>([]);
  const recognitionRef = useRef<any>(null);
  const mouthIntervalRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startLipSync = () => {
    clearInterval(mouthIntervalRef.current);
    mouthIntervalRef.current = setInterval(() => setMouthOpen((p) => !p), 160);
  };
  const stopLipSync = () => {
    clearInterval(mouthIntervalRef.current);
    setMouthOpen(false);
  };

  // ── speak ──────────────────────────────────────────────────────────────────
  const speak = useCallback((text: string, onEnd: () => void) => {
    if (!window.speechSynthesis) { onEnd(); return; }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find((v) =>
      ['female', 'zira', 'samantha', 'google uk english female', 'karen', 'victoria'].some((k) =>
        v.name.toLowerCase().includes(k)
      )
    );
    if (femaleVoice) utter.voice = femaleVoice;
    utter.rate = 0.92;
    utter.pitch = 1.1;
    utter.onstart = () => { setIsSpeaking(true); startLipSync(); };
    utter.onend = () => { setIsSpeaking(false); stopLipSync(); onEnd(); };
    utter.onerror = () => { setIsSpeaking(false); stopLipSync(); onEnd(); };
    window.speechSynthesis.speak(utter);
  }, []);

  // ── startListening ─────────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setStatusText('Speech recognition not supported in this browser.');
      return;
    }
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    recognitionRef.current = rec;
    let final = '';

    rec.onstart = () => { setIsListening(true); setStatusText('Listening... speak your answer'); };
    rec.onresult = (e: any) => {
      final = Array.from(e.results).map((r: any) => r[0].transcript).join('');
      setTranscript(final);
    };
    rec.onend = () => {
      setIsListening(false);
      setTranscript('');
      if (final.trim()) {
        evaluateAnswer(final.trim());
      } else {
        setStatusText('No answer detected. Tap mic to try again.');
      }
    };
    rec.onerror = () => {
      setIsListening(false);
      setStatusText('Mic error. Tap mic to try again.');
    };
    rec.start();
  }, []); // evaluateAnswer added below via ref pattern

  // ── evaluateAnswer ─────────────────────────────────────────────────────────
  const evaluateAnswer = useCallback(async (answer: string) => {
    setPhase('evaluating');
    setStatusText('Shanaya is evaluating your answer...');
    setMessages((prev) => [...prev, { role: 'user', text: answer }]);

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'evaluate',
          question: currentQuestionRef.current,
          answer,
        }),
      });
      const data = await res.json();
      const feedback: string = data.feedback;
      setMessages((prev) => [...prev, { role: 'ai', text: feedback }]);

      // Extract score from feedback e.g. "score: 7/10" or "7 out of 10"
      const scoreMatch = feedback.match(/(\d+)\s*(?:\/|out of)\s*10/i);
      if (scoreMatch) {
        saveInterviewScore(subject, parseInt(scoreMatch[1], 10));
      }

      const newCount = questionCountRef.current + 1;
      questionCountRef.current = newCount;
      setQuestionCount(newCount);

      setPhase('speaking');
      setStatusText('Shanaya is speaking...');

      if (newCount >= 5) {
        speak(feedback + ' That wraps up our interview! You did a great job today. All the best!', () => {
          setPhase('done');
          setStatusText('Interview complete! 🎉');
        });
      } else {
        speak(feedback, () => fetchQuestion());
      }
    } catch {
      setStatusText('Error getting feedback. Tap mic to continue.');
      setPhase('listening');
    }
  }, [speak]);

  // ── fetchQuestion ──────────────────────────────────────────────────────────
  const fetchQuestion = useCallback(async () => {
    setPhase('fetching');
    setStatusText('Shanaya is thinking of a question...');

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'question',
          subject,
          experienceLevel,
          skills,
          history: askedQuestionsRef.current,
        }),
      });
      const data = await res.json();
      const q: string = data.question;

      currentQuestionRef.current = q;
      askedQuestionsRef.current = [...askedQuestionsRef.current, q];
      setMessages((prev) => [...prev, { role: 'ai', text: q }]);

      setPhase('speaking');
      setStatusText('Shanaya is speaking...');
      speak(q, () => {
        setPhase('listening');
        setStatusText('Your turn — tap the mic and speak your answer');
      });
    } catch {
      setStatusText('Error fetching question. Please try again.');
    }
  }, [subject, experienceLevel, skills, speak]);

  // ── Boot on mount ──────────────────────────────────────────────────────────
  useEffect(() => {
    const boot = () => {
      const intro = `Hi! I'm Shanaya, your AI interviewer. Today we'll be covering ${subject} at the ${experienceLevel} level. I'll ask you 5 questions and give you feedback after each one. Let's begin!`;
      setMessages([{ role: 'ai', text: intro }]);
      setPhase('speaking');
      setStatusText('Shanaya is speaking...');
      speak(intro, () => fetchQuestion());
    };

    // Voices may not be loaded yet on first render
    if (window.speechSynthesis.getVoices().length > 0) {
      boot();
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        boot();
      };
    }

    return () => {
      window.speechSynthesis.cancel();
      recognitionRef.current?.abort();
      stopLipSync();
    };
  }, []);

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const handleEnd = () => {
    window.speechSynthesis.cancel();
    recognitionRef.current?.abort();
    router.back();
  };

  const handleSkip = () => {
    stopListening();
    window.speechSynthesis.cancel();
    fetchQuestion();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex flex-col items-center p-4 pt-6">
      {/* Header */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-xl font-bold">AI Interview Session</h1>
          <p className="text-purple-300 text-sm">{subject} · {experienceLevel} · Q{Math.min(questionCount + 1, 5)}/5</p>
        </div>
        <Button variant="ghost" size="icon" onClick={handleEnd} className="text-white hover:bg-white/10">
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Avatar ── */}
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative">
            <div className={cn(
              'absolute inset-0 rounded-full transition-all duration-500',
              isSpeaking
                ? 'shadow-[0_0_80px_30px_rgba(168,85,247,0.6)] animate-pulse'
                : isListening
                ? 'shadow-[0_0_60px_20px_rgba(34,197,94,0.4)] animate-pulse'
                : 'shadow-[0_0_40px_10px_rgba(168,85,247,0.2)]'
            )} />

            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500/60 bg-gradient-to-b from-purple-900 to-slate-900">
              {/* Hair back */}
              <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-full" />
              {/* Hair sides */}
              <div className="absolute top-0 left-0 w-14 h-44 bg-amber-800 rounded-bl-[2rem]" style={{ transform: 'skewX(-4deg)' }} />
              <div className="absolute top-0 right-0 w-14 h-44 bg-amber-800 rounded-br-[2rem]" style={{ transform: 'skewX(4deg)' }} />
              {/* Face */}
              <div className="absolute top-14 left-1/2 -translate-x-1/2 w-36 h-44 bg-gradient-to-b from-[#FDDBB4] to-[#F5C28A] rounded-[50%]" />
              {/* Eyebrows */}
              <div className="absolute top-[88px] left-1/2 -translate-x-1/2 flex gap-7">
                <div className="w-9 h-2 bg-amber-900 rounded-full" style={{ transform: 'rotate(-6deg)' }} />
                <div className="w-9 h-2 bg-amber-900 rounded-full" style={{ transform: 'rotate(6deg)' }} />
              </div>
              {/* Eyes */}
              <div className="absolute top-[104px] left-1/2 -translate-x-1/2 flex gap-9">
                {[0, 1].map((i) => (
                  <div key={i} className="relative w-8 h-8">
                    <div className="w-8 h-8 bg-white rounded-full" />
                    <div className="absolute top-1 left-1 w-6 h-6 bg-[#5C3317] rounded-full" />
                    <div className="absolute top-2 left-2 w-3.5 h-3.5 bg-slate-900 rounded-full" />
                    <div className="absolute top-2.5 left-2.5 w-1.5 h-1.5 bg-white rounded-full" />
                    <div className="absolute -top-1.5 left-0 w-8 h-1.5 bg-slate-800 rounded-full" />
                    {[-2, 0, 2].map((x) => (
                      <div key={x} className="absolute -top-3 bg-slate-800 rounded-full w-0.5 h-2" style={{ left: `${14 + x * 4}px` }} />
                    ))}
                  </div>
                ))}
              </div>
              {/* Nose */}
              <div className="absolute top-[152px] left-1/2 -translate-x-1/2 flex gap-3">
                <div className="w-2 h-2 bg-[#E8A87C] rounded-full opacity-70" />
                <div className="w-2 h-2 bg-[#E8A87C] rounded-full opacity-70" />
              </div>
              {/* Mouth — lip sync */}
              <div className="absolute top-[168px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-16 h-2.5 bg-[#E8748A] rounded-t-full" />
                <div className={cn(
                  'w-14 bg-[#1a0a0a] transition-all duration-100 overflow-hidden',
                  mouthOpen ? 'h-6 rounded-b-full' : 'h-0.5'
                )}>
                  {mouthOpen && <div className="w-10 h-2 bg-[#F4A0A0] rounded-full mx-auto mt-1 opacity-80" />}
                </div>
                <div className="w-16 h-2.5 bg-[#D4526A] rounded-b-full" />
              </div>
              {/* Blush */}
              <div className="absolute top-[148px] left-6 w-10 h-6 bg-rose-300 rounded-full opacity-25" />
              <div className="absolute top-[148px] right-6 w-10 h-6 bg-rose-300 rounded-full opacity-25" />
              {/* Neck */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#F5C28A] rounded-b-lg" />
              {/* Outfit */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-purple-500 to-purple-800 rounded-t-[45%]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-20 bg-white/20 rounded-t-full" />
              {/* Earrings */}
              <div className="absolute top-[130px] left-[28px] w-3 h-3 bg-yellow-400 rounded-full shadow-sm" />
              <div className="absolute top-[130px] right-[28px] w-3 h-3 bg-yellow-400 rounded-full shadow-sm" />
            </div>

            {/* Speaking waves */}
            {isSpeaking && (
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-end gap-1">
                {[4, 7, 10, 7, 4, 8, 5, 9, 5, 4].map((h, i) => (
                  <div key={i} className="w-1.5 bg-purple-400 rounded-full animate-bounce"
                    style={{ height: `${h * 3}px`, animationDelay: `${i * 70}ms`, animationDuration: '500ms' }} />
                ))}
              </div>
            )}
            {/* Listening waves */}
            {isListening && (
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-end gap-1">
                {[4, 7, 10, 7, 4, 8, 5, 9, 5, 4].map((h, i) => (
                  <div key={i} className="w-1.5 bg-green-400 rounded-full animate-bounce"
                    style={{ height: `${h * 3}px`, animationDelay: `${i * 70}ms`, animationDuration: '500ms' }} />
                ))}
              </div>
            )}
          </div>

          <div className="text-center mt-4">
            <p className="text-white font-bold text-xl">Shanaya</p>
            <p className="text-purple-300 text-sm">AI Interviewer</p>
          </div>

          <div className={cn(
            'px-5 py-2 rounded-full text-sm font-medium border transition-all text-center max-w-[220px]',
            phase === 'listening' ? 'bg-green-500/20 border-green-500/50 text-green-300'
              : phase === 'speaking' ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
              : phase === 'done' ? 'bg-green-500/20 border-green-500/50 text-green-300'
              : 'bg-slate-700/50 border-slate-600 text-slate-300'
          )}>
            {statusText}
          </div>

          {/* Progress dots */}
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={cn(
                'w-3 h-3 rounded-full transition-all duration-300',
                i < questionCount ? 'bg-purple-400'
                  : i === questionCount && phase !== 'done' ? 'bg-purple-300 animate-pulse scale-125'
                  : 'bg-slate-600'
              )} />
            ))}
          </div>
        </div>

        {/* ── Chat + Controls ── */}
        <div className="flex flex-col gap-4" style={{ height: '600px' }}>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {messages.map((msg, i) => (
              <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'ai'
                    ? 'bg-purple-900/60 border border-purple-700/50 text-purple-100 rounded-tl-none'
                    : 'bg-slate-700/80 border border-slate-600/50 text-slate-100 rounded-tr-none'
                )}>
                  <p className={cn('text-[10px] font-bold uppercase tracking-widest mb-1',
                    msg.role === 'ai' ? 'text-purple-400' : 'text-slate-400 text-right'
                  )}>{msg.role === 'ai' ? 'Shanaya' : 'You'}</p>
                  {msg.text}
                </div>
              </div>
            ))}
            {isListening && transcript && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm bg-slate-600/50 border border-slate-500/30 text-slate-300 italic rounded-tr-none">
                  {transcript}...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-3 pt-3 border-t border-white/10">
            {phase === 'listening' && (
              <>
                <div className="flex items-center gap-4">
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={cn(
                      'relative flex items-center justify-center w-16 h-16 rounded-full transition-all duration-200',
                      isListening
                        ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)] scale-110'
                        : 'bg-purple-600 hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                    )}
                  >
                    {isListening
                      ? <><MicOff className="h-7 w-7 text-white" /><span className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-60" /></>
                      : <Mic className="h-7 w-7 text-white" />
                    }
                  </button>
                  <Button variant="outline" size="sm" onClick={handleSkip}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 gap-1.5">
                    <SkipForward className="h-4 w-4" /> Skip
                  </Button>
                </div>
                <p className="text-xs text-slate-400">
                  {isListening ? 'Listening... tap mic to stop & submit' : 'Tap mic to answer'}
                </p>
              </>
            )}

            {phase === 'done' && (
              <div className="text-center space-y-3">
                <p className="text-green-400 font-semibold text-lg">🎉 Interview Complete!</p>
                <Button onClick={handleEnd} className="bg-purple-600 hover:bg-purple-500">
                  Back to Dashboard
                </Button>
              </div>
            )}

            {['fetching', 'evaluating', 'speaking', 'booting'].includes(phase) && (
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Volume2 className="h-4 w-4 animate-pulse text-purple-400" />
                {statusText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InterviewSessionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center">
        <p className="text-purple-300 text-lg animate-pulse">Loading session...</p>
      </div>
    }>
      <SessionContent />
    </Suspense>
  );
}
