import React, { useState } from 'react';
import { InventoryProvider, useInventory } from './context/InventoryContext';
import { Overview } from './components/dashboard/Overview';
import { SalesChart, TopProducts } from './components/dashboard/SalesChart';
import { InventoryHeader } from './components/inventory/InventoryHeader';
import { ProductList } from './components/inventory/ProductList';
import { POS } from './components/sales/POS';
import { SalesHistory } from './components/sales/SalesHistory';
import { BillingTab } from './components/sales/BillingTab';
import { Tabs as ShadTabs, TabsContent as ShadContent, TabsList as ShadList, TabsTrigger as ShadTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Package, ShoppingCart, History, Shield, LogOut, User as UserIcon, FileText } from 'lucide-react';
import { Toaster } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

function Dashboard() {
  const { products } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-muted/20">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <Package className="h-6 w-6" />
          <span>GestStock Pro</span>
        </div>
        
        <div className="ml-auto flex items-center gap-4">
          <UserRoleSwitcher />
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <ShadTabs defaultValue="overview" className="space-y-6">
          <div className="flex items-center justify-between">
            <ShadList>
              <ShadTrigger value="overview" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Tableau de bord</span>
              </ShadTrigger>
              <ShadTrigger value="inventory" className="gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Inventaire</span>
              </ShadTrigger>
              <ShadTrigger value="pos" className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Vente (POS)</span>
              </ShadTrigger>
              <ShadTrigger value="history" className="gap-2">
                <History className="h-4 w-4" />
                <span className="hidden sm:inline">Historique</span>
              </ShadTrigger>
              <ShadTrigger value="billing" className="gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Facturation</span>
              </ShadTrigger>
            </ShadList>
          </div>

          <ShadContent value="overview" className="space-y-6 outline-none">
            <Overview />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <SalesChart />
              <TopProducts />
            </div>
          </ShadContent>

          <ShadContent value="inventory" className="space-y-4 outline-none">
            <InventoryHeader searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ProductList products={filteredProducts} />
          </ShadContent>

          <ShadContent value="pos" className="outline-none">
            <POS />
          </ShadContent>

          <ShadContent value="history" className="outline-none">
            <SalesHistory />
          </ShadContent>

          <ShadContent value="billing" className="outline-none">
            <BillingTab />
          </ShadContent>
        </ShadTabs>
      </main>
      <Toaster />
    </div>
  );
}

function UserRoleSwitcher() {
  const { currentUser, setRole } = useInventory();

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
              <AvatarFallback className={currentUser.role === 'ADMIN' ? 'bg-primary text-primary-foreground' : 'bg-muted'}>
                {currentUser.role === 'ADMIN' ? 'AD' : 'ST'}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{currentUser.name}</p>
              <p className="text-xs leading-none text-muted-foreground">
                Rôle: {currentUser.role}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setRole('ADMIN')}>
            <Shield className="mr-2 h-4 w-4" />
            <span>Passer en ADMIN</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRole('STAFF')}>
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Passer en STAFF</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Déconnexion</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function App() {
  return (
    <InventoryProvider>
      <Dashboard />
    </InventoryProvider>
  );
}

export default App;
