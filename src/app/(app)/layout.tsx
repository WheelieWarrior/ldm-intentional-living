'use client';

import { useAuth } from '@/components/providers/firebase-auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import Link from 'next/link';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

import { UserMenu } from '@/components/user-menu';
import { Logo } from '@/components/logo';
import { Skeleton } from '@/components/ui/skeleton';
import {
  LayoutDashboard,
  BookOpenCheck,
  Target,
  CheckSquare,
  Goal,
  Shapes,
  SunMoon,
  Activity,
  Wallet,
  FileText,
  Settings,
} from 'lucide-react';

export default function AppLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/sign-in');
    }
  }, [user, loading, router]);

  if (loading || !user) {
     return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-24 w-24 rounded-lg" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      label: 'Reviews',
      icon: BookOpenCheck,
      subItems: [
        { href: '/reviews/daily', label: 'Daily' },
        { href: '/reviews/weekly', label: 'Weekly' },
        { href: '/reviews/monthly', label: 'Monthly' },
        { href: '/reviews/six-monthly', label: 'Six-Monthly' },
      ],
    },
    { href: '/objectives', label: 'Objectives', icon: Target },
    { href: '/tasks', label: 'Tasks', icon: CheckSquare },
    { href: '/goals', label: 'Goals', icon: Goal },
    { href: '/life-areas', label: 'Life Areas', icon: Shapes },
    { href: '/modes', label: 'Modes', icon: SunMoon },
    { href: '/activities', label: 'Activities', icon: Activity },
    {
      label: 'Resources',
      icon: Wallet,
      subItems: [
        { href: '/resources/overview', label: 'Overview' },
        { href: '/resources/time', label: 'Time' },
        { href: '/resources/money', label: 'Money' },
        { href: '/resources/energy', label: 'Energy' },
        { href: '/resources/budgets', label: 'Budgets' },
      ],
    },
    { href: '/reports', label: 'Reports', icon: FileText },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="font-headline text-xl font-bold text-primary">Intentional</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
           <Accordion type="multiple" className="w-full">
            <SidebarMenu>
              {navItems.map((item) =>
                item.subItems ? (
                  <AccordionItem value={item.label} key={item.label} className="border-none">
                    <AccordionTrigger className="w-full justify-start gap-2 rounded-md p-2 text-left text-sm font-normal hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:no-underline focus-visible:ring-2 [&_svg]:h-4 [&_svg]:w-4">
                      <div className="flex flex-1 items-center gap-2">
                        <item.icon />
                        <span>{item.label}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-8 pt-1 pb-0">
                      <SidebarMenu>
                      {item.subItems.map((sub) => (
                          <SidebarMenuItem key={sub.label}>
                            <Link href={sub.href} passHref legacyBehavior>
                              <SidebarMenuButton asChild size="sm" className="w-full justify-start">
                                <a>{sub.label}</a>
                              </SidebarMenuButton>
                            </Link>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <SidebarMenuItem key={item.label}>
                    <Link href={item.href!} passHref legacyBehavior>
                      <SidebarMenuButton asChild>
                        <a>
                          <item.icon />
                          <span>{item.label}</span>
                        </a>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                )
              )}
            </SidebarMenu>
          </Accordion>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/settings" passHref legacyBehavior>
                <SidebarMenuButton asChild>
                  <a>
                    <Settings />
                    <span>Settings</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
             <SidebarTrigger className="md:hidden" />
             <div className="hidden md:block">
                {/* Active Mode would go here */}
             </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Notifications bell would go here */}
            <UserMenu user={user} />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
