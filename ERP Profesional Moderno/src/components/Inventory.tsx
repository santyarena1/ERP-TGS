import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  FileBarChart,
  Eye,
  Settings,
  Download,
  Upload,
  History,
  QrCode,
  Scan,
  CheckCircle,
  Circle,
  Archive,
  ShoppingCart
} from "lucide-react";

interface StockItem {
  id: string;
  serialNumber: string;
  productId: string;
  status: 'disponible' | 'vendido' | 'reservado' | 'defectuoso' | 'devolucion';
  cost: number;
  warehouse: string;
  lastModified: string;
}

interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  suggestedPrice: number;
  availableQuantity: number;
  totalQuantity: number;
  lastModified: string;
  items: StockItem[];
}

interface Movement {
  id: string;
  date: string;
  action: 'ingreso' | 'egreso' | 'eliminacion' | 'modificacion';
  productName: string;
  details: string;
  quantity?: number;
}

interface Brand {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
}

interface Warehouse {
  id: string;
  name: string;
}

const mockBrands: Brand[] = [
  { id: "1", name: "Intel" },
  { id: "2", name: "AMD" },
  { id: "3", name: "NVIDIA" },
  { id: "4", name: "Corsair" },
  { id: "5", name: "ASUS" }
];

const mockCategories: Category[] = [
  { id: "1", name: "Procesadores" },
  { id: "2", name: "Tarjetas Gráficas" },
  { id: "3", name: "Memoria RAM" },
  { id: "4", name: "Almacenamiento" },
  { id: "5", name: "Placas Madre" }
];

const mockWarehouses: Warehouse[] = [
  { id: "1", name: "Depósito Principal" },
  { id: "2", name: "Tienda Centro" },
  { id: "3", name: "Almacén Norte" }
];

const mockProducts: Product[] = [
  {
    id: "1",
    sku: "CPU-INT-001",
    name: "Intel Core i5-12400F",
    brand: "Intel",
    category: "Procesadores",
    suggestedPrice: 45000,
    availableQuantity: 8,
    totalQuantity: 12,
    lastModified: "2024-01-15",
    items: [
      { id: "1", serialNumber: "INTCPUi51240001", productId: "1", status: 'disponible', cost: 38000, warehouse: "Depósito Principal", lastModified: "2024-01-15" },
      { id: "2", serialNumber: "INTCPUi51240002", productId: "1", status: 'disponible', cost: 38000, warehouse: "Tienda Centro", lastModified: "2024-01-15" },
      { id: "3", serialNumber: "INTCPUi51240003", productId: "1", status: 'vendido', cost: 38000, warehouse: "Tienda Centro", lastModified: "2024-01-14" }
    ]
  },
  {
    id: "2",
    sku: "GPU-NVI-001",
    name: "NVIDIA RTX 3060 12GB",
    brand: "NVIDIA",
    category: "Tarjetas Gráficas",
    suggestedPrice: 85000,
    availableQuantity: 3,
    totalQuantity: 5,
    lastModified: "2024-01-14",
    items: [
      { id: "4", serialNumber: "NVIRTX306001", productId: "2", status: 'disponible', cost: 72000, warehouse: "Depósito Principal", lastModified: "2024-01-14" },
      { id: "5", serialNumber: "NVIRTX306002", productId: "2", status: 'reservado', cost: 72000, warehouse: "Tienda Centro", lastModified: "2024-01-13" }
    ]
  }
];

const mockMovements: Movement[] = [
  {
    id: "1",
    date: "2024-01-15T10:30:00",
    action: "ingreso",
    productName: "Intel Core i5-12400F",
    details: "5 items agregados - Lote L240115",
    quantity: 5
  },
  {
    id: "2",
    date: "2024-01-14T15:45:00",
    action: "egreso",
    productName: "NVIDIA RTX 3060 12GB",
    details: "Item SN: NVIRTX306002 egresado por VENTA",
    quantity: 1
  },
  {
    id: "3",
    date: "2024-01-13T09:15:00",
    action: "modificacion",
    productName: "Intel Core i5-12400F",
    details: "Precio sugerido actualizado: $45000"
  }
];

