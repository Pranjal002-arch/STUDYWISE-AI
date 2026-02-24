'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookOpenCheck,
  ChevronRight,
  FileText,
  HelpCircle,
  Map,
  Video,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SubjectPage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);

  const allModules = [
    {
      name: 'Roadmap',
      description: 'The complete study plan for the subject.',
      icon: Map,
    },
    {
      name: 'Video Lectures',
      description: 'Watch videos as per the roadmap.',
      icon: Video,
    },
    {
      name: 'Previous Year Questions',
      description: 'Practice with last 5 years of papers.',
      icon: FileText,
    },
    {
      name: 'Quizzes',
      description: 'Test your knowledge with quizzes.',
      icon: HelpCircle,
    },
    {
      name: 'Review and Assessment',
      description: 'Review and assess your knowledge.',
      icon: BookOpenCheck,
    },
  ];

  const subjectsWithFourModules = [
    'Engineering Physics',
    'Engineering Chemistry',
    'Engineering Mathematics I',
  ];

  const modules = subjectsWithFourModules.includes(subjectName)
    ? allModules.slice(0, 4)
    : allModules;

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
              href={`/dashboard/subject/${encodeURIComponent(
                subjectName
              )}/${encodeURIComponent(module.name)}`}
              key={index}
              className="group flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-all hover:border-primary/50 hover:bg-primary/5 hover:shadow-sm"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <module.icon size={24} />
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
