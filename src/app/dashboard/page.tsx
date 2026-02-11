import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Book,
  BrainCircuit,
  Lightbulb,
  TrendingDown,
} from 'lucide-react';
import PerformanceChart from './components/performance-chart';
import Recommendations from './components/recommendations';
import { Button } from '@/components/ui/button';
import semesterSubjects from '@/lib/subjects';
import Link from 'next/link';

type DashboardPageProps = {
  searchParams?: {
    semester?: string;
  };
};

export default function DashboardPage({ searchParams }: DashboardPageProps) {
  const semester = searchParams?.semester || '1';
  const subjects = semesterSubjects[semester] || [];

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      {/* Performance Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex aspect-square flex-col items-center justify-center p-4 text-center">
            <Book className="h-8 w-8 text-muted-foreground" />
            <p className="mt-4 text-sm font-medium">Current Subject</p>
            <p
              className="mt-1 truncate text-2xl font-bold"
              title="Data Structures"
            >
              Data Structures
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex aspect-square flex-col items-center justify-center p-4 text-center">
            <TrendingDown className="h-8 w-8 text-destructive" />
            <p className="mt-4 text-sm font-medium">Weakest Subject</p>
            <p
              className="mt-1 truncate text-2xl font-bold"
              title="Compiler Design"
            >
              Compiler Design
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex aspect-square flex-col items-center justify-center p-4 text-center">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <p className="mt-4 text-sm font-medium">Interview Readiness</p>
            <p className="mt-1 text-2xl font-bold">78%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex aspect-square flex-col items-center justify-center p-4 text-center">
            <BarChart className="h-8 w-8 text-muted-foreground" />
            <p className="mt-4 text-sm font-medium">Subjects Completed</p>
            <p className="mt-1 text-2xl font-bold">12</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Performance Graph */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" /> Semester Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <PerformanceChart />
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" /> AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Recommendations />
          </CardContent>
        </Card>
      </div>

      {/* Semester Subjects */}
      <Card>
        <CardHeader>
          <CardTitle>Semester {semester} Subjects</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {subjects.map((subject) => (
            <Button
              key={subject}
              variant="outline"
              className="transform transition-transform hover:scale-105"
              asChild
            >
              <Link href={`/dashboard/subject/${encodeURIComponent(subject)}`}>
                {subject}
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
