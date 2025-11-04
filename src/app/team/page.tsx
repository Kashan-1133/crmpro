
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
import { Button } from '@/components/ui/button';
import { MessageSquare, Video } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamCategories = [
  {
    category: 'Sales Team',
    accounts: [
      {
        name: 'Project Alpha',
        members: ['Olivia Martin', 'Jackson Lee'],
        avatarId: 'team-avatar-1',
      },
      {
        name: 'Enterprise Clients',
        members: ['Isabella Nguyen', 'William Kim', 'Sofia Davis'],
        avatarId: 'team-avatar-2',
      },
    ],
  },
  {
    category: 'Support Team',
    accounts: [
      {
        name: 'Tier 1 Support',
        members: ['Ava Brown', 'Noah Garcia'],
        avatarId: 'team-avatar-3',
      },
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">Team Hub</h1>
          <div className="grid grid-cols-1 gap-8">
            {teamCategories.map((category) => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle className="font-headline">{category.category}</CardTitle>
                  <CardDescription>
                    Chat groups for the {category.category.toLowerCase()}.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.accounts.map((account) => {
                    const avatar = PlaceHolderImages.find(p => p.id === account.avatarId)
                    return (
                    <div
                      key={account.name}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          {avatar && <AvatarImage src={avatar.imageUrl} data-ai-hint={avatar.imageHint} />}
                          <AvatarFallback>
                            {account.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{account.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {account.members.join(', ')}
                          </p>
                        </div>
                      </div>
                      <div className="flex w-full sm:w-auto items-center gap-2 self-end">
                        <Button variant="outline" size="icon" className="flex-1 sm:flex-initial">
                          <MessageSquare className="h-5 w-5" />
                          <span className="sr-only">Open Chat</span>
                        </Button>
                        <Button variant="outline" size="icon" className="flex-1 sm:flex-initial">
                          <Video className="h-5 w-5" />
                          <span className="sr-only">Start Video Call</span>
                        </Button>
                      </div>
                    </div>
                  )})}
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
