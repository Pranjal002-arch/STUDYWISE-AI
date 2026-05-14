'use client';

import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, X, Sparkles, Zap, GraduationCap, User } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

type Message = { role: 'user' | 'bot'; content: string; time?: string };

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const semester = searchParams.get('semester') || '1';
  const subjects = semesterSubjects[semester] || [];
  const [currentSubject, setCurrentSubject] = useState(subjects[0] || 'General');

  useEffect(() => { setCurrentSubject(subjects[0] || 'General'); }, [semester]);

  const callChatAPI = async (subject: string, question: string, history: Message[]): Promise<string> => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, question, history }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed');
    return data.answer;
  };

  const handleTopicAutoSend = useCallback(async (topic: string) => {
    const question = `Tell me more about ${topic}`;
    setIsOpen(true);
    setMessages((prev) => [...prev, { role: 'user', content: question, time: getTime() }]);
    setLoading(true);
    try {
      const answer = await callChatAPI(currentSubject, question, messages);
      setMessages((prev) => [...prev, { role: 'bot', content: answer, time: getTime() }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', content: "Sorry, I couldn't fetch info on that topic.", time: getTime() }]);
    } finally { setLoading(false); }
  }, [currentSubject]);

  useEffect(() => {
    const handler = (e: Event) => {
      const topic = (e as CustomEvent).detail.topic;
      if (topic) handleTopicAutoSend(topic);
    };
    window.addEventListener('open-ai-chat', handler);
    return () => window.removeEventListener('open-ai-chat', handler);
  }, [handleTopicAutoSend]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const el = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: Message = { role: 'user', content: input, time: getTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const answer = await callChatAPI('', input, [...messages, userMsg]);
      setMessages((prev) => [...prev, { role: 'bot', content: answer, time: getTime() }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', content: 'Sorry, I ran into an error. Please try again.', time: getTime() }]);
    } finally { setLoading(false); }
  };

  const suggestions = [`Explain ${currentSubject}`, 'Give me study tips', 'Quiz me!', 'Help with assignments'];

  return (
    <>
      {/* FAB */}
      <div className={cn(
        'fixed bottom-6 right-6 z-50 transition-all duration-500',
        isOpen ? 'opacity-0 scale-0 pointer-events-none' : 'opacity-100 scale-100'
      )}>
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex h-16 w-16 items-center justify-center rounded-2xl shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7)' }}
        >
          {/* Glow ring */}
          <span className="absolute inset-0 rounded-2xl animate-ping opacity-20" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} />
          <span className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-40 blur-md transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} />
          <GraduationCap className="h-7 w-7 text-white relative z-10" />
          {/* Badge */}
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-[8px] font-black text-white shadow-lg border-2 border-slate-950">AI</span>
        </button>
      </div>

      {/* Chat Window */}
      <div
        className={cn(
          'fixed bottom-6 right-6 z-50 transition-all duration-500',
          !isOpen ? 'opacity-0 scale-90 translate-y-4 pointer-events-none' : 'opacity-100 scale-100 translate-y-0'
        )}
        style={{ transformOrigin: 'bottom right' }}
      >
        <div
          className="flex h-[650px] w-[400px] flex-col overflow-hidden rounded-3xl shadow-2xl"
          style={{
            background: 'linear-gradient(160deg, #0f0c29, #1a1040, #0d0d1a)',
            border: '1px solid rgba(139,92,246,0.25)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Header */}
          <div
            className="relative flex items-center justify-between px-5 py-4 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.2), rgba(236,72,153,0.1))', borderBottom: '1px solid rgba(139,92,246,0.2)' }}
          >
            {/* Animated background orbs */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full blur-2xl opacity-30 animate-pulse" style={{ background: '#6366f1' }} />
            <div className="absolute -bottom-4 right-10 w-16 h-16 rounded-full blur-xl opacity-20 animate-pulse" style={{ background: '#a855f7', animationDelay: '1s' }} />

            <div className="relative flex items-center gap-3">
              {/* Avatar */}
              <div className="relative">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                >
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-slate-950 shadow" />
              </div>
              <div>
                <p className="text-sm font-bold text-white tracking-wide">StudyWise AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[10px] text-purple-300/80 font-medium">Always ready to help</p>
                </div>
              </div>
            </div>

            <div className="relative flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  onClick={() => setMessages([])}
                  className="text-[10px] text-purple-300/60 hover:text-purple-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-purple-300/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 px-4 py-4" ref={scrollAreaRef}>
            <div className="space-y-5">

              {/* Empty state */}
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-5">
                  {/* Animated icon */}
                  <div className="relative">
                    <div
                      className="flex h-20 w-20 items-center justify-center rounded-3xl shadow-2xl"
                      style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.2))', border: '1px solid rgba(139,92,246,0.3)' }}
                    >
                      <Sparkles className="h-9 w-9 text-purple-400" />
                    </div>
                    <div className="absolute inset-0 rounded-3xl animate-ping opacity-10" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} />
                  </div>

                  <div>
                    <p className="font-bold text-white text-base">Hey there! 👋</p>
                    <p className="text-xs text-slate-400 mt-1.5 px-4 leading-relaxed">
                      I'm your AI study companion. Ask me anything — concepts, problems, tips, or just chat!
                    </p>
                  </div>

                  {/* Suggestion chips */}
                  <div className="flex flex-wrap justify-center gap-2 w-full px-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => setInput(s)}
                        className="text-[11px] px-3 py-1.5 rounded-full font-medium transition-all duration-200 hover:scale-105"
                        style={{
                          background: 'rgba(99,102,241,0.1)',
                          border: '1px solid rgba(139,92,246,0.25)',
                          color: '#c4b5fd',
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.25)';
                          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(139,92,246,0.5)';
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(99,102,241,0.1)';
                          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(139,92,246,0.25)';
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              {messages.map((msg, i) => (
                <div key={i} className={cn('flex gap-2.5', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
                  {/* Avatar */}
                  <div className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-md mt-0.5',
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      : 'bg-gradient-to-br from-violet-600 to-purple-700'
                  )}>
                    {msg.role === 'user'
                      ? <User className="h-4 w-4 text-white" />
                      : <GraduationCap className="h-4 w-4 text-white" />
                    }
                  </div>

                  <div className={cn('flex flex-col max-w-[78%]', msg.role === 'user' ? 'items-end' : 'items-start')}>
                    <div
                      className="rounded-2xl px-4 py-3 text-sm leading-relaxed"
                      style={msg.role === 'user' ? {
                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                        color: 'white',
                        borderRadius: '18px 4px 18px 18px',
                        boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                      } : {
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(139,92,246,0.2)',
                        color: '#e2e8f0',
                        borderRadius: '4px 18px 18px 18px',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                          strong: ({ children }) => <strong className="font-bold text-purple-300">{children}</strong>,
                          code: ({ children }) => (
                            <code className="px-1.5 py-0.5 rounded text-[11px] font-mono" style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
                              {children}
                            </code>
                          ),
                          ul: ({ children }) => <ul className="list-disc list-inside space-y-0.5 mt-1">{children}</ul>,
                          ol: ({ children }) => <ol className="list-decimal list-inside space-y-0.5 mt-1">{children}</ol>,
                          li: ({ children }) => <li className="text-sm">{children}</li>,
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                    {msg.time && (
                      <span className="text-[9px] text-slate-600 mt-1 px-1">{msg.time}</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex gap-2.5 flex-row">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 shadow-md mt-0.5">
                    <Zap className="h-4 w-4 text-white animate-pulse" />
                  </div>
                  <div
                    className="rounded-2xl px-5 py-4"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(139,92,246,0.2)',
                      borderRadius: '4px 18px 18px 18px',
                    }}
                  >
                    <div className="flex gap-1.5 items-center">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-2 w-2 rounded-full animate-bounce"
                          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', animationDelay: `${i * 180}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div
            className="px-4 py-3"
            style={{ borderTop: '1px solid rgba(139,92,246,0.15)', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(20px)' }}
          >
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 rounded-2xl px-4 py-2.5 transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.2)')}
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                disabled={loading}
                className="flex-1 border-none bg-transparent text-sm text-white placeholder:text-slate-500 focus-visible:ring-0 shadow-none px-0"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-30 hover:scale-110 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 4px 12px rgba(99,102,241,0.4)' }}
              >
                <Send className="h-3.5 w-3.5 text-white" />
              </button>
            </form>
            <p className="mt-2 text-center text-[9px] text-slate-600">Powered by LLaMA 3.1 · May make mistakes</p>
          </div>
        </div>
      </div>
    </>
  );
}
