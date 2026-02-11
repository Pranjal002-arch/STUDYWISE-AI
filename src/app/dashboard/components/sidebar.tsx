'use client';

import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  BrainCircuit,
  LogOut,
  MessageSquare,
  Sparkles,
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import semesterSubjects from '@/lib/subjects';

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSemester = searchParams.get('semester') || '1';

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
          <SidebarGroupLabel className="flex items-center gap-2">
            <Sparkles />
            AI Tools
          </SidebarGroupLabel>
          <SidebarMenu>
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
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <BookOpen />
            Academics
          </SidebarGroupLabel>
          <Accordion
            type="single"
            collapsible
            defaultValue={`semester-${currentSemester}`}
            className="w-full px-2"
          >
            {Object.keys(semesterSubjects).map((sem) => (
              <AccordionItem
                key={sem}
                value={`semester-${sem}`}
                className="border-none"
              >
                <AccordionTrigger
                  className="py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:no-underline [&[data-state=open]]:text-sidebar-foreground rounded-md hover:bg-sidebar-accent"
                  onClick={() => handleSemesterChange(sem)}
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Semester {sem}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-0 pl-7">
                  <div className="mt-1 flex flex-col gap-1">
                    {semesterSubjects[sem].map((subject) => (
                      <button
                        key={subject}
                        className="rounded-md px-2 py-1.5 text-left text-xs text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
