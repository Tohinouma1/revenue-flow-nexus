import React from 'react';
import { useInventory } from '@/context/InventoryContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatXOF } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sale } from '@/types';

export const SalesHistory: React.FC = () => {
  const { sales } = useInventory();
  const sortedSales = [...sales].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getPaymentMethodBadge = (method: string) => {
    switch (method) {
      case 'CASH': return <Badge variant="secondary">Espèces</Badge>;
      case 'CARD': return <Badge variant="secondary">Carte</Badge>;
      case 'TRANSFER': return <Badge variant="secondary">Virement</Badge>;
      default: return <Badge variant="outline">{method}</Badge>;
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID Vente</TableHead>
            <TableHead>Date & Heure</TableHead>
            <TableHead>Articles</TableHead>
            <TableHead>Paiement</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedSales.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                Aucune vente enregistrée
              </TableCell>
            </TableRow>
          ) : (
            sortedSales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="font-mono text-xs uppercase">{sale.id}</TableCell>
                <TableCell>
                  {format(new Date(sale.timestamp), 'PPp', { locale: fr })}
                </TableCell>
                <TableCell>
                  {sale.items.reduce((sum, item) => sum + item.quantity, 0)} articles
                </TableCell>
                <TableCell>{getPaymentMethodBadge(sale.paymentMethod)}</TableCell>
                <TableCell className="text-right font-bold">{formatXOF(sale.totalAmount)}</TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Détails de la vente #{sale.id}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="border rounded-md">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Produit</TableHead>
                                <TableHead className="text-center">Qté</TableHead>
                                <TableHead className="text-right">Prix</TableHead>
                                <TableHead className="text-right">Sous-total</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {sale.items.map((item, idx) => (
                                <TableRow key={idx}>
                                  <TableCell>{item.productName}</TableCell>
                                  <TableCell className="text-center">{item.quantity}</TableCell>
                                  <TableCell className="text-right">{formatXOF(item.price)}</TableCell>
                                  <TableCell className="text-right">{formatXOF(item.price * item.quantity)}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                        <div className="flex justify-between font-bold text-lg px-2">
                          <span>Total</span>
                          <span>{formatXOF(sale.totalAmount)}</span>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
