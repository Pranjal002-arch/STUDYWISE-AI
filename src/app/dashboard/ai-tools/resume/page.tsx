'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Experience = { company: string; role: string; duration: string; description: string };
type Education = { institution: string; degree: string; year: string; gpa: string };
type Project = { name: string; tech: string; description: string };

type ResumeData = {
  name: string; email: string; phone: string; location: string; linkedin: string; github: string;
  summary: string; skills: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
};

const defaultData: ResumeData = {
  name: 'Your Name', email: 'email@example.com', phone: '+1 234 567 8900',
  location: 'City, Country', linkedin: 'linkedin.com/in/yourname', github: 'github.com/yourname',
  summary: 'Motivated software engineer with experience in building scalable web applications.',
  skills: 'JavaScript, TypeScript, React, Node.js, Python, SQL, Git',
  experience: [{ company: 'Tech Corp', role: 'Software Engineer', duration: 'Jan 2023 – Present', description: 'Built and maintained full-stack web applications using React and Node.js.' }],
  education: [{ institution: 'State University', degree: 'B.Tech Computer Science', year: '2019 – 2023', gpa: '8.5/10' }],
  projects: [{ name: 'Portfolio Website', tech: 'React, Tailwind CSS', description: 'Personal portfolio showcasing projects and skills.' }],
};

type Template = 'classic' | 'modern' | 'minimal';

// ── Templates ──────────────────────────────────────────────────────────────

function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white text-black p-8 min-h-[1056px] font-serif text-[13px] leading-relaxed">
      <div className="text-center border-b-2 border-black pb-4 mb-4">
        <h1 className="text-3xl font-bold uppercase tracking-widest">{data.name}</h1>
        <p className="text-sm mt-1">{data.email} · {data.phone} · {data.location}</p>
        <p className="text-sm">{data.linkedin} · {data.github}</p>
      </div>

      {data.summary && (
        <Section title="Summary">
          <p>{data.summary}</p>
        </Section>
      )}

      {data.experience.length > 0 && (
        <Section title="Experience">
          {data.experience.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between font-bold"><span>{e.role}</span><span>{e.duration}</span></div>
              <div className="italic text-gray-600">{e.company}</div>
              <p className="mt-1">{e.description}</p>
            </div>
          ))}
        </Section>
      )}

      {data.education.length > 0 && (
        <Section title="Education">
          {data.education.map((e, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between font-bold"><span>{e.degree}</span><span>{e.year}</span></div>
              <div className="italic text-gray-600">{e.institution}{e.gpa && ` · GPA: ${e.gpa}`}</div>
            </div>
          ))}
        </Section>
      )}

      {data.projects.length > 0 && (
        <Section title="Projects">
          {data.projects.map((p, i) => (
            <div key={i} className="mb-2">
              <span className="font-bold">{p.name}</span>{p.tech && <span className="text-gray-500"> | {p.tech}</span>}
              <p>{p.description}</p>
            </div>
          ))}
        </Section>
      )}

      {data.skills && (
        <Section title="Skills">
          <p>{data.skills}</p>
        </Section>
      )}
    </div>
  );
}

function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white text-black min-h-[1056px] font-sans text-[13px] flex">
      {/* Left sidebar */}
      <div className="w-[35%] bg-slate-800 text-white p-6 flex flex-col gap-5">
        <div>
          <h1 className="text-2xl font-bold leading-tight">{data.name}</h1>
          <p className="text-slate-300 text-xs mt-1">{data.location}</p>
        </div>
        <div>
          <SidebarSection title="Contact">
            <p>{data.email}</p>
            <p>{data.phone}</p>
            <p>{data.linkedin}</p>
            <p>{data.github}</p>
          </SidebarSection>
        </div>
        {data.skills && (
          <SidebarSection title="Skills">
            <div className="flex flex-wrap gap-1 mt-1">
              {data.skills.split(',').map((s, i) => (
                <span key={i} className="bg-slate-600 rounded px-2 py-0.5 text-xs">{s.trim()}</span>
              ))}
            </div>
          </SidebarSection>
        )}
        {data.education.length > 0 && (
          <SidebarSection title="Education">
            {data.education.map((e, i) => (
              <div key={i} className="mb-2">
                <p className="font-semibold text-xs">{e.degree}</p>
                <p className="text-slate-300 text-xs">{e.institution}</p>
                <p className="text-slate-400 text-xs">{e.year}{e.gpa && ` · ${e.gpa}`}</p>
              </div>
            ))}
          </SidebarSection>
        )}
      </div>

      {/* Right content */}
      <div className="flex-1 p-6 flex flex-col gap-5">
        {data.summary && (
          <ModernSection title="Profile">
            <p className="text-gray-600">{data.summary}</p>
          </ModernSection>
        )}
        {data.experience.length > 0 && (
          <ModernSection title="Experience">
            {data.experience.map((e, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="font-bold">{e.role}</span><span className="text-gray-400 text-xs">{e.duration}</span></div>
                <p className="text-slate-500 text-xs">{e.company}</p>
                <p className="mt-1 text-gray-600">{e.description}</p>
              </div>
            ))}
          </ModernSection>
        )}
        {data.projects.length > 0 && (
          <ModernSection title="Projects">
            {data.projects.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="font-bold">{p.name}</span>{p.tech && <span className="text-gray-400 text-xs"> · {p.tech}</span>}
                <p className="text-gray-600">{p.description}</p>
              </div>
            ))}
          </ModernSection>
        )}
      </div>
    </div>
  );
}

