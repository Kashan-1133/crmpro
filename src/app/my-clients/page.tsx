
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
import {
  Clock,
  FileText,
  MessageCircleWarning,
  PlusCircle,
  ThumbsDown,
  CircleDollarSign,
} from 'lucide-react';
import RecentSales from '@/components/recent-sales';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const timelinePressureAccounts = [
  {
    name: 'Innovate Corp',
    deadline: 'in 18 hours',
    avatarId: 'contact-1',
  },
  {
    name: 'Quantum Solutions',
    deadline: 'in 22 hours',
    avatarId: 'contact-2',
  },
];

const lateReplyAccounts = [
  {
    name: 'Starlight Inc.',
    lastContact: '3 days ago',
    avatarId: 'contact-4',
  },
];

const paymentIssueAccounts = [
  {
    name: 'Nexus Tech',
    amount: '$5,000',
    dueDate: 'Overdue by 5 days',
    avatarId: 'contact-3',
  },
];

const approvalIssueAccounts = [
  {
    name: 'Horizon Digital',
    project: 'Q3 Campaign Mockups',
    avatarId: 'contact-5',
  },
];

const pendingAgreements = [
    { name: 'Eco-Forward', agreement: 'MSA', avatarId: 'contact-7'}
]

export default function MyClientsPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="font-headline text-2xl font-semibold">My Clients</h1>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" />
                <span>Add Client</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle className="font-headline">Client Accounts</CardTitle>
                <CardDescription>
                  A list of all your client accounts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RecentSales />
              </CardContent>
            </Card>

            <div className='space-y-6'>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline text-lg">
                            <Clock className="h-5 w-5 text-destructive" />
                            Timeline Pressure
                        </CardTitle>
                        <CardDescription>Clients with deadlines approaching in the next 24 hours.</CardDescription>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                        {timelinePressureAccounts.map(account => {
                            const avatar = PlaceHolderImages.find(p => p.id === account.avatarId);
                            return (
                                <div key={account.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                                            <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{account.name}</p>
                                            <p className="text-sm text-destructive">{account.deadline}</p>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="outline" className="w-full sm:w-auto">Request Time</Button>
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline text-lg">
                            <MessageCircleWarning className="h-5 w-5 text-yellow-500" />
                            Late Replies
                        </CardTitle>
                         <CardDescription>Clients who are late to respond.</CardDescription>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                        {lateReplyAccounts.map(account => {
                            const avatar = PlaceHolderImages.find(p => p.id === account.avatarId);
                            return (
                                <div key={account.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                                            <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{account.name}</p>
                                            <p className="text-sm text-muted-foreground">Last contact: {account.lastContact}</p>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="secondary" className="w-full sm:w-auto">Nudge</Button>
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
            </div>
          </div>

           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-lg">
                        <CircleDollarSign className="h-5 w-5 text-destructive" />
                        Payment Issues
                    </CardTitle>
                    <CardDescription>Clients with overdue payments.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    {paymentIssueAccounts.map(account => {
                        const avatar = PlaceHolderImages.find(p => p.id === account.avatarId);
                        return (
                            <div key={account.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                                        <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{account.name}</p>
                                        <p className="text-sm text-muted-foreground">{account.amount} <Badge variant="destructive">{account.dueDate}</Badge></p>
                                    </div>
                                </div>
                                <Button size="sm" variant="outline" className="w-full sm:w-auto">Send Reminder</Button>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-lg">
                        <ThumbsDown className="h-5 w-5 text-amber-600" />
                       Approval Issues
                    </CardTitle>
                    <CardDescription>Clients who have not approved project requests.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    {approvalIssueAccounts.map(account => {
                        const avatar = PlaceHolderImages.find(p => p.id === account.avatarId);
                        return (
                            <div key={account.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                                        <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{account.name}</p>
                                        <p className="text-sm text-muted-foreground">Awaiting approval for: {account.project}</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="secondary" className="w-full sm:w-auto">Follow Up</Button>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-lg">
                        <FileText className="h-5 w-5 text-blue-600" />
                       Contracts & Agreements
                    </CardTitle>
                    <CardDescription>Clients with pending agreements to be signed.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    {pendingAgreements.map(account => {
                        const avatar = PlaceHolderImages.find(p => p.id === account.avatarId);
                        return (
                            <div key={account.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                                        <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{account.name}</p>
                                        <p className="text-sm text-muted-foreground">Pending: {account.agreement}</p>
                                    </div>
                                </div>
                                <Button size="sm" className="w-full sm:w-auto">Send Agreement</Button>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>
           </div>
        </main>
      </SidebarInset>
    </>
  );
}
