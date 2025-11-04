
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BellRing, Check, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const notifications = [
  {
    id: 1,
    type: 'payment',
    read: false,
    avatarId: 'contact-2',
    title: 'Payment Received',
    description: 'Quantum Solutions just paid invoice #1234.',
    time: '5m ago',
  },
  {
    id: 2,
    type: 'reminder',
    read: false,
    avatarId: 'contact-4',
    title: 'Reminder: Follow up',
    description: 'Follow up with Starlight Inc. about their proposal.',
    time: '1h ago',
  },
  {
    id: 3,
    type: 'message',
    read: true,
    avatarId: 'contact-1',
    title: 'New Message',
    description: 'Innovate Corp sent you a new message in your inbox.',
    time: '3h ago',
  },
  {
    id: 4,
    type: 'deal',
    read: true,
    avatarId: 'contact-5',
    title: 'Deal Closed!',
    description: 'Congratulations! You closed a deal with Horizon Digital.',
    time: '1d ago',
  },
    {
    id: 5,
    type: 'message',
    read: true,
    avatarId: 'contact-3',
    title: 'New Message',
    description: 'Nexus Tech sent you a new message in your inbox.',
    time: '2d ago',
  },
];

const typeIcons: Record<string, React.ReactNode> = {
    payment: <DollarSign className="h-5 w-5 text-green-500" />,
    reminder: <BellRing className="h-5 w-5 text-yellow-500" />,
    message: <Mail className="h-5 w-5 text-blue-500" />,
    deal: <Handshake className="h-5 w-5 text-primary" />,
};


function DollarSign(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
    )
}

function Handshake(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17a2 2 0 0 1-2 2H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M13 17a2 2 0 0 0 2 2h4.5a2.5 2.5 0 0 0 0-5H18"/><path d="M12 12.5a2.5 2.5 0 0 0-5 0v1.5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-1.5Z"/><path d="m3 16 3-3"/><path d="M21 16l-3-3"/></svg>
    )
}


export default function NotificationsPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-6 p-4 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">
            Notifications
          </h1>
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="font-headline">Your Feed</CardTitle>
                <CardDescription>
                  Recent activity from your account.
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="ml-auto gap-1.5 mt-4 sm:mt-0">
                <Check className="h-4 w-4" />
                Mark all as read
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="all">
                <TabsList className="border-b w-full justify-start rounded-none bg-transparent p-0 px-4 sm:px-6">
                    <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent px-3 sm:px-4 pb-3 data-[state=active]:border-primary data-[state=active]:shadow-none">All</TabsTrigger>
                    <TabsTrigger value="unread" className="rounded-none border-b-2 border-transparent px-3 sm:px-4 pb-3 data-[state=active]:border-primary data-[state=active]:shadow-none">Unread</TabsTrigger>
                </TabsList>
                <TabsContent value="all">
                    <div className="divide-y">
                        {notifications.map(n => {
                            const avatar = PlaceHolderImages.find(p => p.id === n.avatarId);
                            return (
                                <div key={n.id} className={cn("flex items-start gap-4 p-4 sm:p-6 hover:bg-muted/50", !n.read && "bg-muted")}>
                                    <div className="relative">
                                        <Avatar className="h-10 w-10">
                                            {avatar && <AvatarImage src={avatar.imageUrl} />}
                                            <AvatarFallback>{n.title.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-background">
                                            {typeIcons[n.type]}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{n.title}</p>
                                        <p className="text-sm text-muted-foreground">{n.description}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground whitespace-nowrap">{n.time}</p>
                                </div>
                            )
                        })}
                    </div>
                </TabsContent>
                <TabsContent value="unread">
                     <div className="divide-y">
                        {notifications.filter(n => !n.read).map(n => {
                            const avatar = PlaceHolderImages.find(p => p.id === n.avatarId);
                            return (
                                <div key={n.id} className="flex items-start gap-4 p-4 sm:p-6 bg-muted hover:bg-muted/80">
                                     <div className="relative">
                                        <Avatar className="h-10 w-10">
                                            {avatar && <AvatarImage src={avatar.imageUrl} />}
                                            <AvatarFallback>{n.title.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-background">
                                            {typeIcons[n.type]}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{n.title}</p>
                                        <p className="text-sm text-muted-foreground">{n.description}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground whitespace-nowrap">{n.time}</p>
                                </div>
                            )
                        })}
                         {notifications.filter(n => !n.read).length === 0 && (
                            <div className="p-6 text-center text-muted-foreground">
                                You're all caught up!
                            </div>
                         )}
                    </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
