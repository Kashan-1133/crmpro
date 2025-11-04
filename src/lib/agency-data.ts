import type { Account, Team } from './types';

export const categories = [
  'Fashion & Beauty',
  'Gaming',
  'Tech Reviews',
  'Food & Cooking',
  'Travel & Vlogging',
  'Health & Fitness',
  'DIY & Crafts',
  'Comedy',
];

export const allAccounts: Account[] = [
  { id: 'acc1', name: 'Olivia Martin', avatarId: 'contact-1' },
  { id: 'acc2', name: 'Jackson Lee', avatarId: 'contact-2' },
  { id: 'acc3', name: 'Isabella Nguyen', avatarId: 'contact-3' },
  { id: 'acc4', name: 'William Kim', avatarId: 'contact-4' },
  { id: 'acc5', name: 'Sofia Davis', avatarId: 'contact-5' },
  { id: 'acc6', name: 'Liam Garcia', avatarId: 'contact-6' },
  { id: 'acc7', name: 'Ava Rodriguez', avatarId: 'contact-7' },
  { id: 'acc8', name: 'Noah Martinez', avatarId: 'contact-8' },
];

export const initialTeams: Team[] = [
  {
    id: 'team1',
    teamName: 'Beauty Gurus',
    category: 'Fashion & Beauty',
    accounts: [allAccounts[0], allAccounts[2]],
  },
  {
    id: 'team2',
    teamName: 'Gadget Geeks',
    category: 'Tech Reviews',
    accounts: [allAccounts[1], allAccounts[3], allAccounts[4]],
  },
];
