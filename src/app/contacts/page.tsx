
'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SidebarInset } from '@/components/ui/sidebar';
import {
  MoreVertical,
  Search,
  Pin,
  Mic,
  Send,
  Paperclip,
  Clock,
  MessageCircleWarning,
  CircleDollarSign,
  ThumbsDown,
  FileText,
  BadgeCent,
  Check,
  Handshake,
  MicOff,
  Filter,
  FileImage,
  Bell,
  ArrowLeft,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import ClientReminderDialog from '@/components/client/set-reminder-dialog';
import NegotiateDialog from '@/components/client/negotiate-dialog';

const clients = [
  {
    id: 1,
    name: 'Innovate Corp',
    avatarId: 'contact-1',
    lastMessage: "Sounds good, let's proceed.",
    timestamp: '2h ago',
    unread: 0,
    isConfirmed: true,
    status: null,
  },
  {
    id: 2,
    name: 'Quantum Solutions',
    avatarId: 'contact-2',
    lastMessage: 'Can you send over the proposal?',
    timestamp: '1d ago',
    unread: 2,
    isConfirmed: false,
    status: 'Late Reply' as ClientStatus,
  },
  {
    id: 3,
    name: 'Nexus Tech',
    avatarId: 'contact-3',
    lastMessage: 'Payment has been sent.',
    timestamp: '3d ago',
    unread: 0,
    isConfirmed: true,
    status: 'Payment Issue' as ClientStatus,
  },
  {
    id: 4,
    name: 'Starlight Inc.',
    avatarId: 'contact-4',
    lastMessage: 'Reviewing the contract now.',
    timestamp: '5d ago',
    unread: 0,
    isConfirmed: false,
    status: 'Agreement Issue' as ClientStatus,
  },
   {
    id: 5,
    name: 'Horizon Digital',
    avatarId: 'contact-5',
    lastMessage: 'The deadline is tight, can we extend?',
    timestamp: '1h ago',
    unread: 1,
    isConfirmed: true,
    status: 'Timeline Pressure' as ClientStatus,
  },
];

type ChatMessage = {
    id: number;
    sender: 'client' | 'me';
    text: string;
    type?: 'negotiation' | 'text';
};

const initialChatMessages: Record<number, ChatMessage[]> = {
  1: [
    { id: 1, sender: 'client', text: "Hi team, the campaign looks great. I have a few notes on the creatives." },
    { id: 2, sender: 'me', text: "Thanks for the feedback! Happy to make those adjustments." },
    { id: 3, sender: 'client', text: "Sounds good, let's proceed." },
  ],
  2: [
    { id: 1, sender: 'me', text: "Following up on our call. Are you ready to move forward?" },
    { id: 2, sender: 'client', text: "Can you send over the proposal?" },
  ],
  3: [
     { id: 1, sender: 'me', text: "Just a reminder that invoice #123 is overdue. Please let us know if there are any issues." },
     { id: 2, sender: 'client', text: "My apologies, I've just been notified. Payment has been sent." },
  ]
};

type ClientStatus = 'Timeline Pressure' | 'Late Reply' | 'Payment Issue' | 'Approval Issue' | 'Agreement Issue' | null;
type NegotiationState = 'idle' | 'pending' | 'accepted' | 'rejected' | 'deal-made';

const allStatuses: NonNullable<ClientStatus>[] = [
    'Timeline Pressure',
    'Late Reply',
    'Payment Issue',
    'Approval Issue',
    'Agreement Issue',
];

export default function ContactsPage() {
  const [clientList, setClientList] = useState(clients);
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [chatMessages, setChatMessages] = useState(initialChatMessages);
  const [filter, setFilter] = useState('confirmed');
  const [statusFilters, setStatusFilters] = useState<ClientStatus[]>([]);
  const [hasMicPermission, setHasMicPermission] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isReminderOpen, setReminderOpen] = useState(false);
  const [isNegotiateOpen, setNegotiateOpen] = useState(false);
  const [negotiationState, setNegotiationState] = useState<NegotiationState>('idle');
  const { toast } = useToast();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedClient = useMemo(
    () => clientList.find((c) => c.id === selectedClientId),
    [clientList, selectedClientId]
  );
  
  useEffect(() => {
    // Reset negotiation state when changing clients
    setNegotiationState('idle');
  }, [selectedClientId]);


  useEffect(() => {
    navigator.permissions.query({ name: 'microphone' as PermissionName }).then((permissionStatus) => {
      setHasMicPermission(permissionStatus.state === 'granted');
      permissionStatus.onchange = () => {
        setHasMicPermission(permissionStatus.state === 'granted');
      };
    });
  }, []);

  const addMessage = (clientId: number, message: Omit<ChatMessage, 'id'>) => {
      setChatMessages(prev => {
          const newMessages = [...(prev[clientId] || [])];
          const newMessage = { ...message, id: newMessages.length + 1 };
          newMessages.push(newMessage);
          return { ...prev, [clientId]: newMessages };
      })
  }

  const handleSendNegotiation = (amount: number) => {
    if (!selectedClient) return;
    addMessage(selectedClient.id, { sender: 'me', text: `Offer: $${amount.toLocaleString()}` });
    addMessage(selectedClient.id, { sender: 'client', text: `We've received your offer of $${amount.toLocaleString()}. Please confirm.`, type: 'negotiation'});
    setNegotiationState('pending');
    setNegotiateOpen(false);
  }

  const handleNegotiationResponse = (accepted: boolean) => {
    if (!selectedClient) return;
    if (accepted) {
        setNegotiationState('accepted');
        addMessage(selectedClient.id, { sender: 'me', text: "Offer Accepted!"});
        toast({title: 'Offer Accepted!', description: 'The "Make Deal" button is now active.'});
    } else {
        setNegotiationState('rejected');
        addMessage(selectedClient.id, { sender: 'me', text: "Offer Rejected."});
        setTimeout(() => setNegotiationState('idle'), 1000); // Reset after a short delay
    }
  }

  const handleMakeDeal = () => {
      if (negotiationState !== 'accepted' || !selectedClient) return;
      addMessage(selectedClient.id, {sender: 'me', text: `Congratulations, we have a deal! Looking forward to working with you.`});
      setNegotiationState('deal-made');
  }


  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasMicPermission(true);
      toast({
        title: 'Microphone Access Granted',
        description: 'You can now record voice messages.',
      });
      stream.getTracks().forEach(track => track.stop());
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setHasMicPermission(false);
      toast({
        variant: 'destructive',
        title: 'Microphone Access Denied',
        description:
          'Please enable microphone permissions in your browser settings.',
      });
    }
  };
  
  const toggleRecording = async () => {
    if (!hasMicPermission) {
      await requestMicPermission();
      return;
    }

    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.start();
        
        mediaRecorderRef.current.ondataavailable = (event) => {
          console.log('Audio chunk recorded:', event.data);
           toast({ title: "Voice message recorded (mock)" });
        };

        mediaRecorderRef.current.onstop = () => {
             stream.getTracks().forEach(track => track.stop());
        };

        setIsRecording(true);
      } catch (error) {
          console.error("Could not start recording:", error)
          toast({ variant: 'destructive', title: "Recording Failed", description: "Could not start recording. Please check permissions."})
      }
    }
  };

  const handleStatusFilterChange = (status: ClientStatus) => {
    if(status === null) return;
    setStatusFilters(prev => 
        prev.includes(status) 
            ? prev.filter(s => s !== status) 
            : [...prev, status]
    );
  };

  const handleFileAttach = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (files.length > 2) {
      toast({
        variant: 'destructive',
        title: 'Too many files',
        description: 'You can only attach up to 2 files at a time.',
      });
      return;
    }

    let totalSize = 0;
    const fileNames: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > 10 * 1024 * 1024) { // 10MB
        toast({
          variant: 'destructive',
          title: `File too large: ${file.name}`,
          description: 'Files must be 10MB or smaller.',
        });
        return;
      }
      totalSize += file.size;
      fileNames.push(file.name);
    }
    
    // Mock attachment
    toast({
      title: 'Files Attached (Mock)',
      description: `${fileNames.join(', ')}`,
    });

    // Reset file input
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };


  const filteredClients = clientList.filter((client) => {
    const tabFilter = 
        filter === 'all' ? true :
        filter === 'confirmed' ? client.isConfirmed :
        filter === 'read' ? client.unread === 0 :
        filter === 'unread' ? client.unread > 0 : true;

    const statusFilter = statusFilters.length > 0 ? statusFilters.includes(client.status) : true;
    
    return tabFilter && statusFilter;
  }).sort((a, b) => (b.isConfirmed ? 1 : -1) - (a.isConfirmed ? 1 : -1) || b.id - a.id);

  const setClientStatus = (clientId: number, status: ClientStatus) => {
    setClientList(clientList.map(c => c.id === clientId ? {...c, status} : c));
  };
  
  const statusIcons: Record<NonNullable<ClientStatus>, React.ReactNode> = {
    'Timeline Pressure': <Clock className="h-4 w-4 text-destructive" />,
    'Late Reply': <MessageCircleWarning className="h-4 w-4 text-yellow-500" />,
    'Payment Issue': <CircleDollarSign className="h-4 w-4 text-red-500" />,
    'Approval Issue': <ThumbsDown className="h-4 w-4 text-amber-600" />,
    'Agreement Issue': <FileText className="h-4 w-4 text-blue-600" />,
  };


  return (
    <>
      <SidebarNav />
      <SidebarInset>
        <div className="flex h-screen flex-col">
          <Header />
          <main className="grid flex-1 overflow-hidden md:grid-cols-[350px_1fr]">
            {/* Client List - hidden on mobile when a chat is selected */}
            <div className={cn(
                "flex-col border-r md:flex",
                selectedClientId ? "hidden" : "flex"
            )}>
              <div className="flex h-full flex-col">
                <div className="p-4 space-y-4 border-b">
                   <h1 className="font-headline text-2xl font-semibold">My Clients Inbox</h1>
                   <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search clients..." className="pl-8" />
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {allStatuses.map(status => (
                                    <DropdownMenuCheckboxItem
                                        key={status}
                                        checked={statusFilters.includes(status)}
                                        onCheckedChange={() => handleStatusFilterChange(status)}
                                    >
                                        {status}
                                    </DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                   </div>
                   <Tabs value={filter} onValueChange={setFilter} className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
                      <TabsTrigger value="read">Read</TabsTrigger>
                      <TabsTrigger value="unread">Unread</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <ScrollArea className="flex-1">
                   {filteredClients.map(client => {
                     const avatar = PlaceHolderImages.find(p => p.id === client.avatarId);
                     return (
                       <div key={client.id} 
                           className={cn(
                             "flex items-start gap-3 p-4 cursor-pointer border-b hover:bg-muted",
                             selectedClientId === client.id && "bg-muted"
                           )}
                           onClick={() => setSelectedClientId(client.id)}>
                         <Avatar className="h-10 w-10">
                            {avatar && <AvatarImage src={avatar.imageUrl} alt={avatar.description} />}
                           <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                         </Avatar>
                         <div className="flex-1 overflow-hidden">
                           <div className="flex items-baseline justify-between">
                             <p className="font-semibold truncate">{client.name}</p>
                             <p className="text-xs text-muted-foreground">{client.timestamp}</p>
                           </div>
                           <p className="text-sm text-muted-foreground truncate">{client.lastMessage}</p>
                         </div>
                         <div className="flex flex-col items-end justify-between h-full space-y-1">
                            {client.isConfirmed && <Pin className="h-4 w-4 text-primary" />}
                            {client.unread > 0 && <Badge className="w-5 h-5 flex items-center justify-center p-0">{client.unread}</Badge>}
                         </div>
                       </div>
                     )
                   })}
                </ScrollArea>
              </div>
            </div>
            
            {/* Chat View - shown on mobile when a chat is selected */}
            <div className={cn("flex-col bg-background/80 md:flex", selectedClientId ? "flex" : "hidden")}>
              {selectedClient ? (
                 <>
                {/* Chat Header */}
                <div className="flex items-center gap-4 border-b p-4">
                   <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedClientId(null)}>
                       <ArrowLeft />
                   </Button>
                   <Avatar className="h-10 w-10">
                    {PlaceHolderImages.find(p => p.id === selectedClient.avatarId) && 
                      <AvatarImage src={PlaceHolderImages.find(p => p.id === selectedClient.avatarId)?.imageUrl} />
                    }
                    <AvatarFallback>{selectedClient.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{selectedClient.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      {selectedClient.status ?
                        <>{statusIcons[selectedClient.status]} {selectedClient.status}</>
                        : 'Online'
                      }
                    </p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">Mark As...</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Assign Status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, 'Timeline Pressure')}><Clock className="mr-2" /> Timeline Pressure</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, 'Late Reply')}><MessageCircleWarning className="mr-2" /> Late Reply</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, 'Payment Issue')}><CircleDollarSign className="mr-2" /> Payment Issue</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, 'Approval Issue')}><ThumbsDown className="mr-2" /> Approval Issue</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, 'Agreement Issue')}><FileText className="mr-2" /> Agreement Issue</DropdownMenuItem>
                         <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setClientStatus(selectedClient.id, null)}>Clear Status</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button variant="ghost" size="icon">
                      <MoreVertical />
                    </Button>
                  </div>
                </div>

                {/* Messages Area */}
                <ScrollArea className="flex-1 p-6">
                  <div className="space-y-6">
                     {(chatMessages[selectedClient.id] || []).map((msg, index) => (
                      <div key={index} className={`flex items-end gap-2 ${msg.sender === 'me' ? 'justify-end' : ''}`}>
                         {msg.sender === 'client' && (
                          <Avatar className="h-8 w-8">
                             {PlaceHolderImages.find(p => p.id === selectedClient.avatarId) && 
                              <AvatarImage src={PlaceHolderImages.find(p => p.id === selectedClient.avatarId)?.imageUrl} />
                            }
                            <AvatarFallback>{selectedClient.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                        <div className={`max-w-md rounded-lg p-3 ${msg.sender === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <p className="text-sm">{msg.text}</p>
                           {msg.type === 'negotiation' && negotiationState === 'pending' && (
                                <div className="mt-2 flex gap-2">
                                    <Button size="sm" variant="secondary" onClick={() => handleNegotiationResponse(true)}>Accept</Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleNegotiationResponse(false)}>Reject</Button>
                                </div>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                
                {/* Chat Actions & Input */}
                <div className="border-t p-4 space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    <Button variant="outline" size="sm" onClick={() => setNegotiateOpen(true)} disabled={negotiationState === 'accepted' || negotiationState === 'deal-made'}><BadgeCent className="mr-2"/> Negotiate</Button>
                    <Button 
                        variant={negotiationState === 'accepted' ? 'default' : 'outline'}
                        size="sm"
                        onClick={handleMakeDeal}
                        disabled={negotiationState !== 'accepted'}
                        className={negotiationState === 'accepted' ? 'bg-green-600 hover:bg-green-700' : ''}
                    >
                        <Handshake className="mr-2"/> Make Deal
                    </Button>
                    <Button variant="secondary" size="sm" disabled={negotiationState === 'accepted' || negotiationState === 'deal-made'}><Check className="mr-2"/> Confirm</Button>
                  </div>
                  <Separator />
                   <div className="flex items-center gap-2">
                    <input type="file" ref={fileInputRef} hidden multiple onChange={handleFileAttach} accept="*/*" />
                    <Button variant="ghost" size="icon">
                      <FileImage />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
                      <Paperclip />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setReminderOpen(true)}>
                      <Bell />
                    </Button>
                    <Input placeholder="Type a message..." className="flex-1" />
                    <Button variant={isRecording ? 'destructive' : 'secondary'} size="icon" onClick={toggleRecording}>
                      {isRecording ? <MicOff /> : <Mic />}
                    </Button>
                    <Button>
                      <Send className="mr-2" /> Send
                    </Button>
                  </div>
                </div>

                </>
              ) : (
                <div className="hidden h-full items-center justify-center md:flex">
                  <p className="text-muted-foreground">Select a client to start a conversation.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </SidebarInset>

      {selectedClient && (
        <>
            <ClientReminderDialog
            isOpen={isReminderOpen}
            onOpenChange={setReminderOpen}
            client={selectedClient}
            onSetReminder={(details) => {
                toast({
                title: 'Reminder Set!',
                description: `A reminder for "${details.title}" was set for ${selectedClient.name}.`,
                });
                console.log('Reminder details:', details);
            }}
            />
            <NegotiateDialog
                isOpen={isNegotiateOpen}
                onOpenChange={setNegotiateOpen}
                client={selectedClient}
                onSendOffer={handleSendNegotiation}
            />
        </>
      )}
    </>
  );
}
