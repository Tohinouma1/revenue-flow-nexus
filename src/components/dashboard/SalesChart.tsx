import React from 'react';
import { useInventory } from '@/context/InventoryContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { formatXOF } from '@/lib/utils';
import { format, subDays, isSameDay, startOfDay } from 'date-fns';
import { fr } from 'date-fns/locale';

export const SalesChart: React.FC = () => {
  const { sales } = useInventory();

  // Generate last 7 days data
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const daySales = sales.filter(s => isSameDay(new Date(s.timestamp), date));
    const total = daySales.reduce((sum, s) => sum + s.totalAmount, 0);
    
    return {
      date: format(date, 'dd MMM', { locale: fr }),
      revenue: total,
    };
  });

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Revenus des 7 derniers jours</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" />
            <YAxis 
              tickFormatter={(value) => `${value / 1000}k`}
              width={50}
            />
            <Tooltip 
              formatter={(value: number) => [formatXOF(value), 'Revenu']}
              labelStyle={{ color: 'black' }}
            />
            <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export const TopProducts: React.FC = () => {
  const { products, sales } = useInventory();

  // Calculate total quantity sold per product
  const productSalesMap = new Map<string, number>();
  sales.forEach(sale => {
    sale.items.forEach(item => {
      const current = productSalesMap.get(item.productId) || 0;
      productSalesMap.set(item.productId, current + item.quantity);
    });
  });

  const topProductsData = Array.from(productSalesMap.entries())
    .map(([id, qty]) => {
      const product = products.find(p => p.id === id);
      return {
        name: product?.name || 'Inconnu',
        quantity: qty,
      };
    })
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 5 Produits Vendus</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        {topProductsData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Pas de données de vente
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topProductsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="quantity" fill="hsl(var(--secondary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};
