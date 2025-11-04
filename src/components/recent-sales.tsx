'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { recentSales } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function RecentSales() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead className="hidden sm:table-cell">Date</TableHead>
          <TableHead className="hidden md:table-cell">Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recentSales.map((sale) => {
          const avatar = PlaceHolderImages.find((p) => p.id === sale.avatarId);
          return (
            <TableRow key={sale.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    {avatar && (
                      <AvatarImage
                        src={avatar.imageUrl}
                        alt={avatar.description}
                        data-ai-hint={avatar.imageHint}
                      />
                    )}
                    <AvatarFallback>{sale.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="font-medium">{sale.name}</div>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">{sale.date}</TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge
                  variant={
                    sale.status === 'Closed'
                      ? 'default'
                      : sale.status === 'Pending'
                      ? 'secondary'
                      : 'outline'
                  }
                  className="capitalize"
                >
                  {sale.status.toLowerCase()}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{sale.amount}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
