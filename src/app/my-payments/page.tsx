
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
import { Bell, Edit, PlusCircle, Trash } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import PaymentDialog from '@/components/client/payment-dialog';
import ClientReminderDialog from '@/components/client/set-reminder-dialog';
import { allAccounts } from '@/lib/agency-data';
import { useToast } from '@/hooks/use-toast';
import type { Payment } from '@/lib/types';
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

const initialPayments: Payment[] = [
  {
    id: 'pay_1',
    clientName: 'Innovate Corp',
    totalAmount: 5000,
    amountPaid: 2500,
  },
  {
    id: 'pay_2',
    clientName: 'Quantum Solutions',
    totalAmount: 10000,
    amountPaid: 10000,
  },
  {
    id: 'pay_3',
    clientName: 'Nexus Tech',
    totalAmount: 750,
    amountPaid: 250,
  },
  {
    id: 'pay_4',
    clientName: 'Starlight Inc.',
    totalAmount: 20000,
    amountPaid: 15000,
  },
];

export default function MyPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [isPaymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [isReminderDialogOpen, setReminderDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const { toast } = useToast();

  const getPaymentStatus = (total: number, paid: number) => {
    const remaining = total - paid;
    if (remaining <= 0) return { label: 'Complete', variant: 'default' as const };
    if (remaining < 1000) return { label: 'Mini Remain', variant: 'secondary' as const };
    return { label: 'Pending', variant: 'destructive' as const };
  };

  const handleOpenPaymentDialog = (payment: Payment | null) => {
    setSelectedPayment(payment);
    setPaymentDialogOpen(true);
  };

  const handleOpenReminderDialog = (payment: Payment) => {
    setSelectedPayment(payment);
    setReminderDialogOpen(true);
  };

  const handleSavePayment = (paymentData: Payment) => {
    if (paymentData.id) {
      // Update existing payment
      setPayments(
        payments.map((p) => (p.id === paymentData.id ? paymentData : p))
      );
      toast({ title: 'Payment Updated', description: `Details for ${paymentData.clientName} have been saved.` });
    } else {
      // Add new payment
      const newPayment = { ...paymentData, id: `pay_${Date.now()}` };
      setPayments([...payments, newPayment]);
       toast({ title: 'Payment Added', description: `New payment for ${paymentData.clientName} has been created.` });
    }
    setPaymentDialogOpen(false);
    setSelectedPayment(null);
  };
  
  const handleDeletePayment = (paymentId: string) => {
    setPayments(payments.filter(p => p.id !== paymentId));
    toast({ variant: 'destructive', title: 'Payment Deleted', description: 'The payment record has been removed.'});
  }

  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="font-headline text-2xl font-semibold">
              My Payments
            </h1>
            <Button size="sm" className="ml-auto gap-1" onClick={() => handleOpenPaymentDialog(null)}>
              <PlusCircle className="h-4 w-4" />
              Add Payment
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Payment Status</CardTitle>
              <CardDescription>
                Track and manage all client payments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client Account</TableHead>
                      <TableHead className="text-right">Total Amount</TableHead>
                      <TableHead className="text-right hidden sm:table-cell">Amount Paid</TableHead>
                      <TableHead className="text-right">
                        Remaining
                      </TableHead>
                      <TableHead className="text-center hidden md:table-cell">Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => {
                      const remaining = payment.totalAmount - payment.amountPaid;
                      const status = getPaymentStatus(
                        payment.totalAmount,
                        payment.amountPaid
                      );
                      return (
                        <TableRow key={payment.id}>
                          <TableCell className="font-medium whitespace-nowrap">
                            {payment.clientName}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            ${payment.totalAmount.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right text-green-600 hidden sm:table-cell whitespace-nowrap">
                            ${payment.amountPaid.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-bold whitespace-nowrap">
                            ${remaining.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-center hidden md:table-cell">
                            <Badge variant={status.variant}>{status.label}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1 sm:gap-2">
                              <Button variant="ghost" size="icon" onClick={() => handleOpenReminderDialog(payment)} disabled={remaining <= 0}>
                                  <Bell className="h-4 w-4" />
                                  <span className="sr-only">Set Reminder</span>
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => handleOpenPaymentDialog(payment)}>
                                  <Edit className="h-4 w-4" />
                                  <span className="sr-only">Edit Payment</span>
                              </Button>
                              <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                          <Trash className="h-4 w-4" />
                                          <span className="sr-only">Delete Payment</span>
                                      </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                  <AlertDialogHeader>
                                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                      This will permanently delete the payment record for {payment.clientName}. This action cannot be undone.
                                      </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeletePayment(payment.id)}>
                                      Yes, delete
                                      </AlertDialogAction>
                                  </AlertDialogFooter>
                                  </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
      
      <PaymentDialog
        isOpen={isPaymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        payment={selectedPayment}
        clients={allAccounts.map(c => c.name)}
        onSave={handleSavePayment}
      />

      {selectedPayment && (
         <ClientReminderDialog
            isOpen={isReminderDialogOpen}
            onOpenChange={setReminderDialogOpen}
            client={{ name: selectedPayment.clientName }}
            onSetReminder={(details) => {
                toast({
                title: 'Reminder Set!',
                description: `A reminder for "${details.title}" was set for ${selectedPayment.clientName}.`,
                });
            }}
        />
      )}
    </>
  );
}
