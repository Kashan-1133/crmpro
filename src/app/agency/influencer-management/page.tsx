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
  Heart,
  Search,
  Slash,
  Star,
  Trash,
  UserPlus,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { allAccounts as initialAccounts } from '@/lib/agency-data';
import { cn } from '@/lib/utils';

type Influencer = {
  id: string;
  name: string;
  avatarId: string;
  isFavorite: boolean;
  isBlacklisted: boolean;
};

const initialInfluencers: Influencer[] = initialAccounts.map(
  (account, index) => ({
    ...account,
    isFavorite: index < 2, // Make first two favorite for demo
    isBlacklisted: index === 7, // Make one blacklisted for demo
  })
);

export default function InfluencerManagementPage() {
  const [influencers, setInfluencers] = useState<Influencer[]>(
    initialInfluencers
  );
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFavorite = (id: string) => {
    setInfluencers(
      influencers.map((inf) =>
        inf.id === id ? { ...inf, isFavorite: !inf.isFavorite } : inf
      )
    );
  };

  const toggleBlacklist = (id: string) => {
    setInfluencers(
      influencers.map((inf) =>
        inf.id === id ? { ...inf, isBlacklisted: !inf.isBlacklisted } : inf
      )
    );
  };

  const filteredInfluencers = influencers
    .filter((inf) => {
      if (filter === 'favorites') return inf.isFavorite && !inf.isBlacklisted;
      if (filter === 'blacklisted') return inf.isBlacklisted;
      return !inf.isBlacklisted; // "all" and default shows non-blacklisted
    })
    .filter((inf) =>
      inf.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="font-headline text-2xl font-semibold">
              Influencer Relationship Management
            </h1>
            <Button size="sm" className="ml-auto gap-1">
              <UserPlus className="h-4 w-4" />
              Add Influencer
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Talent Pool</CardTitle>
              <CardDescription>
                Manage your relationships with influencers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name..."
                      className="pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Tabs
                    defaultValue="all"
                    onValueChange={setFilter}
                    className="w-auto"
                  >
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="favorites" className="gap-1">
                        <Star className="h-4 w-4" /> Favorites
                      </TabsTrigger>
                      <TabsTrigger value="blacklisted" className="gap-1">
                        <Slash className="h-4 w-4" /> Blacklist
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredInfluencers.map((influencer) => {
                    const avatar = PlaceHolderImages.find(
                      (p) => p.id === influencer.avatarId
                    );
                    return (
                      <Card key={influencer.id} className="flex flex-col">
                        <CardHeader className="flex flex-row items-center gap-4">
                          <Avatar className="h-12 w-12">
                            {avatar && <AvatarImage src={avatar.imageUrl} />}
                            <AvatarFallback>
                              {influencer.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-lg font-semibold">
                              {influencer.name}
                            </CardTitle>
                            <CardDescription>
                              Fashion & Lifestyle
                            </CardDescription>
                          </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          {/* Placeholder for more content */}
                          <div className="text-sm text-muted-foreground">
                            Performance history and other details can go here.
                          </div>
                        </CardContent>
                        <div className="flex border-t p-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 gap-2"
                            onClick={() => toggleFavorite(influencer.id)}
                          >
                            <Star
                              className={cn(
                                'h-4 w-4',
                                influencer.isFavorite &&
                                  'fill-yellow-400 text-yellow-500'
                              )}
                            />
                            {influencer.isFavorite
                              ? 'Favorited'
                              : 'Favorite'}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 gap-2"
                            onClick={() => toggleBlacklist(influencer.id)}
                          >
                            <Slash
                              className={cn(
                                'h-4 w-4',
                                influencer.isBlacklisted &&
                                  'text-destructive'
                              )}
                            />
                            {influencer.isBlacklisted
                              ? 'Un-blacklist'
                              : 'Blacklist'}
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
                  {filteredInfluencers.length === 0 && (
                    <div className="col-span-full flex h-48 flex-col items-center justify-center rounded-lg border-2 border-dashed">
                      <p className="text-muted-foreground">
                        No influencers found.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
