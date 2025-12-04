import { Link, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  MapPin,
  Calendar,
  Monitor,
  FileCheck,
  MessageSquare,
  AlertTriangle,
  FileText,
  Shield,
  MessageCircle,
  Users,
  Activity,
} from 'lucide-react';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    title: 'Sites',
    icon: MapPin,
    path: '/sites',
  },
  {
    title: 'Site Visits',
    icon: Calendar,
    path: '/visits',
  },
  {
    title: 'Remote Monitoring',
    icon: Monitor,
    path: '/remote-monitoring',
  },
  {
    title: 'Data Verification',
    icon: FileCheck,
    path: '/data-verification',
  },
  {
    title: 'Queries',
    icon: MessageSquare,
    path: '/queries',
  },
  {
    title: 'Alerts',
    icon: AlertTriangle,
    path: '/alerts',
  },
  {
    title: 'Documents',
    icon: FileText,
    path: '/documents',
  },
  {
    title: 'Protocol Deviations',
    icon: Shield,
    path: '/protocol-deviations',
  },
  {
    title: 'Communications',
    icon: MessageCircle,
    path: '/communications',
  },
  {
    title: 'User Management',
    icon: Users,
    path: '/users',
  },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <Activity className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-sidebar-foreground">CRA.AI</h2>
            <p className="text-xs text-sidebar-foreground/60">Clinical Research Assistant</p>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link to={item.path}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
