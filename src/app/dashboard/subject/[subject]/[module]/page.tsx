'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useParams } from 'next/navigation';
import RoadmapContent from '../roadmap-content';

export default function ModulePage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);
  const moduleName = decodeURIComponent(params.module as string);

  if (moduleName === 'Roadmap') {
    return <RoadmapContent subjectName={subjectName} />;
  }

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <p className="text-sm text-muted-foreground">{subjectName}</p>
          <h1 className="text-3xl font-bold tracking-tight">{moduleName}</h1>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{moduleName} Content</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Content for the {moduleName} module of {subjectName} will be
            displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
