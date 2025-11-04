
'use client';

import {
  DollarSign,
  TrendingUp,
  Users,
  Filter,
} from 'lucide-react';

import AiTaskTool from '@/components/ai-task-tool';
import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';
import { statsCards } from '@/lib/data';
import RevenueChart from '@/components/revenue-chart';
import RecentSales from '@/components/recent-sales';
import { ThemeProvider } from '@/components/theme-provider';

export default function DashboardPage() {
  const statsIcons = {
    revenue: <DollarSign />,
    leads: <Filter />,
    sales: <TrendingUp />,
    contacts: <Users />,
  };

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statsCards.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <div className="text-muted-foreground">
                    {statsIcons[stat.icon as keyof typeof statsIcons]}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-headline">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="font-headline">Revenue Overview</CardTitle>
                <CardDescription>
                  Showing revenue data for the last 6 months.
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] w-full p-2">
                <RevenueChart />
              </CardContent>
            </Card>
            <AiTaskTool />
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Sales</CardTitle>
              <CardDescription>
                A list of your most recent sales.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentSales />
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </ThemeProvider>
  );
}
