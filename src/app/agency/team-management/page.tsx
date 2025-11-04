
'use client';

import { useState } from 'react';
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
import { Button } from '@/components/ui/button';
import {
  Bell,
  ChevronDown,
  Edit,
  MessageSquare,
  PlusCircle,
  Search,
  Users,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Team } from '@/lib/types';
import ChatDialog from '@/components/agency/chat-dialog';
import SetReminderDialog from '@/components/agency/set-reminder-dialog';
import EditTeamDialog from '@/components/agency/edit-team-dialog';
import { allAccounts, categories, initialTeams } from '@/lib/agency-data';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TeamManagementPage() {
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [isChatOpen, setChatOpen] = useState(false);
  const [isReminderOpen, setReminderOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [activeTeam, setActiveTeam] = useState<Team | null>(null);

  const handleAccountToggle = (accountId: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    );
  };

  const handleOpenDialog = (
    dialog: 'chat' | 'reminder' | 'edit',
    team: Team
  ) => {
    setActiveTeam(team);
    if (dialog === 'chat') setChatOpen(true);
    if (dialog === 'reminder') setReminderOpen(true);
    if (dialog === 'edit') setEditOpen(true);
  };

  const handleUpdateTeam = (updatedTeam: Team) => {
    setTeams(teams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
    setEditOpen(false);
  }

  const handleDeleteTeam = (teamId: string) => {
    setTeams(teams.filter(t => t.id !== teamId));
    setEditOpen(false);
  }

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">
            Team Management & Collaboration
          </h1>
          <p className="text-muted-foreground">
            Tools to manage your agency's influencer teams.
          </p>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Create Team Form */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">
                    Create a New Team
                  </CardTitle>
                  <CardDescription>
                    Group influencers together into a team.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="team-name">Team Name</Label>
                    <Input id="team-name" placeholder="e.g., 'Beauty Gurus'" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Select Accounts (min. 2)</Label>
                    <ScrollArea className="h-60 rounded-md border">
                      <div className="p-4 space-y-4">
                        {allAccounts.map((account) => {
                          const avatar = PlaceHolderImages.find(
                            (p) => p.id === account.avatarId
                          );
                          return (
                            <div
                              key={account.id}
                              className="flex items-center space-x-3"
                            >
                              <Checkbox
                                id={`account-${account.id}`}
                                onCheckedChange={() =>
                                  handleAccountToggle(account.id)
                                }
                              />
                              <Avatar className="h-8 w-8">
                                {avatar && (
                                  <AvatarImage
                                    src={avatar.imageUrl}
                                    alt={avatar.description}
                                    data-ai-hint={avatar.imageHint}
                                  />
                                )}
                                <AvatarFallback>
                                  {account.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <Label
                                htmlFor={`account-${account.id}`}
                                className="flex-1 cursor-pointer"
                              >
                                {account.name}
                              </Label>
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </div>
                  <Button
                    className="w-full"
                    disabled={selectedAccounts.length < 2}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Team
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Current Teams List */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">
                    Current Teams
                  </CardTitle>
                  <CardDescription>
                    Search, filter, and manage your existing teams.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search teams by name..."
                        className="pl-8"
                      />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="gap-1 w-full sm:w-auto">
                          Category <ChevronDown className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {categories.map((cat) => (
                          <DropdownMenuCheckboxItem key={cat}>
                            {cat}
                          </DropdownMenuCheckboxItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-4">
                    {teams.map((team) => (
                      <div
                        key={team.id}
                        className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
                            <Users className="h-5 w-5 text-secondary-foreground" />
                          </div>
                          <div>
                            <p className="font-semibold">{team.teamName}</p>
                            <p className="text-sm text-muted-foreground">
                              {team.category}
                            </p>
                            <div className="mt-2 flex -space-x-2 overflow-hidden">
                              {team.accounts.map((acc) => {
                                const avatar = PlaceHolderImages.find(
                                  (p) => p.id === acc.avatarId
                                );
                                return (
                                  avatar && (
                                    <Avatar
                                      key={acc.id}
                                      className="inline-block h-6 w-6 border-2 border-background"
                                    >
                                      <AvatarImage
                                        src={avatar.imageUrl}
                                        alt={avatar.description}
                                      />
                                      <AvatarFallback>
                                        {acc.name.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                  )
                                );
                              })}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-shrink-0 items-center gap-2 self-end sm:self-center">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleOpenDialog('chat', team)}
                          >
                            <MessageSquare className="h-5 w-5" />
                            <span className="sr-only">Chat</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleOpenDialog('reminder', team)}
                          >
                            <Bell className="h-5 w-5" />
                            <span className="sr-only">Reminders</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleOpenDialog('edit', team)}
                          >
                            <Edit className="h-5 w-5" />
                            <span className="sr-only">Edit</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </SidebarInset>

      {activeTeam && (
        <>
          <ChatDialog
            isOpen={isChatOpen}
            onOpenChange={setChatOpen}
            team={activeTeam}
          />
          <SetReminderDialog
            isOpen={isReminderOpen}
            onOpenChange={setReminderOpen}
            team={activeTeam}
          />
          <EditTeamDialog
            isOpen={isEditOpen}
            onOpenChange={setEditOpen}
            team={activeTeam}
            allAccounts={allAccounts}
            onUpdateTeam={handleUpdateTeam}
            onDeleteTeam={handleDeleteTeam}
          />
        </>
      )}
    </>
  );
}
