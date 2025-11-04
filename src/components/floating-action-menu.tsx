'use client';

import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import {
  MessageSquare,
  User,
  Percent,
  Bell,
  GripVertical,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

const menuItems = [
  { href: '/contacts', icon: MessageSquare, label: 'Chat' },
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/affiliate', icon: Percent, label: 'Affiliate' },
  { href: '/notifications', icon: Bell, label: 'Reminders' },
];

export default function FloatingActionMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const nodeRef = useRef(null);

  const handleDragStart = () => setIsDragging(true);
  const handleDragStop = () => {
    // Timeout to distinguish between a drag and a click
    setTimeout(() => setIsDragging(false), 50);
  };

  const toggleMenu = () => {
    if (!isDragging) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <Draggable
      nodeRef={nodeRef}
      onStart={handleDragStart}
      onStop={handleDragStop}
      handle=".drag-handle"
      bounds="parent"
    >
      <div ref={nodeRef} className="fixed bottom-8 right-8 z-50 flex flex-col items-center gap-3">
        <TooltipProvider>
          {menuItems.map((item, index) => (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    'transition-all duration-300 ease-in-out',
                    isOpen
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-4 pointer-events-none'
                  )}
                  style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}
                >
                  <Button
                    size="icon"
                    className="rounded-full w-12 h-12 bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-md"
                  >
                    <item.icon className="h-6 w-6" />
                  </Button>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>

        <div
          className={cn(
            'flex h-16 w-16 cursor-grab items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all active:cursor-grabbing',
            isOpen && 'h-14 w-20'
          )}
          onClick={toggleMenu}
        >
          {isOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <GripVertical className="drag-handle h-8 w-8" />
          )}
        </div>
      </div>
    </Draggable>
  );
}
