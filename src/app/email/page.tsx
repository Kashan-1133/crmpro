import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Button } from '@/components/ui/button';
import { SidebarInset } from '@/components/ui/sidebar';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Paperclip, Send } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function EmailPage() {
  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="font-headline text-2xl font-semibold">
            Compose Email
          </h1>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">New Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email-to">To</Label>
                <Input type="email" id="email-to" placeholder="recipient@example.com" />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email-subject">Subject</Label>
                <Input type="text" id="email-subject" placeholder="Email subject" />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="email-message">Message</Label>
                <Textarea placeholder="Type your message here." id="email-message" className="min-h-[200px]" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                    <span className="sr-only">Attach file</span>
                </Button>
                <Button>
                    <Send className="mr-2 h-5 w-5" />
                    Send Email
                </Button>
            </CardFooter>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
