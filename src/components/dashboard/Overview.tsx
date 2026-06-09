import React from 'react';
import { useInventory } from '@/context/InventoryContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatXOF } from '@/lib/utils';
import { Package, TrendingUp, AlertTriangle, ShoppingBag } from 'lucide-react';

export const Overview: React.FC = () => {
  const { products, sales } = useInventory();

  const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);
  const totalStockValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStockItems = products.filter(p => p.stock <= 0).length;

  const metrics = [
    {
      title: "Chiffre d'Affaires",
      value: formatXOF(totalRevenue),
      description: 'Ventes totales enregistrées',
      icon: TrendingUp,
      color: 'text-green-500',
    },
    {
      title: "Valeur de l'Inventaire",
      value: formatXOF(totalStockValue),
      description: 'Valeur totale du stock actuel',
      icon: Package,
      color: 'text-blue-500',
    },
    {
      title: 'Ventes Totales',
      value: sales.length.toString(),
      description: 'Nombre de transactions',
      icon: ShoppingBag,
      color: 'text-purple-500',
    },
    {
      title: 'Alertes Stock',
      value: `${lowStockItems} Bas / ${outOfStockItems} Épuisé`,
      description: 'Produits nécessitant attention',
      icon: AlertTriangle,
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((metric, idx) => (
        <Card key={idx}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
