
'use client';

import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Briefcase,
  ChevronDown,
  CreditCard,
  Crown,
  Filter,
  Handshake,
  LayoutDashboard,
  Lock,
  Mail,
  Percent,
  Shapes,
  Users,
  UsersRound,
  Zap,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from './ui/sidebar';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/my-clients', label: 'My Clients', icon: Handshake },
  { href: '/contacts', label: 'Contacts', icon: Users },
  { href: '/team', label: 'Team', icon: UsersRound },
  { href: '/leads', label: 'Leads', icon: Filter },
  { href: '/sales', label: 'Sales', icon: Zap },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/email', label: 'Email', icon: Mail },
  { href: '/my-payments', label: 'My Payments', icon: CreditCard },
  { href: '/affiliate', label: 'Affiliate', icon: Percent },
];

const agencyNavItems = [
  {
    href: '/agency/team-management',
    label: 'Team Management',
  },
  {
    href: '/agency/campaign-management',
    label: 'Campaign Management',
  },
  {
    href: '/agency/influencer-management',
    label: 'Influencer Management',
  },
  {
    href: '/agency/financial-management',
    label: 'Financial Management',
  },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const { user } = useAuth();
  const isAgencyRoute = pathname.startsWith('/agency');
  const [isAgencyOpen, setIsAgencyOpen] = useState(isAgencyRoute);

  const isAgencyUser = user?.role === 'agency';

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Link href="/dashboard" className="flex w-full items-center gap-2.5 p-2 text-primary-foreground">
          <Shapes className="h-7 w-7 text-primary" />
          <span className="text-lg font-semibold font-headline text-sidebar-foreground">
            InsightFlow
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{
                  children: item.label,
                }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <Collapsible open={isAgencyUser && isAgencyOpen} onOpenChange={setIsAgencyOpen} disabled={!isAgencyUser}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="group/menu-button w-full"
                  isActive={isAgencyRoute}
                  disabled={!isAgencyUser}
                  tooltip={{
                    children: 'Agency',
                  }}
                >
                  <Briefcase />
                  <span>Agency</span>
                  {!isAgencyUser && <span className="ml-auto flex items-center gap-1"><Crown className="h-4 w-4 text-yellow-400" /><Lock className="h-4 w-4" /></span>}
                  {isAgencyUser && <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]/menu-button:rotate-180" />}
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ul className="flex w-full min-w-0 flex-col gap-1 py-1 pl-8 pr-2 group-data-[collapsible=icon]:hidden">
                  {agencyNavItems.map((item) => (
                    <li key={item.label}>
                        <Link
                          href={item.href}
                          className={cn(
                            'flex h-7 w-full items-center rounded-md px-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                            pathname === item.href &&
                              'bg-sidebar-accent text-sidebar-accent-foreground'
                          )}
                        >
                          {item.label}
                        </Link>
                    </li>
                  ))}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
