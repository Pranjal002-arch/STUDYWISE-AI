'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  MessageSquare,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const aiTools = [
  {
    title: 'AI Chatbot',
    description:
      'Ask questions and get instant answers from our AI assistant on any subject.',
    icon: MessageSquare,
    href: '/dashboard/chatbot',
    color: 'text-sky-500',
    bgColor: 'bg-sky-500/10',
  },
  {
    title: 'Interview Readiness',
    description:
      'Prepare for technical interviews with AI-generated questions and feedback.',
    icon: Sparkles,
    href: '/dashboard/interview',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
  },
  {
    title: 'Personalized Recommendations',
    description:
      'Get AI-powered suggestions on what to study next based on your performance.',
    icon: Lightbulb,
    href: '/dashboard',
    color: 'text-violet-500',
    bgColor: 'bg-violet-500/10',
  },
];

export default function AiToolsPage() {
  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Explore AI Tools
          </h1>
          <p className="text-muted-foreground">
            Leverage the power of AI to enhance your learning experience.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aiTools.map((tool) => (
          <Card
            key={tool.title}
            className="flex flex-col justify-between transition-all hover:shadow-lg"
          >
            <CardHeader>
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-lg',
                    tool.bgColor
                  )}
                >
                  <tool.icon className={cn('h-6 w-6', tool.color)} />
                </div>
                <CardTitle>{tool.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground">{tool.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild className="w-full">
                <Link href={tool.href}>
                  Go to Tool <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