export function Inventory() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [brands, setBrands] = useState<Brand[]>(mockBrands);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(mockWarehouses);
  const [movements, setMovements] = useState<Movement[]>(mockMovements);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBrand, setFilterBrand] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterWarehouse, setFilterWarehouse] = useState<string>("all");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  
  // Estados para modales
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isItemsDialogOpen, setIsItemsDialogOpen] = useState(false);
  const [isQuickExitOpen, setIsQuickExitOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Estados para SKU scanner
  const [skuInput, setSkuInput] = useState("");
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);
  
  // Estados para egreso rápido
  const [serialNumberInput, setSerialNumberInput] = useState("");
  const [itemsToExit, setItemsToExit] = useState<StockItem[]>([]);
  
  // Estados para nuevo producto
  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "",
    category: "",
    suggestedPrice: 0
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const getStatusColor = (status: StockItem['status']) => {
    switch (status) {
      case 'disponible': return 'default';
      case 'vendido': return 'secondary';
      case 'reservado': return 'outline';
      case 'defectuoso': return 'destructive';
      case 'devolucion': return 'secondary';
    }
  };

  const getStatusIcon = (status: StockItem['status']) => {
    switch (status) {
      case 'disponible': return CheckCircle;
      case 'vendido': return ShoppingCart;
      case 'reservado': return Circle;
      case 'defectuoso': return AlertTriangle;
      case 'devolucion': return Archive;
    }
  };

  const getActionIcon = (action: Movement['action']) => {
    switch (action) {
      case 'ingreso': return TrendingUp;
      case 'egreso': return TrendingDown;
      case 'eliminacion': return Trash2;
      case 'modificacion': return Edit;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-AR');
  };

  const searchProductBySku = () => {
    if (!skuInput.trim()) return;
    
    const product = products.find(p => p.sku.toLowerCase() === skuInput.toLowerCase());
    setScannedProduct(product || null);
    
    if (!product) {
      alert("SKU no encontrado");
    }
  };

  const addSerialToExit = () => {
    if (!serialNumberInput.trim()) return;
    
    // Buscar el item por serial number
    const product = products.find(p => 
      p.items.some(item => item.serialNumber === serialNumberInput && item.status === 'disponible')
    );
    
    if (product) {
      const item = product.items.find(item => 
        item.serialNumber === serialNumberInput && item.status === 'disponible'
      );
      
      if (item && !itemsToExit.find(i => i.id === item.id)) {
        setItemsToExit(prev => [...prev, item]);
        setSerialNumberInput("");
      } else {
        alert("Serial ya agregado o no disponible");
      }
    } else {
      alert("Serial no encontrado o no disponible");
    }
  };

  const removeSerialFromExit = (itemId: string) => {
    setItemsToExit(prev => prev.filter(item => item.id !== itemId));
  };

  const confirmQuickExit = () => {
    if (itemsToExit.length === 0) return;
    
    const reason = prompt("Motivo del egreso (VENTA, DEVOLUCIÓN, etc.):");
    if (!reason) return;
    
    // Simular actualización de estados
    setProducts(prev => prev.map(product => ({
      ...product,
      items: product.items.map(item => {
        const exitItem = itemsToExit.find(ei => ei.id === item.id);
        return exitItem ? { ...item, status: 'vendido' as const } : item;
      })
    })));
    
    // Agregar movimiento al historial
    const newMovement: Movement = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      action: 'egreso',
      productName: 'Varios productos',
      details: `${itemsToExit.length} items egresados por ${reason}`,
      quantity: itemsToExit.length
    };
    
    setMovements(prev => [newMovement, ...prev]);
    setItemsToExit([]);
    setIsQuickExitOpen(false);
    alert("Egreso realizado exitosamente");
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = filterBrand === "all" || product.brand === filterBrand;
    const matchesCategory = filterCategory === "all" || product.category === filterCategory;
    const matchesWarehouse = filterWarehouse === "all" || 
                            product.items.some(item => warehouses.find(w => w.name === item.warehouse)?.name === filterWarehouse);
    const matchesAvailable = !showAvailableOnly || product.availableQuantity > 0;
    
    return matchesSearch && matchesBrand && matchesCategory && matchesWarehouse && matchesAvailable;
  });

  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.availableQuantity <= 2).length;
  const outOfStockProducts = products.filter(p => p.availableQuantity === 0).length;
  const totalValue = products.reduce((sum, product) => 
    sum + (product.items.filter(item => item.status === 'disponible').length * product.suggestedPrice), 0
  );

  return (
    <div className="space-y-6">
      {/* Header con métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Productos</p>
                <p className="text-lg font-semibold">{totalProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Stock Bajo</p>
                <p className="text-lg font-semibold">{lowStockProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Sin Stock</p>
                <p className="text-lg font-semibold">{outOfStockProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Valor Total</p>
                <p className="text-lg font-semibold">{formatCurrency(totalValue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controles principales */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Stock</h2>
          <p className="text-muted-foreground">Control de productos y números de serie</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setIsConfigOpen(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Configuración
          </Button>
          <Button variant="outline" onClick={() => setIsHistoryOpen(true)}>
            <History className="h-4 w-4 mr-2" />
            Historial
          </Button>
          <Button variant="outline" onClick={() => setIsQuickExitOpen(true)}>
            <TrendingDown className="h-4 w-4 mr-2" />
            Egreso Rápido
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Button onClick={() => setIsProductDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Producto
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabla de productos principal */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-6">
              {/* Filtros y búsqueda */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por SKU, nombre o marca..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={filterBrand} onValueChange={setFilterBrand}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Marca" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {brands.map(brand => (
                      <SelectItem key={brand.id} value={brand.name}>{brand.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category.id} value={category.name}>{category.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant={showAvailableOnly ? "default" : "outline"}
                  onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                  className="whitespace-nowrap"
                >
                  Solo disponibles
                </Button>
              </div>

              {/* Tabla */}
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SKU/Producto</TableHead>
                      <TableHead>Marca/Categoría</TableHead>
                      <TableHead>Cantidad</TableHead>
                      <TableHead>Precio Sugerido</TableHead>
                      <TableHead>Valoración</TableHead>
                      <TableHead>Modificado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map(product => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.sku || "N/A"}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{product.brand}</p>
                            <p className="text-sm text-muted-foreground">{product.category}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={product.availableQuantity === 0 ? "destructive" : 
                                   product.availableQuantity <= 2 ? "secondary" : "default"}
                          >
                            {product.availableQuantity}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatCurrency(product.suggestedPrice)}</TableCell>
                        <TableCell>
                          {formatCurrency(product.items.filter(item => item.status === 'disponible').length * product.suggestedPrice)}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {product.lastModified}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedProduct(product);
                                setIsProductDialogOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedProduct(product);
                                setIsItemsDialogOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <QrCode className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel lateral - Lector de SKU */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scan className="h-4 w-4" />
                Lector de SKU
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Escanear o escribir SKU..."
                  value={skuInput}
                  onChange={(e) => setSkuInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchProductBySku()}
                />
                <Button onClick={searchProductBySku} size="sm">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              
              {scannedProduct && (
                <div className="p-3 border rounded-lg space-y-3">
                  <div>
                    <p className="font-medium">{scannedProduct.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {scannedProduct.availableQuantity} disponibles
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" className="w-full">
                      Ingresar SN
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        setSelectedProduct(scannedProduct);
                        setIsItemsDialogOpen(true);
                      }}
                    >
                      Ver Items
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      Egresar por SKU
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialog para crear/editar producto */}
      <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedProduct ? "Editar Producto" : "Nuevo Producto"}
            </DialogTitle>
            <DialogDescription>
              {selectedProduct ? "Modifica la información del producto" : "Agrega un nuevo producto al stock"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="productName">Nombre</Label>
                <Input
                  id="productName"
                  value={selectedProduct ? selectedProduct.name : newProduct.name}
                  onChange={(e) => selectedProduct ? 
                    setSelectedProduct({...selectedProduct, name: e.target.value}) :
                    setNewProduct({...newProduct, name: e.target.value})
                  }
                  placeholder="Nombre del producto"
                />
              </div>
              <div>
                <Label htmlFor="productBrand">Marca</Label>
                <Select 
                  value={selectedProduct ? selectedProduct.brand : newProduct.brand}
                  onValueChange={(value) => selectedProduct ?
                    setSelectedProduct({...selectedProduct, brand: value}) :
                    setNewProduct({...newProduct, brand: value})
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona marca" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map(brand => (
                      <SelectItem key={brand.id} value={brand.name}>{brand.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="productCategory">Categoría</Label>
                <Select 
                  value={selectedProduct ? selectedProduct.category : newProduct.category}
                  onValueChange={(value) => selectedProduct ?
                    setSelectedProduct({...selectedProduct, category: value}) :
                    setNewProduct({...newProduct, category: value})
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category.id} value={category.name}>{category.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="productPrice">Precio Sugerido</Label>
                <Input
                  id="productPrice"
                  type="number"
                  value={selectedProduct ? selectedProduct.suggestedPrice : newProduct.suggestedPrice}
                  onChange={(e) => selectedProduct ?
                    setSelectedProduct({...selectedProduct, suggestedPrice: Number(e.target.value)}) :
                    setNewProduct({...newProduct, suggestedPrice: Number(e.target.value)})
                  }
                  placeholder="0"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => {
              setIsProductDialogOpen(false);
              setSelectedProduct(null);
            }}>
              Cancelar
            </Button>
            <Button onClick={() => {
              // Simular guardado
              alert(selectedProduct ? "Producto actualizado" : "Producto creado");
              setIsProductDialogOpen(false);
              setSelectedProduct(null);
            }}>
              Guardar
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog para gestionar items */}
      <Dialog open={isItemsDialogOpen} onOpenChange={setIsItemsDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              Gestionar Items - {selectedProduct?.name}
            </DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="list">
            <TabsList>
              <TabsTrigger value="list">Lista de Items</TabsTrigger>
              <TabsTrigger value="add">Agregar Items</TabsTrigger>
            </TabsList>
            <TabsContent value="list" className="space-y-4">
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Número de Serie</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Costo</TableHead>
                      <TableHead>Depósito</TableHead>
                      <TableHead>Modificado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedProduct?.items.map(item => {
                      const StatusIcon = getStatusIcon(item.status);
                      return (
                        <TableRow key={item.id}>
                          <TableCell>{item.id}</TableCell>
                          <TableCell className="font-mono text-sm">{item.serialNumber}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(item.status)} className="flex items-center gap-1 w-fit">
                              <StatusIcon className="h-3 w-3" />
                              {item.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatCurrency(item.cost)}</TableCell>
                          <TableCell>{item.warehouse}</TableCell>
                          <TableCell>{item.lastModified}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
            <TabsContent value="add" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Números de Serie (uno por línea)</Label>
                  <Textarea 
                    placeholder="SN001&#10;SN002&#10;SN003"
                    rows={8}
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <Label>Costo por Item</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label>Depósito</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona depósito" />
                      </SelectTrigger>
                      <SelectContent>
                        {warehouses.map(warehouse => (
                          <SelectItem key={warehouse.id} value={warehouse.name}>
                            {warehouse.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    Guardar Items
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Dialog para egreso rápido */}
      <Dialog open={isQuickExitOpen} onOpenChange={setIsQuickExitOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Egreso Rápido de Items</DialogTitle>
            <DialogDescription>Escanea números de serie para registrar salidas</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              <Input
                placeholder="Escanear número de serie..."
                value={serialNumberInput}
                onChange={(e) => setSerialNumberInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSerialToExit()}
              />
              <Button onClick={addSerialToExit}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            {itemsToExit.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium">Items para egresar ({itemsToExit.length})</h4>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {itemsToExit.map(item => {
                    const product = products.find(p => p.id === item.productId);
                    return (
                      <div key={item.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <p className="font-medium">{item.serialNumber}</p>
                          <p className="text-sm text-muted-foreground">{product?.name}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => removeSerialFromExit(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
                <Button onClick={confirmQuickExit} className="w-full">
                  Confirmar Egreso
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog para historial */}
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Historial de Movimientos</DialogTitle>
            <DialogDescription>Últimos 500 movimientos registrados</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar Excel
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar CSV
              </Button>
            </div>
            <div className="border rounded-lg max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Acción</TableHead>
                    <TableHead>Producto</TableHead>
                    <TableHead>Detalles</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {movements.map(movement => {
                    const ActionIcon = getActionIcon(movement.action);
                    return (
                      <TableRow key={movement.id}>
                        <TableCell className="text-sm">
                          {formatDate(movement.date)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="flex items-center gap-1 w-fit">
                            <ActionIcon className="h-3 w-3" />
                            {movement.action}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{movement.productName}</TableCell>
                        <TableCell>{movement.details}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog para configuración */}
      <Dialog open={isConfigOpen} onOpenChange={setIsConfigOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Gestión de Configuración</DialogTitle>
            <DialogDescription>Administra marcas, categorías y depósitos</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
            {/* Marcas */}
            <div>
              <h3 className="font-medium mb-3">Marcas</h3>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input placeholder="Nueva marca..." />
                  <Button size="sm"><Plus className="h-4 w-4" /></Button>
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {brands.map(brand => (
                    <div key={brand.id} className="flex items-center justify-between p-2 border rounded text-sm">
                      <span>{brand.name}</span>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Categorías */}
            <div>
              <h3 className="font-medium mb-3">Categorías</h3>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input placeholder="Nueva categoría..." />
                  <Button size="sm"><Plus className="h-4 w-4" /></Button>
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {categories.map(category => (
                    <div key={category.id} className="flex items-center justify-between p-2 border rounded text-sm">
                      <span>{category.name}</span>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Depósitos */}
            <div>
              <h3 className="font-medium mb-3">Depósitos</h3>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input placeholder="Nuevo depósito..." />
                  <Button size="sm"><Plus className="h-4 w-4" /></Button>
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {warehouses.map(warehouse => (
                    <div key={warehouse.id} className="flex items-center justify-between p-2 border rounded text-sm">
                      <span>{warehouse.name}</span>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}