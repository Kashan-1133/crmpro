'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface NegotiateDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  client: { name: string };
  onSendOffer: (amount: number) => void;
}

export default function NegotiateDialog({
  isOpen,
  onOpenChange,
  client,
  onSendOffer,
}: NegotiateDialogProps) {
  const [amount, setAmount] = useState('');
  const { toast } = useToast();

  const handleSend = () => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Please enter a valid positive number for the offer.',
      });
      return;
    }
    onSendOffer(numericAmount);
    setAmount('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Negotiate with {client.name}</DialogTitle>
          <DialogDescription>
            Enter your offer amount below. The client will be able to accept or reject it.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="negotiate-amount" className="text-right">
              Amount ($)
            </Label>
            <Input
              id="negotiate-amount"
              type="number"
              placeholder="e.g., 5000"
              className="col-span-3"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSend}>Send Offer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
