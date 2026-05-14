'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Code, Loader2, Sparkles, GitCompare, BarChart2, ClipboardPaste, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'c', 'c++', 'c#',
  'go', 'rust', 'php', 'ruby', 'kotlin', 'swift', 'sql', 'bash',
];

const MODES = [
  { id: 'explain', label: 'Explain', icon: Sparkles, desc: 'Understand what the code does' },
  { id: 'review', label: 'Review', icon: GitCompare, desc: 'Find bugs & improvements' },
  { id: 'complexity', label: 'Complexity', icon: BarChart2, desc: 'Analyze time & space complexity' },
];

const EXAMPLES: Record<string, string> = {
  javascript: `function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nconsole.log(fibonacci(10));`,
  python: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr\n\nprint(bubble_sort([64, 34, 25, 12, 22, 11, 90]))`,
  java: `public class BinarySearch {\n    public static int search(int[] arr, int target) {\n        int left = 0, right = arr.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}`,
};

export default function CodeExaminerPage() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [mode, setMode] = useState('explain');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const examine = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await fetch('/api/code-examiner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language, mode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.result);
    } catch (e: any) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    const example = EXAMPLES[language] || EXAMPLES.javascript;
    setCode(example);
    setResult('');
  };

  return (
    <div className="flex-1 p-4 pt-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Code className="h-7 w-7 text-indigo-500" /> Code Examiner
        </h1>
        <p className="text-muted-foreground mt-1">Paste any code and get instant AI-powered analysis.</p>
      </div>

      {/* Mode Tabs */}
      <Tabs value={mode} onValueChange={(v) => { setMode(v); setResult(''); }}>
        <TabsList className="grid grid-cols-3 w-full max-w-lg">
          {MODES.map((m) => (
            <TabsTrigger key={m.id} value={m.id} className="flex items-center gap-1.5 text-sm">
              <m.icon className="h-4 w-4" /> {m.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <p className="text-xs text-muted-foreground mt-2">
          {MODES.find((m) => m.id === mode)?.desc}
        </p>
      </Tabs>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Left: Input ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Select value={language} onValueChange={(v) => { setLanguage(v); setResult(''); }}>
                <SelectTrigger className="w-40 h-8 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((l) => (
                    <SelectItem key={l} value={l} className="capitalize">{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Badge variant="secondary" className="text-xs capitalize">{language}</Badge>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={loadExample} className="h-8 text-xs gap-1">
                <ClipboardPaste className="h-3 w-3" /> Example
              </Button>
              <Button variant="ghost" size="sm" onClick={() => { setCode(''); setResult(''); }} className="h-8 text-xs gap-1">
                <Trash2 className="h-3 w-3" /> Clear
              </Button>
            </div>
          </div>

          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`Paste your ${language} code here...`}
            className="font-mono text-sm min-h-[400px] resize-none bg-muted/30"
            spellCheck={false}
          />

          <Button onClick={examine} disabled={loading || !code.trim()} className="w-full gap-2">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Analyzing...</> : <><Sparkles className="h-4 w-4" /> Examine Code</>}
          </Button>
        </div>

        {/* ── Right: Output ── */}
        <Card className="min-h-[480px] flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              {MODES.find((m) => m.id === mode)?.label} Result
            </CardTitle>
            <Separator />
          </CardHeader>
          <CardContent className="flex-1 overflow-auto">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                <p className="text-sm">Examining your code...</p>
              </div>
            )}
            {error && (
              <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive">
                {error}
              </div>
            )}
            {!loading && !error && !result && (
              <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground">
                <Code className="h-10 w-10 opacity-20" />
                <p className="text-sm">Your analysis will appear here</p>
              </div>
            )}
            {result && (
              <div className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
