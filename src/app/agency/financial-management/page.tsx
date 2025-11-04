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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Copy, FileDown, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

const campaigns = [
  {
    id: 'CMP001',
    name: 'Summer Style TikTok',
    client: 'Urban Threads',
    revenue: 25000,
    cost: 18000,
    profit: 7000,
    status: 'Paid',
  },
  {
    id: 'CMP002',
    name: 'Gamer Fuel Launch',
    client: 'Nexus Gaming',
    revenue: 50000,
    cost: 35000,
    profit: 15000,
    status: 'Invoiced',
  },
  {
    id: 'CMP003',
    name: 'Gourmet Feast Instagram',
    client: 'TasteMakers',
    revenue: 15000,
    cost: 10000,
    profit: 5000,
    status: 'Pending',
  },
  {
    id: 'CMP004',
    name: 'Eco-Friendly Packaging',
    client: 'Urban Threads',
    revenue: 30000,
    cost: 22000,
    profit: 8000,
    status: 'Invoiced',
  },
];

const expenses = [
    { id: 'EXP01', team: 'Brother Sunny\'s Team', campaign: 'Gamer Fuel Launch', amount: 5000, date: '2024-07-15' },
    { id: 'EXP02', team: 'Creative Crew', campaign: 'Summer Style TikTok', amount: 3500, date: '2024-07-10' },
    { id: 'EXP03', team: 'Strategy Squad', campaign: 'Gourmet Feast Instagram', amount: 2000, date: '2024-07-05' },
];

const clientAccounts = [
    { name: 'Urban Threads', totalRevenue: 55000, paid: 25000, balance: 30000},
    { name: 'Nexus Gaming', totalRevenue: 50000, paid: 25000, balance: 25000},
    { name: 'TasteMakers', totalRevenue: 15000, paid: 0, balance: 15000},
]

const affiliateEarnings = [
    { program: 'Amazon Associates', month: 'July', earnings: 1250 },
    { program: 'ShareASale', month: 'July', earnings: 850 },
    { program: 'CJ Affiliate', month: 'July', earnings: 1500 },
]

const quotationTemplate = `📱 SIMPLE TIKTOK PROMOTION QUOTATION

🎯 Package: Basic Promotion Video
💰 Total Cost: PKR 15,000 - 25,000

📊 BREAKDOWN:
• Influencer Fee: PKR 10,000 - 18,000
• Content Creation: PKR 3,000 - 5,000
• Platform Fee (15%): PKR 2,000 - 3,000

⏱️ Deliverables:
✅ 1 TikTok Video (60-90 seconds)
✅ 2 Revisions Included
✅ Brand Mentions & Hashtags
✅ 7 Days Post Visibility

📅 Timeline: 3-5 Days Delivery
💳 Payment: 50% Advance, 50% on Delivery

📝 Terms:
• Additional revisions: PKR 1,000 each
• Urgent delivery (24h): +PKR 3,000
• Usage rights (30 days): Included`;


