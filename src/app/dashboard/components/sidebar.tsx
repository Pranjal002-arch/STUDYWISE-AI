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
  BarChart2,
  BrainCircuit,
  LogOut,
  MessageSquare,
  Sparkles,
  BookOpen,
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

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-4">
          <BrainCircuit className="h-10 w-10 text-primary" />
          <div className="text-2xl font-bold tracking-tighter text-sidebar-foreground">
            StudyWise
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/dashboard'}
              tooltip="Dashboard"
            >
              <Link
                href={`/dashboard?${searchParams.toString()}`}
                className="w-full"
              >
                <BarChart2 />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <Sparkles />
            AI Analytics
          </SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/dashboard/chatbot'}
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
                isActive={pathname === '/dashboard/interview'}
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
              <AccordionItem key={sem} value={`semester-${sem}`} className="border-none">
                <AccordionTrigger
                  className="py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:no-underline [&[data-state=open]]:text-sidebar-foreground"
                  onClick={() => handleSemesterChange(sem)}
                >
                  Semester {sem}
                </AccordionTrigger>
                <AccordionContent className="pb-0 pl-4">
                  <div className="flex flex-col gap-1">
                    {semesterSubjects[sem].map((subject) => (
                      <button
                        key={subject}
                        className="rounded-md px-2 py-1 text-left text-xs text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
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
            <SidebarMenuButton tooltip="Profile">
              <Avatar className="h-7 w-7">
                <AvatarImage src="https://github.com/shadcn.png" alt="@student" />
                <AvatarFallback>S</AvatarFallback>
              </Avatar>
              <span>Student User</span>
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
