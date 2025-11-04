'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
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
import { useToast } from '@/hooks/use-toast';
import type { Payment } from '@/lib/types';

interface PaymentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  payment: Payment | null;
  clients: string[];
  onSave: (payment: Payment) => void;
}

export default function PaymentDialog({
  isOpen,
  onOpenChange,
  payment,
  clients,
  onSave,
}: PaymentDialogProps) {
  const [clientName, setClientName] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [newPayment, setNewPayment] = useState('');
  const { toast } = useToast();

  const remainingBalance = useMemo(() => {
    const total = parseFloat(totalAmount) || 0;
    const paid = parseFloat(amountPaid) || 0;
    const newPay = parseFloat(newPayment) || 0;
    return total - paid - newPay;
  }, [totalAmount, amountPaid, newPayment]);

  useEffect(() => {
    if (isOpen && payment) {
      setClientName(payment.clientName);
      setTotalAmount(payment.totalAmount.toString());
      setAmountPaid(payment.amountPaid.toString());
      setNewPayment('');
    } else if (isOpen && !payment) {
      // Reset for new payment
      setClientName('');
      setTotalAmount('');
      setAmountPaid('');
      setNewPayment('');
    }
  }, [isOpen, payment]);

  const handleSave = () => {
    const total = parseFloat(totalAmount);
    let paid = parseFloat(amountPaid) || 0;
    const newPay = parseFloat(newPayment) || 0;

    if (!clientName) {
      toast({ variant: 'destructive', title: 'Missing Client', description: 'Please select a client.' });
      return;
    }
    if (isNaN(total) || total <= 0) {
      toast({ variant: 'destructive', title: 'Invalid Total Amount', description: 'Please enter a valid total amount.' });
      return;
    }
    
    if (payment) { // Editing existing payment
        if (newPay < 0) {
            toast({ variant: 'destructive', title: 'Invalid New Payment', description: 'New payment amount cannot be negative.' });
            return;
        }
        paid += newPay;
    } else { // Adding new payment
        if (isNaN(paid) || paid < 0) {
            toast({ variant: 'destructive', title: 'Invalid Amount Paid', description: 'Please enter a valid amount paid.' });
            return;
        }
    }

    if (paid > total) {
        toast({ variant: 'destructive', title: 'Invalid Amount Paid', description: 'Total amount paid cannot be greater than the total amount.' });
        return;
    }

    const paymentData: Payment = {
        id: payment?.id || '',
        clientName,
        totalAmount: total,
        amountPaid: paid,
    };
    onSave(paymentData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{payment ? 'Edit Payment' : 'Add New Payment'}</DialogTitle>
          <DialogDescription>
            {payment ? `Update payment details for ${payment.clientName}.` : 'Enter the details for the new payment record.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="client-name">Client Name</Label>
            <Select onValueChange={setClientName} value={clientName} disabled={!!payment}>
              <SelectTrigger id="client-name">
                <SelectValue placeholder="Select a client" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="total-amount">Total Amount ($)</Label>
              <Input
                id="total-amount"
                type="number"
                placeholder="e.g., 5000"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount-paid">Amount Paid ($)</Label>
              <Input
                id="amount-paid"
                type="number"
                placeholder="e.g., 2500"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                disabled={!!payment}
              />
            </div>
          </div>
           {payment && (
            <div className="space-y-2">
              <Label htmlFor="new-payment">Add Payment ($)</Label>
              <Input
                id="new-payment"
                type="number"
                placeholder="e.g., 1000"
                value={newPayment}
                onChange={(e) => setNewPayment(e.target.value)}
              />
            </div>
          )}
           <div className="space-y-2">
              <Label>Remaining Balance ($)</Label>
              <Input
                readOnly
                disabled
                value={remainingBalance.toLocaleString()}
                className="font-bold bg-muted"
              />
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="submit" onClick={handleSave}>Save Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
