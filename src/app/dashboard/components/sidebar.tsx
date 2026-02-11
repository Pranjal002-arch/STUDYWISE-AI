'use client';

import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  BrainCircuit,
  LogOut,
  MessageSquare,
  Sparkles,
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  Settings,
  ChevronRight,
  Compass,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSemester = searchParams.get('semester') || '1';
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [aiToolsOpen, setAiToolsOpen] = useState(false);

  const handleSemesterChange = (semester: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('semester', semester);
    router.push(`${pathname}?${params.toString()}`);
  };

  const isActive = (path: string) => {
    if (path === '/dashboard' && pathname !== '/dashboard') return false;
    return pathname.startsWith(path);
  };

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex h-16 items-center gap-3 px-4">
          <BrainCircuit className="h-9 w-9 text-primary" />
          <div className="text-xl font-bold tracking-tighter text-sidebar-foreground">
            StudyWise
          </div>
        </div>
      </SidebarHeader>

      <div className="p-2">
        <div className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-sidebar-accent">
          <Avatar className="h-10 w-10 border-2 border-primary">
            <AvatarImage src="https://github.com/shadcn.png" alt="@student" />
            <AvatarFallback>S</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <div className="truncate font-semibold text-sidebar-foreground">
              Student User
            </div>
            <div className="truncate text-xs text-sidebar-foreground/70">
              student.user@example.com
            </div>
          </div>
        </div>
      </div>
      <SidebarSeparator className="my-0" />

      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard')}
              tooltip="Dashboard"
            >
              <Link
                href={`/dashboard?${searchParams.toString()}`}
                className="w-full"
              >
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarGroup>
          <Collapsible open={aiToolsOpen} onOpenChange={setAiToolsOpen}>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="w-full justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles />
                  <span>AI Tools</span>
                </div>
                <ChevronRight
                  className={cn(
                    'h-4 w-4 transition-transform',
                    aiToolsOpen && 'rotate-90'
                  )}
                />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="pl-7 pt-1">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive('/dashboard/ai-tools')}
                      tooltip="Explore AI Tools"
                    >
                      <Link
                        href={`/dashboard/ai-tools?${searchParams.toString()}`}
                        className="w-full"
                      >
                        <Compass />
                        <span>Explore Tools</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive('/dashboard/chatbot')}
                      tooltip="AI Chatbot"
                    >
                      <Link
                        href={`/dashboard/chatbot?${searchParams.toString()}`}
                        className="w-full"
                      >
                        <MessageSquare />
                        <span>AI Chatbot</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive('/dashboard/interview')}
                      tooltip="Interview Readiness"
                    >
                      <Link
                        href={`/dashboard/interview?${searchParams.toString()}`}
                        className="w-full"
                      >
                        <Sparkles />
                        <span>Interview Readiness</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>

        <SidebarGroup>
          <Collapsible open={academicsOpen} onOpenChange={setAcademicsOpen}>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="w-full justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen />
                  <span>Academics</span>
                </div>
                <ChevronRight
                  className={cn(
                    'h-4 w-4 transition-transform',
                    academicsOpen && 'rotate-90'
                  )}
                />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="pl-7 pt-1">
                <SidebarMenu>
                  {Object.keys(semesterSubjects).map((sem) => (
                    <SidebarMenuItem key={sem}>
                      <SidebarMenuButton
                        onClick={() => handleSemesterChange(sem)}
                        isActive={currentSemester === sem}
                        className="w-full"
                        tooltip={`Semester ${sem}`}
                      >
                        <GraduationCap />
                        <span>Semester {sem}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              tooltip="Settings"
              isActive={isActive('/dashboard/settings')}
            >
              <Link href="/dashboard/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Log Out">
              <Link href="/login">
                <LogOut />
                <span>Log Out</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
