'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { roadmaps, RoadmapSection } from '@/lib/roadmap-data';
import {
  Target,
  CheckCircle,
  Lightbulb,
  BookOpen,
  HelpCircle,
  AlertTriangle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

type RoadmapContentProps = {
  subjectName: string;
};

const SectionIcon = ({ variant }: { variant: RoadmapSection['variant'] }) => {
  switch (variant) {
    case 'important':
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case 'extra':
      return <Lightbulb className="h-5 w-5 text-yellow-500" />;
    case 'practice':
      return <BookOpen className="h-5 w-5 text-blue-500" />;
    case 'questions':
      return <HelpCircle className="h-5 w-5 text-purple-500" />;
    default:
      return <Target className="h-5 w-5 text-gray-500" />;
  }
};

export default function RoadmapContent({ subjectName }: RoadmapContentProps) {
  const roadmap = roadmaps[subjectName];

  if (!roadmap) {
    return (
      <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Roadmap for {subjectName}
          </h1>
        </div>
        <Card className="flex flex-col items-center justify-center p-8 text-center">
            <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
            <h2 className="text-2xl font-semibold">Roadmap Not Found</h2>
            <p className="text-muted-foreground mt-2">
                A detailed roadmap for this subject has not been created yet.
            </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Roadmap: {roadmap.title}
        </h1>
      </div>
      <div className="space-y-6">
        {roadmap.sections.map((section, index) => (
          <Card key={index} className="overflow-hidden">
            {section.title && (
                 <CardHeader className={cn("flex flex-row items-center gap-3 space-y-0 pb-3", 
                    section.variant === 'important' && 'bg-green-500/10'
                 )}>
                    <SectionIcon variant={section.variant} />
                    <CardTitle className="text-lg font-semibold">
                      {section.title}
                    </CardTitle>
                 </CardHeader>
            )}
             <CardContent className={cn("pt-4", !section.title && "!pt-6")}>
              {Array.isArray(section.content) ? (
                <ul className="space-y-3">
                  {section.content.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                      <span className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') }} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">{section.content}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
