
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
  Edit,
  Facebook,
  Instagram,
  Save,
  Users,
  Heart,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';

const completedProjects = [
  { id: 'proj1', name: 'Summer Style TikTok', amount: 25000, time: '2 weeks' },
  { id: 'proj2', name: 'Gamer Fuel Launch', amount: 50000, time: '1 month' },
  { id: 'proj3', name: 'Gourmet Feast Instagram', amount: 15000, time: '3 weeks' },
];

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.528 8.001v5.25c-1.422-.054-2.585-.68-3.483-1.637a4.939 4.939 0 0 1-1.65-3.613c0-2.761 2.239-5 5-5 .75 0 1.453.167 2.086.467" />
      <path d="M12.528 20.25v-5.25c1.422.054 2.585.68 3.483 1.637a4.939 4.939 0 0 0 1.65 3.613c0 2.761-2.239 5-5 5-.75 0-1.453-.167-2.086-.467" />
    </svg>
  );
}

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === 'main-user-avatar');
  const [selectedProjects, setSelectedProjects] = useState<string[]>(['proj1']);
  const [isPublic, setIsPublic] = useState(true);

  const handleProjectSelection = (projectId: string) => {
    setSelectedProjects((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-6 p-4 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">My Profile</h1>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column: Profile Details */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Profile Details</CardTitle>
                  <CardDescription>
                    Update your personal information and social media links.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative">
                      <Avatar className="h-24 w-24">
                        {userAvatar && <AvatarImage src={userAvatar.imageUrl} />}
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute bottom-0 right-0 h-8 w-8 rounded-full"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex-1 space-y-2 w-full">
                      <Label htmlFor="profile-name">Profile Name</Label>
                      <Input id="profile-name" defaultValue="Your Name" />
                      <Label htmlFor="profile-email">Email</Label>
                      <Input id="profile-email" type="email" defaultValue="your.email@example.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="profile-description">Profile Description</Label>
                    <Textarea
                      id="profile-description"
                      placeholder="Tell us a little about yourself"
                      defaultValue="Digital marketing strategist with a passion for building brands and connecting with influencers."
                    />
                  </div>
                  <div className="space-y-4">
                    <Label>Social Media Links</Label>
                    <div className="flex items-center gap-2">
                      <Instagram className="h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Instagram username" defaultValue="your_insta"/>
                    </div>
                     <div className="flex items-center gap-2">
                      <Facebook className="h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Facebook profile URL" defaultValue="your_fb_profile"/>
                    </div>
                     <div className="flex items-center gap-2">
                      <TikTokIcon className="h-5 w-5 text-muted-foreground" />
                      <Input placeholder="TikTok username" defaultValue="@your_tiktok"/>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Completed Projects</CardTitle>
                  <CardDescription>
                    Select which of your completed projects to display on your public profile.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {completedProjects.map(project => (
                         <div key={project.id} className="flex items-start space-x-3 rounded-md border p-4">
                            <Checkbox 
                                id={`project-${project.id}`} 
                                checked={selectedProjects.includes(project.id)}
                                onCheckedChange={() => handleProjectSelection(project.id)}
                                className="mt-1"
                            />
                            <div className="flex-1">
                                <Label htmlFor={`project-${project.id}`} className="font-semibold cursor-pointer">
                                {project.name}
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Deal Closed at: PKR {project.amount.toLocaleString()} | Duration: {project.time}
                                </p>
                            </div>
                      </div>
                    ))}
                </CardContent>
              </Card>

            </div>

            {/* Right Column: Public Profile & Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Public Profile Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label htmlFor="public-profile-switch" className="text-base">
                                Public Profile
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Make your profile visible to others.
                            </p>
                        </div>
                        <Switch id="public-profile-switch" checked={isPublic} onCheckedChange={setIsPublic} />
                    </div>
                    
                    <div className={!isPublic ? 'opacity-50' : ''}>
                        <RadioGroup defaultValue="projects" disabled={!isPublic}>
                            <Label className="mb-2 block">Display Options</Label>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="projects" id="show-projects" />
                                <Label htmlFor="show-projects">Show my selected projects</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="followers" id="show-followers" />
                                <Label htmlFor="show-followers">Show my followers & likes</Label>
                            </div>
                        </RadioGroup>
                    </div>

                    <Button variant={isPublic ? 'default' : 'secondary'} className="w-full">
                       {isPublic ? <Eye className="mr-2" /> : <EyeOff className="mr-2" />}
                        {isPublic ? 'View Public Profile' : 'Profile is Private'}
                    </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Profile Stats</CardTitle>
                  <CardDescription>Your overall engagement metrics.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-md bg-muted">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="font-medium">Total Followers</span>
                    </div>
                    <span className="font-bold font-headline text-lg">1.2M</span>
                  </div>
                   <div className="flex justify-between items-center p-3 rounded-md bg-muted">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-destructive" />
                      <span className="font-medium">Total Likes</span>
                    </div>
                    <span className="font-bold font-headline text-lg">5.8M</span>
                  </div>
                </CardContent>
              </Card>
               <Button size="lg" className="w-full">
                <Save className="mr-2" />
                Save All Changes
              </Button>
            </div>
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