export default function FinancialManagementPage() {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(quotationTemplate);
    toast({
        title: "Copied to clipboard!",
        description: "The quotation template has been copied.",
    });
  }

  const totalAffiliateEarnings = affiliateEarnings.reduce((acc, p) => acc + p.earnings, 0);

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">
            Financial Management
          </h1>
          <p className="text-muted-foreground">
            Tools for managing your agency's finances.
          </p>

          <Tabs defaultValue="profitability">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="profitability">Profitability</TabsTrigger>
              <TabsTrigger value="clients">Clients</TabsTrigger>
              <TabsTrigger value="expenses">Expenses</TabsTrigger>
              <TabsTrigger value="invoicing">Invoicing</TabsTrigger>
            </TabsList>

            {/* Profitability Tab */}
            <TabsContent value="profitability" className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="font-headline">
                    Campaign Profit Margin
                  </CardTitle>
                  <CardDescription>
                    Track revenue, costs, and profit for each campaign.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Campaign</TableHead>
                          <TableHead className="hidden sm:table-cell">Client</TableHead>
                          <TableHead className="text-right">Revenue</TableHead>
                          <TableHead className="text-right hidden md:table-cell">Cost</TableHead>
                          <TableHead className="text-right">Profit</TableHead>
                          <TableHead className="text-center hidden lg:table-cell">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {campaigns.map((campaign) => (
                          <TableRow key={campaign.id}>
                            <TableCell className="font-medium whitespace-nowrap">
                              {campaign.name}
                            </TableCell>
                            <TableCell className="hidden sm:table-cell whitespace-nowrap">{campaign.client}</TableCell>
                            <TableCell className="text-right whitespace-nowrap">
                              PKR {campaign.revenue.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right text-red-500 hidden md:table-cell whitespace-nowrap">
                              - PKR {campaign.cost.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right font-bold text-green-600 whitespace-nowrap">
                              PKR {campaign.profit.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-center hidden lg:table-cell">
                              <Badge
                                variant={
                                  campaign.status === 'Paid'
                                    ? 'default'
                                    : campaign.status === 'Invoiced'
                                    ? 'secondary'
                                    : 'outline'
                                }
                              >
                                {campaign.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Affiliate Earnings
                  </CardTitle>
                  <CardDescription>
                    Total for July: PKR {totalAffiliateEarnings.toLocaleString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {affiliateEarnings.map(program => (
                        <li key={program.program} className="flex items-center justify-between">
                            <span className="text-sm font-medium">{program.program}</span>
                            <span className="text-sm font-semibold">PKR {program.earnings.toLocaleString()}</span>
                        </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

             {/* Client Accounts Tab */}
            <TabsContent value="clients">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Client Accounts</CardTitle>
                  <CardDescription>
                    Overview of client payments and outstanding balances.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Client</TableHead>
                          <TableHead className="text-right">Total Revenue</TableHead>
                          <TableHead className="text-right hidden sm:table-cell">Paid</TableHead>
                          <TableHead className="text-right">Balance</TableHead>
                          <TableHead className="w-[150px] hidden md:table-cell">Progress</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {clientAccounts.map((client) => (
                          <TableRow key={client.name}>
                            <TableCell className="font-medium whitespace-nowrap">{client.name}</TableCell>
                            <TableCell className="text-right whitespace-nowrap">PKR {client.totalRevenue.toLocaleString()}</TableCell>
                            <TableCell className="text-right text-green-600 hidden sm:table-cell whitespace-nowrap">PKR {client.paid.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-bold whitespace-nowrap">PKR {client.balance.toLocaleString()}</TableCell>
                            <TableCell className="hidden md:table-cell">
                              <Progress value={(client.paid / client.totalRevenue) * 100} className="h-2" />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Expense Tracking Tab */}
            <TabsContent value="expenses">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Expense Tracking
                  </CardTitle>
                  <CardDescription>
                    Log and monitor expenses by team and campaign.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                 <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Team</TableHead>
                          <TableHead>Campaign</TableHead>
                          <TableHead className="hidden sm:table-cell">Date</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {expenses.map((expense) => (
                          <TableRow key={expense.id}>
                            <TableCell className="font-medium whitespace-nowrap">
                              {expense.team}
                            </TableCell>
                            <TableCell className="whitespace-nowrap">{expense.campaign}</TableCell>
                            <TableCell className="hidden sm:table-cell whitespace-nowrap">{expense.date}</TableCell>
                            <TableCell className="text-right whitespace-nowrap">
                              PKR {expense.amount.toLocaleString()}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Invoices & Quotes Tab */}
            <TabsContent value="invoicing" className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Dealing Message Generator
                  </CardTitle>
                  <CardDescription>
                    Generate a standardized quotation for clients.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    readOnly
                    value={quotationTemplate}
                    className="h-96 resize-none bg-muted font-mono text-xs"
                  />
                </CardContent>
                <CardContent>
                  <Button className="w-full" onClick={handleCopy}>
                    <Copy className="mr-2 h-4 w-4" /> Copy Template
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">
                    Generate Invoice
                  </CardTitle>
                  <CardDescription>
                    Create and download a new invoice for a client.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="client-name">Client Name</Label>
                     <Select>
                      <SelectTrigger id="client-name">
                        <SelectValue placeholder="Select a client" />
                      </SelectTrigger>
                      <SelectContent>
                        {clientAccounts.map((c) => (
                          <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="campaign-name">Campaign</Label>
                     <Select>
                      <SelectTrigger id="campaign-name">
                        <SelectValue placeholder="Select a campaign" />
                      </SelectTrigger>
                      <SelectContent>
                        {campaigns.map((c) => (
                          <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                      <Label htmlFor="total-amount">Total Amount (PKR)</Label>
                      <Input id="total-amount" type="number" placeholder="50000" />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="paid-amount">Amount Paid (PKR)</Label>
                      <Input id="paid-amount" type="number" placeholder="25000" />
                    </div>
                  </div>
                   <div className="space-y-2">
                      <Label htmlFor="due-date">Due Date</Label>
                      <Input id="due-date" type="date" />
                    </div>
                  <Button className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Generate & Download Invoice
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </>
  );
}
