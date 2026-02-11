'use client';

import { aiInterviewReadiness } from '@/ai/flows/ai-interview-readiness';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useState } from 'react';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

type InterviewResult = {
  interviewQuestion: string;
  explanation: string;
  knowledgeEstimate: string;
};

export default function InterviewPage() {
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const [subject, setSubject] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [skills, setSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InterviewResult | null>(null);

  const semester = searchParams.get('semester') || '1';
  const subjects = semesterSubjects[semester] || [];

  const aiInterviewerImage = PlaceHolderImages.find(
    (img) => img.id === 'ai-interviewer'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !experienceLevel || !skills) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill out all fields to start the interview.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await aiInterviewReadiness({
        subject,
        experienceLevel,
        skills,
      });
      setResult(response);
    } catch (error) {
      console.error('Interview readiness error:', error);
      toast({
        title: 'An Error Occurred',
        description:
          'Could not generate an interview question. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const knowledgePercentage = result
    ? parseInt(result.knowledgeEstimate.replace('%', ''))
    : 0;

  return (
    <div className="container mx-auto max-w-4xl p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">AI Interview Readiness</h1>
        <p className="text-muted-foreground mt-2">Test your skills with our friendly AI interviewer!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Interview Setup</CardTitle>
              <CardDescription>
                Tell us what you want to be quizzed on.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Select onValueChange={setSubject} value={subject}>
                    <SelectTrigger id="subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select onValueChange={setExperienceLevel} value={experienceLevel}>
                    <SelectTrigger id="experience">
                      <SelectValue placeholder="Select a level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry-level">Entry-level</SelectItem>
                      <SelectItem value="mid-level">Mid-level</SelectItem>
                      <SelectItem value="senior-level">Senior-level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="skills">Skills</Label>
                  <Input
                    id="skills"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g., Sorting, Hashing"
                  />
                </div>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Start Interview
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            {!result && !loading && aiInterviewerImage && (
                 <Card className="flex flex-col items-center justify-center text-center p-8 h-full">
                    <Image
                        src={aiInterviewerImage.imageUrl}
                        alt={aiInterviewerImage.description}
                        width={200}
                        height={200}
                        className="rounded-full mb-6 shadow-lg"
                        data-ai-hint={aiInterviewerImage.imageHint}
                    />
                    <h2 className="text-2xl font-semibold">I'm ready when you are!</h2>
                    <p className="text-muted-foreground mt-2">
                        Complete the setup on the left to get your first question.
                    </p>
                </Card>
            )}

            {loading && (
                 <Card className="flex items-center justify-center h-full p-8">
                     <div className="flex flex-col items-center text-center">
                        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
                        <p className="text-lg font-medium">Generating your question...</p>
                        <p className="text-muted-foreground">Our AI is thinking hard!</p>
                     </div>
                 </Card>
            )}

            {result && (
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Interview Question</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-lg font-semibold leading-relaxed">
                                {result.interviewQuestion}
                            </p>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Lightbulb className="text-yellow-500" /> What the interviewer is looking for
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{result.explanation}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Knowledge Estimate</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                           <div className="flex items-center justify-between">
                             <p className="text-muted-foreground">Based on your input, our AI estimates your knowledge level at:</p>
                             <Badge variant="default" className="text-lg">{result.knowledgeEstimate}</Badge>
                           </div>
                           <Progress value={knowledgePercentage} className="w-full" />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
