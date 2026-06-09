import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Sale, User, Role } from '@/types';
import { toast } from 'sonner';

interface InventoryContextType {
  products: Product[];
  sales: Sale[];
  currentUser: User;
  setRole: (role: Role) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  recordSale: (sale: Omit<Sale, 'id' | 'timestamp'>) => void;
  importProducts: (newProducts: Product[]) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const INITIAL_USER: User = {
  id: '1',
  name: 'Admin User',
  role: 'ADMIN',
};

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USER);

  useEffect(() => {
    const savedProducts = localStorage.getItem('inventory_products');
    const savedSales = localStorage.getItem('inventory_sales');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedSales) setSales(JSON.parse(savedSales));
  }, []);

  useEffect(() => {
    localStorage.setItem('inventory_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('inventory_sales', JSON.stringify(sales));
  }, [sales]);

  const setRole = (role: Role) => {
    setCurrentUser(prev => ({ ...prev, role }));
  };

  const addProduct = (data: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...data } : p)));
  };

  const deleteProduct = (id: string) => {
    if (currentUser.role !== 'ADMIN') {
      toast.error("Seul l'administrateur peut supprimer des produits");
      return;
    }
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const recordSale = (data: Omit<Sale, 'id' | 'timestamp'>) => {
    const newSale: Sale = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    setSales(prev => [...prev, newSale]);

    // Update stock
    data.items.forEach(item => {
      setProducts(prev => 
        prev.map(p => 
          p.id === item.productId 
            ? { ...p, stock: p.stock - item.quantity } 
            : p
        )
      );
    });
  };

  const importProducts = (newProducts: Product[]) => {
    setProducts(prev => {
      const existingSkus = new Set(prev.map(p => p.sku));
      const filtered = newProducts.filter(p => !existingSkus.has(p.sku));
      return [...prev, ...filtered];
    });
  };

  return (
    <InventoryContext.Provider 
      value={{ 
        products, 
        sales, 
        currentUser, 
        setRole, 
        addProduct, 
        updateProduct, 
        deleteProduct, 
        recordSale,
        importProducts
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
