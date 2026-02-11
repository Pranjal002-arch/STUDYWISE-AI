'use client';

import { getPersonalizedRecommendations } from '@/ai/flows/personalized-study-recommendations';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { CheckCircle, Info } from 'lucide-react';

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
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <Skeleton className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-full" />
          </div>
          <div className="flex items-start gap-3">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="flex items-start gap-3">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <p className="text-muted-foreground">
        Could not load recommendations.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-lg border bg-accent/50 p-3">
        <Info className="h-5 w-5 flex-shrink-0 text-accent-foreground mt-0.5" />
        <p className="text-sm text-muted-foreground">
            {result.reasoning}
        </p>
      </div>

      <div className="space-y-3">
        {result.recommendations.map((rec, index) => (
           <div key={index} className="flex items-start gap-3">
             <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
             <p className="text-sm font-medium">{rec}</p>
           </div>
        ))}
      </div>
    </div>
  );
}