function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white text-black p-10 min-h-[1056px] font-sans text-[13px] leading-relaxed">
      <h1 className="text-4xl font-light tracking-tight">{data.name}</h1>
      <p className="text-gray-500 text-sm mt-1">{data.email} · {data.phone} · {data.location} · {data.linkedin}</p>
      <div className="border-t border-gray-200 mt-4 pt-4 space-y-5">
        {data.summary && <p className="text-gray-600">{data.summary}</p>}

        {data.experience.length > 0 && (
          <MinimalSection title="Experience">
            {data.experience.map((e, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between text-sm"><span className="font-semibold">{e.role} — {e.company}</span><span className="text-gray-400">{e.duration}</span></div>
                <p className="text-gray-600 mt-0.5">{e.description}</p>
              </div>
            ))}
          </MinimalSection>
        )}

        {data.education.length > 0 && (
          <MinimalSection title="Education">
            {data.education.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-1">
                <span>{e.degree}, <span className="text-gray-500">{e.institution}</span></span>
                <span className="text-gray-400">{e.year}</span>
              </div>
            ))}
          </MinimalSection>
        )}

        {data.projects.length > 0 && (
          <MinimalSection title="Projects">
            {data.projects.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="font-semibold">{p.name}</span>{p.tech && <span className="text-gray-400"> ({p.tech})</span>}
                <p className="text-gray-600">{p.description}</p>
              </div>
            ))}
          </MinimalSection>
        )}

        {data.skills && (
          <MinimalSection title="Skills">
            <p className="text-gray-600">{data.skills}</p>
          </MinimalSection>
        )}
      </div>
    </div>
  );
}

// ── Helper sub-components ───────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h2 className="text-sm font-bold uppercase tracking-widest border-b border-black mb-2">{title}</h2>
      {children}
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">{title}</h3>
      <div className="text-xs text-slate-200 space-y-0.5">{children}</div>
    </div>
  );
}

function ModernSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-700 border-b border-slate-200 pb-1 mb-2">{title}</h2>
      {children}
    </div>
  );
}

function MinimalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{title}</h2>
      {children}
    </div>
  );
}

// ── Main Page ───────────────────────────────────────────────────────────────

