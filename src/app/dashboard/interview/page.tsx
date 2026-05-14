'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Mic, Brain, Star, CheckCircle, Sparkles } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import { Suspense } from 'react';

function InterviewSetup() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [subject, setSubject] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [skills, setSkills] = useState('');
  const defaultSemester = searchParams.get('semester') || '1';
  const [semester, setSemester] = useState(defaultSemester);
  const subjects = semesterSubjects[semester] || [];

  const handleSemesterChange = (val: string) => {
    setSemester(val);
    setSubject(''); // reset subject when semester changes
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !experienceLevel || !skills) {
      toast({ title: 'Missing Fields', description: 'Please fill out all fields.', variant: 'destructive' });
      return;
    }
    const params = new URLSearchParams({ subject, experienceLevel, skills });
    router.push(`/dashboard/interview/session?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-500/30 mb-4">
            <Brain className="h-8 w-8 text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">AI Interview Readiness</h1>
          <p className="text-purple-300 mt-2 text-lg">Practice with Shanaya, your personal AI interviewer</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Form */}
          <Card className="bg-slate-900/80 border-purple-800/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" /> Interview Setup
              </CardTitle>
              <CardDescription className="text-slate-400">Configure your session and meet Shanaya!</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleStart} className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-slate-300">Semester</Label>
                  <Select onValueChange={handleSemesterChange} value={semester}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      {Object.keys(semesterSubjects).map((sem) => (
                        <SelectItem key={sem} value={sem} className="text-white">Semester {sem}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Subject</Label>
                  <Select onValueChange={setSubject} value={subject}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      {subjects.map((s) => (
                        <SelectItem key={s} value={s} className="text-white">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Experience Level</Label>
                  <Select onValueChange={setExperienceLevel} value={experienceLevel}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Select a level" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="entry-level" className="text-white">Entry-level</SelectItem>
                      <SelectItem value="mid-level" className="text-white">Mid-level</SelectItem>
                      <SelectItem value="senior-level" className="text-white">Senior-level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Skills to Assess</Label>
                  <Input value={skills} onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g., Sorting, Trees, Hashing"
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
                </div>
                <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-6 text-base shadow-lg shadow-purple-900/50 transition-all hover:scale-[1.02]">
                  <Mic className="mr-2 h-5 w-5" /> Start Interview with Shanaya
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Right */}
          <div className="space-y-5">
            <Card className="bg-slate-900/80 border-purple-800/40 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-purple-900 to-slate-900 p-8 flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full shadow-[0_0_40px_10px_rgba(168,85,247,0.4)] animate-pulse" />
                    <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-purple-500/60 bg-gradient-to-b from-purple-900 to-slate-900">
                      <div className="absolute top-0 left-0 right-0 h-14 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-full" />
                      <div className="absolute top-0 left-0 w-7 h-24 bg-amber-800 rounded-bl-3xl" />
                      <div className="absolute top-0 right-0 w-7 h-24 bg-amber-800 rounded-br-3xl" />
                      <div className="absolute top-7 left-1/2 -translate-x-1/2 w-20 h-24 bg-gradient-to-b from-[#FDDBB4] to-[#F5C28A] rounded-[50%]" />
                      <div className="absolute top-[52px] left-1/2 -translate-x-1/2 flex gap-5">
                        <div className="relative w-4 h-4">
                          <div className="w-4 h-4 bg-white rounded-full" />
                          <div className="absolute top-0.5 left-0.5 w-3 h-3 bg-slate-900 rounded-full" />
                          <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white rounded-full" />
                        </div>
                        <div className="relative w-4 h-4">
                          <div className="w-4 h-4 bg-white rounded-full" />
                          <div className="absolute top-0.5 left-0.5 w-3 h-3 bg-slate-900 rounded-full" />
                          <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white rounded-full" />
                        </div>
                      </div>
                      <div className="absolute top-[76px] left-1/2 -translate-x-1/2 w-8 h-2 bg-rose-400 rounded-full" />
                      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-purple-600 to-purple-800 rounded-t-[40%]" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-xl">Meet Shanaya</p>
                    <p className="text-purple-300 text-sm">Your AI Interview Coach</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/80 border-purple-800/40 backdrop-blur-sm">
              <CardContent className="p-5 space-y-3">
                <p className="text-slate-300 font-semibold text-sm uppercase tracking-wider">What to expect</p>
                {[
                  { icon: Mic, text: 'Voice-based Q&A — speak your answers naturally' },
                  { icon: Brain, text: '5 tailored questions based on your subject & level' },
                  { icon: Star, text: 'Instant AI feedback with score after each answer' },
                  { icon: CheckCircle, text: 'Animated Shanaya with lip-sync reacts to your answers' },
                ].map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-purple-400" />
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InterviewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center"><p className="text-purple-300 animate-pulse">Loading...</p></div>}>
      <InterviewSetup />
    </Suspense>
  );
}
