'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronRight, Lightbulb, Star, RefreshCw } from 'lucide-react';
import semesterSubjects from '@/lib/subjects';

type RecommendationResult = {
  recommendations: string[];
  reasoning: string;
};

export default function Recommendations({ currentSubject: propSubject }: { currentSubject?: string } = {}) {
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const semester = searchParams.get('semester') || '1';
  const subjects = semesterSubjects[semester] || [];
  const currentSubject = propSubject || subjects[0] || 'General';

  async function fetchRecommendations() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentSubject, semesterSubjects: subjects }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRecommendations();
  }, [semester, currentSubject]);

  const handleTopicClick = (topic: string) => {
    window.dispatchEvent(new CustomEvent('open-ai-chat', { detail: { topic } }));
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-4 rounded-xl border border-primary/10 bg-primary/5 p-4 animate-pulse">
          <div className="h-6 w-6 rounded bg-primary/20" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/4 rounded bg-primary/20" />
            <div className="h-3 w-full rounded bg-primary/20" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-9 w-32 rounded-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="py-6 text-center space-y-3">
        <p className="text-sm text-muted-foreground">Could not load recommendations.</p>
        <button
          onClick={fetchRecommendations}
          className="flex items-center gap-2 mx-auto text-sm text-primary hover:underline"
        >
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
        <Lightbulb className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
        <div>
          <p className="text-xs font-semibold text-primary">
            AI Insight · <span className="text-primary/70">{currentSubject}</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-primary/80">{result.reasoning}</p>
        </div>
      </div>

      <div>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Star className="h-4 w-4 text-primary fill-primary" /> Topics to Study
        </h4>
        <div className="flex flex-wrap gap-2">
          {result.recommendations.map((rec, index) => (
            <button
              key={index}
              onClick={() => handleTopicClick(rec)}
              className="group relative flex items-center gap-1.5 overflow-hidden rounded-full border bg-background px-3 py-1.5 text-xs font-medium transition-all hover:border-primary/50 hover:bg-primary/5 hover:text-primary hover:shadow-md active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative">{rec}</span>
              <ChevronRight className="relative h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={fetchRecommendations}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
      >
        <RefreshCw className="h-3 w-3" /> Refresh recommendations
      </button>
    </div>
  );
}
