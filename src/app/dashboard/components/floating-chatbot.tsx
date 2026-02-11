'use client';

import { askQuestion } from '@/ai/flows/ai-chatbot-subject-questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Send, User, MessageSquare, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'bot';
  content: string;
};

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

  useEffect(() => {
    setCurrentSubject(subjects[0] || 'General');
  }, [semester, subjects]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const result = await askQuestion({
        subject: currentSubject,
        question: input,
      });
      const botMessage: Message = { role: 'bot', content: result.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: 'bot',
        content: 'Sorry, I ran into an error. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error('Chatbot error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={cn("fixed bottom-8 right-8 z-50 transition-all", isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100')}>
        <Button
          size="icon"
          className="h-16 w-16 rounded-full shadow-lg"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquare size={32} />
        </Button>
      </div>
      
      <div className={cn("fixed bottom-8 right-8 z-50 transition-all duration-300", !isOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100')} style={{transformOrigin: 'bottom right'}}>
        <Card className="flex h-[600px] w-[400px] flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bot /> AI Subject Chatbot
            </CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-4 overflow-hidden">
            <div className="flex-1">
              <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-center">
                      Ask me anything about {currentSubject}!
                    </div>
                  )}
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-3 ${
                        message.role === 'user' ? 'justify-end' : ''
                      }`}
                    >
                      {message.role === 'bot' && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                          <Bot size={20} />
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      {message.role === 'user' && (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted flex-shrink-0">
                          <User size={20} />
                        </div>
                      )}
                    </div>
                  ))}
                  {loading && (
                      <div className="flex items-start gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                              <Bot size={20} />
                          </div>
                          <div className="max-w-[75%] rounded-lg p-3 bg-muted">
                              <div className="flex items-center space-x-1">
                                  <span className="h-2 w-2 animate-pulse rounded-full bg-foreground/50 [animation-delay:-0.3s]"></span>
                                  <span className="h-2 w-2 animate-pulse rounded-full bg-foreground/50 [animation-delay:-0.15s]"></span>
                                  <span className="h-2 w-2 animate-pulse rounded-full bg-foreground/50"></span>
                              </div>
                          </div>
                      </div>
                  )}
                </div>
              </ScrollArea>
            </div>
            <form
              onSubmit={handleSendMessage}
              className="flex items-center gap-2 border-t pt-4"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask about ${currentSubject}...`}
                disabled={loading}
                className="flex-1"
              />
              <Button type="submit" disabled={loading || !input.trim()}>
                <Send size={16} />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
