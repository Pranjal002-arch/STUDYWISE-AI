'use client';

import { getPersonalizedRecommendations } from '@/ai/flows/personalized-study-recommendations';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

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
      <div className="space-y-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex flex-wrap gap-2 pt-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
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
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{result.reasoning}</p>
      <div className="flex flex-wrap gap-2">
        {result.recommendations.map((rec, index) => (
          <Badge key={index} variant="secondary" className="text-sm">
            {rec}
          </Badge>
        ))}
      </div>
    </div>
  );
}
