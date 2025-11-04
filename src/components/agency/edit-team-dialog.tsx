'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Team, Account } from '@/lib/types';
import { Trash } from 'lucide-react';

interface EditTeamDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  team: Team;
  allAccounts: Account[];
  onUpdateTeam: (team: Team) => void;
  onDeleteTeam: (teamId: string) => void;
}

export default function EditTeamDialog({
  isOpen,
  onOpenChange,
  team,
  allAccounts,
  onUpdateTeam,
  onDeleteTeam
}: EditTeamDialogProps) {
  const [teamName, setTeamName] = useState(team.teamName);
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>(
    team.accounts.map((acc) => acc.id)
  );

  useEffect(() => {
    if (isOpen) {
      setTeamName(team.teamName);
      setSelectedAccountIds(team.accounts.map((acc) => acc.id));
    }
  }, [isOpen, team]);

  const handleAccountToggle = (accountId: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    );
  };

  const handleSaveChanges = () => {
    const updatedTeam = {
      ...team,
      teamName,
      accounts: allAccounts.filter(acc => selectedAccountIds.includes(acc.id)),
    };
    onUpdateTeam(updatedTeam);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Edit Team</DialogTitle>
          <DialogDescription>
            Update your team details here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-team-name">Team Name</Label>
            <Input
              id="edit-team-name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Manage Team Members</Label>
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
                        id={`edit-account-${account.id}`}
                        checked={selectedAccountIds.includes(account.id)}
                        onCheckedChange={() => handleAccountToggle(account.id)}
                      />
                      <Avatar className="h-8 w-8">
                        {avatar && <AvatarImage src={avatar.imageUrl} />}
                        <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <Label
                        htmlFor={`edit-account-${account.id}`}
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
        </div>
        <DialogFooter className='justify-between'>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="mr-auto">
                <Trash className="mr-2 h-4 w-4" /> Delete Team
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the team "{teamName}".
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDeleteTeam(team.id)}>
                  Yes, delete team
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <div className="flex gap-2">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              onClick={handleSaveChanges}
              disabled={selectedAccountIds.length < 1 || !teamName}
            >
              Save Changes
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
