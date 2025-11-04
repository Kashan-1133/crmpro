'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Paperclip, Send } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Team } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

interface ChatDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  team: Team;
}

const mockMessages = [
    { userId: 'acc1', text: 'Hey everyone, campaign brief is updated!' },
    { userId: 'acc3', text: 'Got it, thanks Olivia! I will check it out.' },
    { userId: 'acc1', text: 'Let me know if you have any questions.' },
    { userId: 'acc2', text: 'Looks good to me.' },
];

export default function ChatDialog({
  isOpen,
  onOpenChange,
  team,
}: ChatDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-lg lg:max-w-2xl grid-rows-[auto,1fr,auto] p-0 max-h-[90svh]">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="font-headline">{team.teamName} Group Chat</DialogTitle>
          <DialogDescription>
            {team.accounts.map((acc) => acc.name).join(', ')}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-full border-y">
            <div className="p-6 space-y-4">
            {mockMessages.map((msg, index) => {
                const member = team.accounts.find((acc) => acc.id === msg.userId) || { name: 'Unknown', avatarId: ''};
                const avatar = PlaceHolderImages.find(p => p.id === member.avatarId);
                const isCurrentUser = msg.userId === 'acc1'; // Mocking current user

                return (
                <div key={index} className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : ''}`}>
                    {!isCurrentUser && (
                        <Avatar className="h-8 w-8">
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={member.name} />}
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div className={`max-w-xs rounded-lg p-3 ${isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        {!isCurrentUser && <p className="text-xs font-semibold mb-1">{member.name}</p>}
                        <p className="text-sm">{msg.text}</p>
                    </div>
                     {isCurrentUser && (
                        <Avatar className="h-8 w-8">
                             {avatar && <AvatarImage src={avatar.imageUrl} alt={member.name} />}
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
                );
            })}
            </div>
        </ScrollArea>
        <DialogFooter className="p-6 pt-2">
            <div className="flex items-center w-full space-x-2">
                <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                    <span className="sr-only">Attach file</span>
                </Button>
                <Input placeholder="Type a message..." className="flex-1" />
                <Button>
                    <Send className="mr-2 h-4 w-4" /> Send
                </Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
