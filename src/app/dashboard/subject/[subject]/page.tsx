'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BookOpenCheck, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SubjectPage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);

  const modules = [
    { name: 'Module 1', description: 'Introduction and fundamental concepts.' },
    { name: 'Module 2', description: 'Core principles and theories.' },
    { name: 'Module 3', description: 'Advanced topics and applications.' },
    { name: 'Module 4', description: 'Case studies and practical examples.' },
    { name: 'Module 5', description: 'Review and assessment.' },
  ];

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{subjectName}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course Modules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {modules.map((module, index) => (
            <Link
              href="#"
              key={index}
              className="group flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-sm"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <BookOpenCheck size={24} />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{module.name}</p>
                <p className="text-sm text-muted-foreground">
                  {module.description}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
