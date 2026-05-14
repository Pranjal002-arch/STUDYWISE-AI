import DashboardSidebar from './components/sidebar';
import FloatingChatbot from './components/floating-chatbot';
import { Suspense } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#060b14]">

      {/* ── Sidebar ── */}
      <aside className="relative hidden md:flex w-64 shrink-0 flex-col h-full overflow-hidden">
        <Suspense fallback={null}>
          <DashboardSidebar />
        </Suspense>
      </aside>

      {/* ── Thin gradient divider ── */}
      <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-slate-700/60 to-transparent shrink-0" />

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto relative">
        <Suspense fallback={null}>
          {children}
        </Suspense>
        <Suspense fallback={null}>
          <FloatingChatbot />
        </Suspense>
      </main>

    </div>
  );
}
