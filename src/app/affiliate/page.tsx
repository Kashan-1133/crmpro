
'use client';

import { useState } from 'react';
import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Copy,
  CreditCard,
  DollarSign,
  MousePointer,
  Save,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const performanceData = {
  today: { clicks: 120, subscribers: 15, sales: 5, commission: 250 },
  yesterday: { clicks: 110, subscribers: 12, sales: 4, commission: 200 },
  week: { clicks: 840, subscribers: 90, sales: 30, commission: 1500 },
  month: { clicks: 3360, subscribers: 350, sales: 120, commission: 6000 },
  year: { clicks: 40320, subscribers: 4200, sales: 1440, commission: 72000 },
};

type PerformancePeriod = keyof typeof performanceData;

export default function AffiliatePage() {
  const { toast } = useToast();
  const affiliateLink = 'https://insightflow.ai/partner?ref=user123';
  const [period, setPeriod] = useState<PerformancePeriod>('week');

  const handleCopy = () => {
    navigator.clipboard.writeText(affiliateLink);
    toast({
      title: 'Copied to clipboard!',
      description: 'Your affiliate link has been copied.',
    });
  };

  const currentPerformance = performanceData[period];

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-6 p-4 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">
            Affiliate Dashboard
          </h1>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Your Performance
                  </CardTitle>
                  <CardDescription>
                    Track your referral activity and earnings.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs
                    value={period}
                    onValueChange={(value) =>
                      setPeriod(value as PerformancePeriod)
                    }
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
                      <TabsTrigger value="today">Today</TabsTrigger>
                      <TabsTrigger value="yesterday">Yesterday</TabsTrigger>
                      <TabsTrigger value="week">Week</TabsTrigger>
                      <TabsTrigger value="month">Month</TabsTrigger>
                      <TabsTrigger value="year">Year</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Clicks
                        </CardTitle>
                        <MousePointer className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {currentPerformance.clicks}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Subscribers
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {currentPerformance.subscribers}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Total Sales
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {currentPerformance.sales}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          Commission
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          ${currentPerformance.commission.toLocaleString()}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Payment Method
                  </CardTitle>
                  <CardDescription>
                    Add or update your card information for payouts.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-name">Name on Card</Label>
                    <Input id="card-name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input
                      id="card-number"
                      placeholder="**** **** **** 1234"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry-date">Expiry</Label>
                      <Input id="expiry-date" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" placeholder="123" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>
                    <Save className="mr-2 h-4 w-4" /> Save Payment Method
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Commission Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-lg bg-muted">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Unpaid Amount
                      </p>
                      <p className="text-2xl font-bold font-headline">
                        $2,150.75
                      </p>
                    </div>
                    <DollarSign className="h-8 w-8 text-destructive" />
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-lg bg-muted">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Paid Amount
                      </p>
                      <p className="text-2xl font-bold font-headline">
                        $12,500.00
                      </p>
                    </div>
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Your Affiliate Link
                  </CardTitle>
                  <CardDescription>
                    Share this link to earn commissions.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    This is your personalized referral link. You will get a
                    commission when a customer gets a subscription using it.
                  </p>
                  <div className="flex items-center space-x-2">
                    <Input readOnly value={affiliateLink} />
                    <Button size="icon" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
