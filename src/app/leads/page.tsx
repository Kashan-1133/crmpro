import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';
import { PlusCircle } from 'lucide-react';
import RecentSales from '@/components/recent-sales';

export default function LeadsPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="font-headline text-2xl font-semibold">Leads</h1>
            <Button size="sm" className="ml-auto gap-1">
              <PlusCircle className="h-4 w-4" />
              Add Lead
            </Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Current Leads</CardTitle>
              <CardDescription>
                An overview of your current sales leads.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentSales />
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
