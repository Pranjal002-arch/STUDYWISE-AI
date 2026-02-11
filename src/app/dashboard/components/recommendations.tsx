'use client';

import { getPersonalizedRecommendations } from '@/ai/flows/personalized-study-recommendations';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { ChevronRight, Lightbulb, Star } from 'lucide-react';

type RecommendationResult = {
  recommendations: string[];
  reasoning: string;
};

export default function Recommendations() {
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      setLoading(true);
      try {
        const recommendations = await getPersonalizedRecommendations({
          performanceData: JSON.stringify({
            'Data Structures': 90,
            'Compiler Design': 45,
            'Web Technologies': 75,
          }),
          selectedSubjects: ['Data Structures', 'Compiler Design'],
          currentSubject: 'Data Structures',
        });
        setResult(recommendations);
      } catch (error) {
        console.error('Failed to get recommendations:', error);
        setResult(null);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <Skeleton className="h-8 w-8 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
        <div className="space-y-4 pt-2">
          <Skeleton className="h-4 w-1/3" />
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-8 flex-1" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-8 w-4/5" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-8 w-3/5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        Could not load recommendations. Please try again later.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Lightbulb className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
        <div>
          <h4 className="font-semibold text-primary">Here&apos;s why</h4>
          <p className="mt-1 text-sm text-primary/80">
            {result.reasoning}
          </p>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-base font-semibold">Your Action Plan</h4>
        <div className="space-y-2">
          {result.recommendations.map((rec, index) => (
            <div
              key={index}
              className="group flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-sm"
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Star size={18} />
              </div>
              <p className="flex-1 text-sm font-medium">{rec}</p>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
