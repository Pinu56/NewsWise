'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, Bookmark, Settings, User } from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Skeleton } from './ui/skeleton';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);
  
  const navItems = [
    { href: '/', label: 'News Feed', icon: Home },
    { href: '/saved', label: 'Saved Articles', icon: Bookmark },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  const renderSidebarContent = () => {
    if (!isClient) {
        return (
          <div className='p-2 flex flex-col gap-2'>
            {Array.from({length: 3}).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        )
    }
    return (
        <SidebarMenu>
            {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
                <Link href={item.href}>
                <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                >
                    <item.icon />
                    <span>{item.label}</span>
                </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            ))}
        </SidebarMenu>
    )
  }

  return (
    <SidebarProvider defaultOpen={!isMobile}>
      <Sidebar className="border-sidebar-border">
        <SidebarHeader>
          <div className="flex items-center justify-between">
            <Logo />
            {isClient && <SidebarTrigger />}
          </div>
        </SidebarHeader>
        <SidebarContent>
          {renderSidebarContent()}
        </SidebarContent>
        <SidebarFooter>
          <div
            className={cn(
              'flex items-center gap-3 p-2 rounded-md transition-colors',
              'group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center'
            )}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://picsum.photos/100" alt="User Avatar" />
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
              <span className="font-medium text-sm truncate">Guest User</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
