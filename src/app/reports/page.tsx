import Header from '@/components/header';
import RevenueChart from '@/components/revenue-chart';
import SidebarNav from '@/components/sidebar-nav';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';

export default function ReportsPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">Reports</h1>
          <div className="grid grid-cols-1 gap-4 md:gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Revenue Overview
                </CardTitle>
                <CardDescription>
                  Showing revenue data for the last 6 months.
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] w-full p-2">
                <RevenueChart />
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
