// results-store.ts
// localStorage = fast local cache; MongoDB = source of truth via /api/progress

export type SubjectScore = {
  subject: string;
  quizScores: number[];
  interviewScores: number[];
  completedModules: string[];
  lastUpdated: number;
};

const LOCAL_KEY = 'studywise_scores';
const USER_KEY  = 'studywise_userId';

/* ── helpers ── */
function getLocalScores(): Record<string, SubjectScore> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}'); } catch { return {}; }
}

function setLocalScores(data: Record<string, SubjectScore>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
}

function getCachedUserId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(USER_KEY);
}

/** Fetch userId from /api/auth/me and cache it */
async function getUserId(): Promise<string | null> {
  const cached = getCachedUserId();
  if (cached) return cached;
  try {
    const res = await fetch('/api/auth/me');
    if (!res.ok) return null;
    const data = await res.json();
    if (data.userId) localStorage.setItem(USER_KEY, data.userId);
    return data.userId ?? null;
  } catch { return null; }
}

/** Convert local Record to array for API */
function toSubjectsArray(scores: Record<string, SubjectScore>) {
  return Object.values(scores).map(s => ({
    subject:          s.subject,
    quizScores:       s.quizScores,
    interviewScores:  s.interviewScores,
    completedModules: s.completedModules,
    lastUpdated:      new Date(s.lastUpdated),
  }));
}

/** Push current local state to MongoDB */
async function syncToDB() {
  const userId = await getUserId();
  if (!userId) return;
  const subjects = toSubjectsArray(getLocalScores());
  await fetch('/api/progress', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ userId, subjects }),
  });
}

/** Pull from MongoDB and merge into localStorage (DB wins) */
export async function loadFromDB(): Promise<void> {
  const userId = await getUserId();
  if (!userId) return;
  try {
    const res = await fetch(`/api/progress?userId=${userId}`);
    if (!res.ok) return;
    const { subjects } = await res.json();
    if (!Array.isArray(subjects)) return;

    const merged: Record<string, SubjectScore> = getLocalScores();
    for (const s of subjects) {
      merged[s.subject] = {
        subject:          s.subject,
        quizScores:       s.quizScores       ?? [],
        interviewScores:  s.interviewScores  ?? [],
        completedModules: s.completedModules ?? [],
        lastUpdated:      s.lastUpdated ? new Date(s.lastUpdated).getTime() : Date.now(),
      };
    }
    setLocalScores(merged);
  } catch { /* silent */ }
}

/* ── public read API (sync, uses local cache) ── */

export function getAllScores(): Record<string, SubjectScore> {
  return getLocalScores();
}

export function getSubjectScore(subject: string): SubjectScore {
  return getLocalScores()[subject] ?? {
    subject, quizScores: [], interviewScores: [], completedModules: [], lastUpdated: 0,
  };
}

export function isModuleComplete(subject: string, moduleName: string): boolean {
  return getSubjectScore(subject).completedModules.includes(moduleName);
}

export function getCompletedSubjectsCount(subjectModuleMap: Record<string, string[]>): number {
  const all = getLocalScores();
  return Object.entries(subjectModuleMap).filter(([subject, modules]) => {
    const completed = all[subject]?.completedModules ?? [];
    return modules.every(m => completed.includes(m));
  }).length;
}

export function getInterviewReadiness(): number {
  const all = getLocalScores();
  const allScores = Object.values(all).flatMap(s => s.interviewScores);
  if (!allScores.length) return 0;
  const avg = allScores.reduce((a, b) => a + b, 0) / allScores.length;
  return Math.min(Math.round((avg / 10) * 100), 100);
}

export function getAverageScore(subject: string): number | null {
  const entry = getSubjectScore(subject);
  const quizAvg = entry.quizScores.length
    ? entry.quizScores.reduce((a, b) => a + b, 0) / entry.quizScores.length : null;
  const interviewAvg = entry.interviewScores.length
    ? (entry.interviewScores.reduce((a, b) => a + b, 0) / entry.interviewScores.length) * 10 : null;
  const values = [quizAvg, interviewAvg].filter((v): v is number => v !== null);
  if (!values.length) return null;
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

/* ── public write API (updates local + syncs to DB) ── */

export function saveQuizScore(subject: string, score: number) {
  const all = getLocalScores();
  const entry = all[subject] ?? { subject, quizScores: [], interviewScores: [], completedModules: [], lastUpdated: 0 };
  entry.quizScores  = [...entry.quizScores, score];
  entry.lastUpdated = Date.now();
  all[subject] = entry;
  setLocalScores(all);
  syncToDB();
}

export function saveInterviewScore(subject: string, scoreOutOf10: number) {
  const all = getLocalScores();
  const entry = all[subject] ?? { subject, quizScores: [], interviewScores: [], completedModules: [], lastUpdated: 0 };
  entry.interviewScores = [...entry.interviewScores, scoreOutOf10];
  entry.lastUpdated     = Date.now();
  all[subject] = entry;
  setLocalScores(all);
  syncToDB();
}

export function markModuleViewed(subject: string, moduleName: string) {
  const all = getLocalScores();
  const entry = all[subject] ?? { subject, quizScores: [], interviewScores: [], completedModules: [], lastUpdated: 0 };
  if (!entry.completedModules.includes(moduleName)) {
    entry.completedModules = [...entry.completedModules, moduleName];
    entry.lastUpdated      = Date.now();
    all[subject] = entry;
    setLocalScores(all);
    syncToDB();
  }
}

export function unmarkModuleViewed(subject: string, moduleName: string) {
  const all = getLocalScores();
  const entry = all[subject] ?? { subject, quizScores: [], interviewScores: [], completedModules: [], lastUpdated: 0 };
  entry.completedModules = entry.completedModules.filter(m => m !== moduleName);
  entry.lastUpdated      = Date.now();
  all[subject] = entry;
  setLocalScores(all);
  syncToDB();
}