export default function ResumeBuilderPage() {
  const [data, setData] = useState<ResumeData>(defaultData);
  const [template, setTemplate] = useState<Template>('classic');

  const set = (field: keyof ResumeData, value: string) =>
    setData((d) => ({ ...d, [field]: value }));

  const setExp = (i: number, field: keyof Experience, value: string) =>
    setData((d) => { const exp = [...d.experience]; exp[i] = { ...exp[i], [field]: value }; return { ...d, experience: exp }; });

  const setEdu = (i: number, field: keyof Education, value: string) =>
    setData((d) => { const edu = [...d.education]; edu[i] = { ...edu[i], [field]: value }; return { ...d, education: edu }; });

  const setProj = (i: number, field: keyof Project, value: string) =>
    setData((d) => { const proj = [...d.projects]; proj[i] = { ...proj[i], [field]: value }; return { ...d, projects: proj }; });

  const handlePrint = () => window.print();

  const templates: { id: Template; label: string; desc: string }[] = [
    { id: 'classic', label: 'Classic', desc: 'Traditional serif layout' },
    { id: 'modern', label: 'Modern', desc: 'Two-column with sidebar' },
    { id: 'minimal', label: 'Minimal', desc: 'Clean & lightweight' },
  ];

  return (
    <>
      <style>{`@media print { .no-print { display: none !important; } .print-area { box-shadow: none !important; } }`}</style>

      <div className="flex h-screen overflow-hidden">
        {/* ── Left: Editor ── */}
        <div className="no-print w-[420px] shrink-0 border-r overflow-y-auto bg-background p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Resume Builder</h1>
            <Button size="sm" onClick={handlePrint}><Download className="h-4 w-4 mr-1" /> Export PDF</Button>
          </div>

          {/* Template Picker */}
          <div>
            <Label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Template</Label>
            <div className="grid grid-cols-3 gap-2">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={cn(
                    'rounded-lg border-2 p-2 text-left transition-all',
                    template === t.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  )}
                >
                  <p className="font-semibold text-xs">{t.label}</p>
                  <p className="text-[10px] text-muted-foreground">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <Tabs defaultValue="personal">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="personal" className="text-xs">Info</TabsTrigger>
              <TabsTrigger value="experience" className="text-xs">Exp</TabsTrigger>
              <TabsTrigger value="education" className="text-xs">Edu</TabsTrigger>
              <TabsTrigger value="projects" className="text-xs">Projects</TabsTrigger>
            </TabsList>

            {/* Personal */}
            <TabsContent value="personal" className="space-y-3 pt-2">
              {(['name', 'email', 'phone', 'location', 'linkedin', 'github'] as const).map((f) => (
                <div key={f}>
                  <Label className="capitalize text-xs">{f}</Label>
                  <Input value={data[f]} onChange={(e) => set(f, e.target.value)} className="mt-1 h-8 text-sm" />
                </div>
              ))}
              <div>
                <Label className="text-xs">Summary</Label>
                <Textarea value={data.summary} onChange={(e) => set('summary', e.target.value)} className="mt-1 text-sm" rows={3} />
              </div>
              <div>
                <Label className="text-xs">Skills (comma separated)</Label>
                <Textarea value={data.skills} onChange={(e) => set('skills', e.target.value)} className="mt-1 text-sm" rows={2} />
              </div>
            </TabsContent>

            {/* Experience */}
            <TabsContent value="experience" className="space-y-4 pt-2">
              {data.experience.map((e, i) => (
                <Card key={i}>
                  <CardContent className="p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setData((d) => ({ ...d, experience: d.experience.filter((_, j) => j !== i) }))}>
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                    {(['role', 'company', 'duration', 'description'] as const).map((f) => (
                      <div key={f}>
                        <Label className="capitalize text-xs">{f}</Label>
                        {f === 'description'
                          ? <Textarea value={e[f]} onChange={(ev) => setExp(i, f, ev.target.value)} className="mt-1 text-sm" rows={2} />
                          : <Input value={e[f]} onChange={(ev) => setExp(i, f, ev.target.value)} className="mt-1 h-8 text-sm" />}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" size="sm" className="w-full" onClick={() => setData((d) => ({ ...d, experience: [...d.experience, { company: '', role: '', duration: '', description: '' }] }))}>
                <Plus className="h-4 w-4 mr-1" /> Add Experience
              </Button>
            </TabsContent>

            {/* Education */}
            <TabsContent value="education" className="space-y-4 pt-2">
              {data.education.map((e, i) => (
                <Card key={i}>
                  <CardContent className="p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setData((d) => ({ ...d, education: d.education.filter((_, j) => j !== i) }))}>
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                    {(['degree', 'institution', 'year', 'gpa'] as const).map((f) => (
                      <div key={f}>
                        <Label className="capitalize text-xs">{f === 'gpa' ? 'GPA' : f}</Label>
                        <Input value={e[f]} onChange={(ev) => setEdu(i, f, ev.target.value)} className="mt-1 h-8 text-sm" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" size="sm" className="w-full" onClick={() => setData((d) => ({ ...d, education: [...d.education, { institution: '', degree: '', year: '', gpa: '' }] }))}>
                <Plus className="h-4 w-4 mr-1" /> Add Education
              </Button>
            </TabsContent>

            {/* Projects */}
            <TabsContent value="projects" className="space-y-4 pt-2">
              {data.projects.map((p, i) => (
                <Card key={i}>
                  <CardContent className="p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="text-xs">#{i + 1}</Badge>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setData((d) => ({ ...d, projects: d.projects.filter((_, j) => j !== i) }))}>
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                    {(['name', 'tech', 'description'] as const).map((f) => (
                      <div key={f}>
                        <Label className="capitalize text-xs">{f === 'tech' ? 'Technologies' : f}</Label>
                        {f === 'description'
                          ? <Textarea value={p[f]} onChange={(ev) => setProj(i, f, ev.target.value)} className="mt-1 text-sm" rows={2} />
                          : <Input value={p[f]} onChange={(ev) => setProj(i, f, ev.target.value)} className="mt-1 h-8 text-sm" />}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" size="sm" className="w-full" onClick={() => setData((d) => ({ ...d, projects: [...d.projects, { name: '', tech: '', description: '' }] }))}>
                <Plus className="h-4 w-4 mr-1" /> Add Project
              </Button>
            </TabsContent>
          </Tabs>
        </div>

        {/* ── Right: Live Preview ── */}
        <div className="flex-1 overflow-auto bg-gray-100 p-6 print:p-0 print:bg-white">
          <div className="print-area mx-auto w-[794px] shadow-xl">
            {template === 'classic' && <ClassicTemplate data={data} />}
            {template === 'modern' && <ModernTemplate data={data} />}
            {template === 'minimal' && <MinimalTemplate data={data} />}
          </div>
        </div>
      </div>
    </>
  );
}
