export type Account = {
  id: string;
  name: string;
  avatarId: string;
};

export type Team = {
  id: string;
  teamName: string;
  category: string;
  accounts: Account[];
};

export type Payment = {
  id: string;
  clientName: string;
  totalAmount: number;
  amountPaid: number;
}
