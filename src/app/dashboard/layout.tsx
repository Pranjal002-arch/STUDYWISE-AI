import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import DashboardSidebar from './components/sidebar';
import FloatingChatbot from './components/floating-chatbot';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <DashboardSidebar />
      </Sidebar>
      <SidebarInset>
        {children}
        <FloatingChatbot />
      </SidebarInset>
    </SidebarProvider>
  );
}
