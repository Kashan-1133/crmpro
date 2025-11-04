
'use client';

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
import {
  DollarSign,
  Clock,
  CheckCircle,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { recentSales } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const salesStats = [
  {
    title: 'Total Earnings',
    value: '$52,431.89',
    icon: <DollarSign />,
  },
  {
    title: 'Pending Payments',
    value: '$1,250.00',
    icon: <Clock />,
  },
  {
    title: 'Completed Projects',
    value: '235',
    icon: <CheckCircle />,
  },
];

const completedSales = recentSales.filter(sale => sale.status === 'Closed');

export default function SalesPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">Sales Performance</h1>

          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {salesStats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <div className="text-muted-foreground">
                    {stat.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-headline">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Completed Projects</CardTitle>
              <CardDescription>
                A list of your successfully closed sales.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead className="hidden sm:table-cell">Date</TableHead>
                    <TableHead className="hidden md:table-cell">Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedSales.map((sale) => {
                    const avatar = PlaceHolderImages.find((p) => p.id === sale.avatarId);
                    return (
                      <TableRow key={sale.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              {avatar && (
                                <AvatarImage
                                  src={avatar.imageUrl}
                                  alt={avatar.description}
                                  data-ai-hint={avatar.imageHint}
                                />
                              )}
                              <AvatarFallback>{sale.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="font-medium">{sale.name}</div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">{sale.date}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Badge
                            variant='default'
                            className="capitalize"
                          >
                            {sale.status.toLowerCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{sale.amount}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
