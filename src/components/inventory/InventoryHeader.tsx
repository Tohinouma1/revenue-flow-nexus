import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Download, Upload, Search } from 'lucide-react';
import { useInventory } from '@/context/InventoryContext';
import { downloadCSV, parseCSV } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from './ProductForm';
import { toast } from 'sonner';

interface InventoryHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const InventoryHeader: React.FC<InventoryHeaderProps> = ({ searchTerm, setSearchTerm }) => {
  const { products, importProducts } = useInventory();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleExport = () => {
    downloadCSV(products, 'inventory_export.csv');
    toast.success('Inventaire exporté avec succès');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = parseCSV(text);
        
        const validProducts = parsed.map((p: any) => ({
          id: p.id || Math.random().toString(36).substr(2, 9),
          name: p.name || 'Produit sans nom',
          category: p.category || 'Général',
          price: Number(p.price) || 0,
          stock: Number(p.stock) || 0,
          sku: p.sku || `SKU-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
          createdAt: p.createdAt || new Date().toISOString(),
        }));

        importProducts(validProducts);
        toast.success(`${validProducts.length} produits importés`);
      } catch (err) {
        toast.error("Erreur lors de l'importation du CSV");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>
      
      <div className="flex gap-2 w-full md:w-auto">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImport}
          accept=".csv"
          className="hidden"
        />
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
          <Upload className="h-4 w-4 mr-2" />
          Importer
        </Button>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Exporter
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau Produit
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau produit</DialogTitle>
            </DialogHeader>
            <ProductForm />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
