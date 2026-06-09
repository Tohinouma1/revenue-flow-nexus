import React, { useState } from 'react';
import { useInventory } from '@/context/InventoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatXOF } from '@/lib/utils';
import { Plus, Minus, Trash2, ShoppingCart, Search, CreditCard, Banknote, Landmark } from 'lucide-react';
import { SaleItem } from '@/types';
import { toast } from 'sonner';

export const POS: React.FC = () => {
  const { products, recordSale, currentUser } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | 'TRANSFER'>('CASH');
  const [customerName, setCustomerName] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (product.stock <= 0) {
      toast.error('Produit en rupture de stock');
      return;
    }

    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error('Stock insuffisant');
        return;
      }
      setCart(cart.map(item => 
        item.productId === productId 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { 
        productId: product.id, 
        productName: product.name, 
        quantity: 1, 
        price: product.price 
      }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(cart.map(item => {
      if (item.productId === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (newQty > product.stock) {
          toast.error('Stock insuffisant');
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    recordSale({
      items: cart,
      totalAmount: total,
      paymentMethod,
      userId: currentUser.id,
      customerName: customerName || undefined
    });

    setCart([]);
    setCustomerName('');
    toast.success('Vente enregistrée avec succès');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Search className="h-4 w-4" />
              Rechercher des produits
            </CardTitle>
            <Input 
              placeholder="Nom ou SKU..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map(product => (
                <div 
                  key={product.id} 
                  className={`p-3 border rounded-lg flex justify-between items-center cursor-pointer transition-colors ${product.stock <= 0 ? 'opacity-50 grayscale' : 'hover:bg-accent'}`}
                  onClick={() => product.stock > 0 && addToCart(product.id)}
                >
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-muted-foreground">{product.category} • {formatXOF(product.price)}</div>
                    <div className={`text-xs ${product.stock <= 5 ? 'text-destructive font-bold' : ''}`}>
                      Stock: {product.stock}
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" disabled={product.stock <= 0}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="flex flex-col h-full min-h-[500px]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Panier
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground">
                Le panier est vide
              </div>
            ) : (
              cart.map(item => (
                <div key={item.productId} className="flex justify-between items-start gap-2 pb-2 border-b last:border-0">
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.productName}</div>
                    <div className="text-xs text-muted-foreground">{formatXOF(item.price)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      size="icon" 
                      variant="outline" 
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.productId, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                    <Button 
                      size="icon" 
                      variant="outline" 
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.productId, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-7 w-7 text-destructive"
                      onClick={() => removeFromCart(item.productId)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
          <div className="p-4 bg-muted/50 mt-auto space-y-4 border-t">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Nom du client (optionnel)</label>
              <Input 
                placeholder="ex: Jean Dupont" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-8 text-sm"
              />
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatXOF(total)}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <Button 
                variant={paymentMethod === 'CASH' ? 'default' : 'outline'} 
                className="flex flex-col gap-1 h-14"
                onClick={() => setPaymentMethod('CASH')}
              >
                <Banknote className="h-4 w-4" />
                <span className="text-[10px]">Espèces</span>
              </Button>
              <Button 
                variant={paymentMethod === 'CARD' ? 'default' : 'outline'} 
                className="flex flex-col gap-1 h-14"
                onClick={() => setPaymentMethod('CARD')}
              >
                <CreditCard className="h-4 w-4" />
                <span className="text-[10px]">Carte</span>
              </Button>
              <Button 
                variant={paymentMethod === 'TRANSFER' ? 'default' : 'outline'} 
                className="flex flex-col gap-1 h-14"
                onClick={() => setPaymentMethod('TRANSFER')}
              >
                <Landmark className="h-4 w-4" />
                <span className="text-[10px]">Virement</span>
              </Button>
            </div>

            <Button className="w-full h-12 text-lg" disabled={cart.length === 0} onClick={handleCheckout}>
              Encaisser {formatXOF(total)}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
