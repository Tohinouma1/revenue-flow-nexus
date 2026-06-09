export type Role = 'ADMIN' | 'STAFF';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // in XOF
  stock: number;
  sku: string;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number; // at time of sale
}

export interface Sale {
  id: string;
  items: SaleItem[];
  totalAmount: number;
  paymentMethod: 'CASH' | 'CARD' | 'TRANSFER';
  timestamp: string;
  userId: string; // who made the sale
  customerName?: string;
}

export interface InventoryStats {
  totalProducts: number;
  totalValue: number;
  lowStockCount: number;
  outOfStockCount: number;
}

export interface SalesStats {
  totalRevenue: number;
  totalSales: number;
  averageOrderValue: number;
}
