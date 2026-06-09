import React from 'react';
import { Sale } from '@/types';
import { formatXOF } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface InvoiceLayoutProps {
  sale: Sale;
}

export const InvoiceLayout: React.FC<InvoiceLayoutProps> = ({ sale }) => {
  return (
    <div className="p-8 bg-white text-black border shadow-sm max-w-2xl mx-auto my-4 print:border-0 print:shadow-none print:m-0" id={`invoice-${sale.id}`}>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">FACTURE</h1>
          <p className="text-sm text-muted-foreground"># {sale.id.toUpperCase()}</p>
        </div>
        <div className="text-right text-sm">
          <h2 className="font-bold text-lg mb-1">GestStock Pro</h2>
          <p>Dakar, Sénégal</p>
          <p>Contact: +221 77 000 00 00</p>
          <p>Email: contact@geststock.sn</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8 border-y py-4">
        <div>
          <h3 className="font-bold text-xs uppercase text-muted-foreground mb-2">Facturé à</h3>
          <p className="font-medium text-lg">{sale.customerName || 'Client Comptant'}</p>
        </div>
        <div className="text-right">
          <h3 className="font-bold text-xs uppercase text-muted-foreground mb-2">Date d'émission</h3>
          <p className="font-medium">{format(new Date(sale.timestamp), 'PPP', { locale: fr })}</p>
          <p className="text-xs text-muted-foreground">{format(new Date(sale.timestamp), 'p', { locale: fr })}</p>
        </div>
      </div>

      <table className="w-full mb-8">
        <thead>
          <tr className="border-b text-left text-xs uppercase text-muted-foreground">
            <th className="py-2">Désignation</th>
            <th className="py-2 text-center">Qté</th>
            <th className="py-2 text-right">Prix Unitaire</th>
            <th className="py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {sale.items.map((item, idx) => (
            <tr key={idx} className="border-b last:border-0">
              <td className="py-3 font-medium">{item.productName}</td>
              <td className="py-3 text-center">{item.quantity}</td>
              <td className="py-3 text-right">{formatXOF(item.price)}</td>
              <td className="py-3 text-right">{formatXOF(item.price * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end ml-auto w-full md:w-1/2">
        <div className="w-full space-y-2">
          <div className="flex justify-between py-2 border-t font-bold text-lg">
            <span>Total à payer</span>
            <span>{formatXOF(sale.totalAmount)}</span>
          </div>
          <div className="text-right text-xs text-muted-foreground italic">
            Mode de paiement: {sale.paymentMethod === 'CASH' ? 'Espèces' : sale.paymentMethod === 'CARD' ? 'Carte' : 'Virement'}
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t text-center text-xs text-muted-foreground">
        <p>Merci de votre confiance !</p>
        <p className="mt-1">Cette facture est générée électroniquement.</p>
      </div>
    </div>
  );
};
