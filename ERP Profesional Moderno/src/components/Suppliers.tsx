import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  Truck,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Clock
} from "lucide-react";

interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  contact: string;
  address: string;
  city: string;
  country: string;
  status: 'activo' | 'inactivo';
  category: 'tecnologia' | 'materiales' | 'servicios' | 'logistica';
  totalOrders: number;
  totalPurchases: number;
  lastOrder: string;
  rating: number;
  paymentTerms: string;
}

const mockSuppliers: Supplier[] = [
  {
    id: "1",
    name: "Tech Solutions SA",
    email: "ventas@techsolutions.com",
    phone: "+52-55-1234-5678",
    contact: "Carlos Mendoza",
    address: "Av. Reforma 123",
    city: "Ciudad de México",
    country: "México",
    status: "activo",
    category: "tecnologia",
    totalOrders: 45,
    totalPurchases: 890450.75,
    lastOrder: "2024-01-15",
    rating: 4.8,
    paymentTerms: "30 días"
  },
  {
    id: "2",
    name: "Materiales del Norte",
    email: "compras@materialnorte.com",
    phone: "+52-81-9876-5432",
    contact: "Ana López",
    address: "Industrial 456",
    city: "Monterrey",
    country: "México",
    status: "activo",
    category: "materiales",
    totalOrders: 78,
    totalPurchases: 1245680.25,
    lastOrder: "2024-01-14",
    rating: 4.5,
    paymentTerms: "15 días"
  },
  {
    id: "3",
    name: "Servicios Integrales",
    email: "contacto@serviciosint.com",
    phone: "+52-33-5555-1234",
    contact: "Roberto Silva",
    address: "Zona Centro 789",
    city: "Guadalajara",
    country: "México",
    status: "inactivo",
    category: "servicios",
    totalOrders: 12,
    totalPurchases: 156240.50,
    lastOrder: "2023-12-20",
    rating: 3.8,
    paymentTerms: "60 días"
  },
  {
    id: "4",
    name: "Logística Express",
    email: "operaciones@logexpress.com",
    phone: "+52-22-7777-8888",
    contact: "María García",
    address: "Parque Industrial 321",
    city: "Puebla",
    country: "México",
    status: "activo",
    category: "logistica",
    totalOrders: 156,
    totalPurchases: 567890.80,
    lastOrder: "2024-01-13",
    rating: 4.9,
    paymentTerms: "45 días"
  },
  {
    id: "5",
    name: "Innovación Tecnológica",
    email: "ventas@innotech.com",
    phone: "+52-664-3333-2222",
    contact: "Juan Pérez",
    address: "Tech Park 654",
    city: "Tijuana",
    country: "México",
    status: "activo",
    category: "tecnologia",
    totalOrders: 89,
    totalPurchases: 2180450.30,
    lastOrder: "2024-01-12",
    rating: 4.7,
    paymentTerms: "30 días"
  }
];

export function Suppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || filterCategory === "" || supplier.category === filterCategory;
    const matchesStatus = filterStatus === "all" || filterStatus === "" || supplier.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getCategoryColor = (category: Supplier['category']) => {
    switch (category) {
      case 'tecnologia': return 'default';
      case 'materiales': return 'secondary';
      case 'servicios': return 'outline';
      case 'logistica': return 'destructive';
    }
  };

  const getStatusColor = (status: Supplier['status']) => {
    return status === 'activo' ? 'default' : 'destructive';
  };

  const getRatingIcon = (rating: number) => {
    if (rating >= 4.5) return { icon: CheckCircle, color: "text-green-500" };
    if (rating >= 4.0) return { icon: Clock, color: "text-yellow-500" };
    return { icon: AlertTriangle, color: "text-red-500" };
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const totalSuppliers = suppliers.length;
  const activeSuppliers = suppliers.filter(s => s.status === 'activo').length;
  const topRatedSuppliers = suppliers.filter(s => s.rating >= 4.5).length;
  const totalPurchases = suppliers.reduce((sum, s) => sum + s.totalPurchases, 0);

  return (
    <div className="space-y-6">
      {/* Header con métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Proveedores</p>
                <p className="text-lg font-semibold">{totalSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Activos</p>
                <p className="text-lg font-semibold">{activeSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Top Rated</p>
                <p className="text-lg font-semibold">{topRatedSuppliers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Compras</p>
                <p className="text-lg font-semibold">${totalPurchases.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de proveedores */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Gestión de Proveedores</CardTitle>
              <CardDescription>Administra tu red de proveedores</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Proveedor
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Nuevo Proveedor</DialogTitle>
                  <DialogDescription>
                    Agrega un nuevo proveedor a tu base de datos
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Empresa
                    </Label>
                    <Input id="name" placeholder="Nombre de la empresa" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="contact" className="text-right">
                      Contacto
                    </Label>
                    <Input id="contact" placeholder="Nombre del contacto" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                      Email
                    </Label>
                    <Input id="email" type="email" placeholder="email@ejemplo.com" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right">
                      Teléfono
                    </Label>
                    <Input id="phone" placeholder="+52-55-1234-5678" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">
                      Categoría
                    </Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecciona categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tecnologia">Tecnología</SelectItem>
                        <SelectItem value="materiales">Materiales</SelectItem>
                        <SelectItem value="servicios">Servicios</SelectItem>
                        <SelectItem value="logistica">Logística</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="address" className="text-right">
                      Dirección
                    </Label>
                    <Textarea 
                      id="address" 
                      placeholder="Dirección completa" 
                      className="col-span-3"
                      rows={2}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Guardar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filtros y búsqueda */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por empresa, contacto o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Categorías" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="tecnologia">Tecnología</SelectItem>
                <SelectItem value="materiales">Materiales</SelectItem>
                <SelectItem value="servicios">Servicios</SelectItem>
                <SelectItem value="logistica">Logística</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Estados" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="inactivo">Inactivo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabla */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Órdenes</TableHead>
                  <TableHead>Total Compras</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSuppliers.map((supplier) => {
                  const ratingInfo = getRatingIcon(supplier.rating);
                  const RatingIcon = ratingInfo.icon;
                  
                  return (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {getInitials(supplier.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{supplier.name}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {supplier.city}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{supplier.contact}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {supplier.email}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {supplier.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getCategoryColor(supplier.category)} className="capitalize">
                          {supplier.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(supplier.status)} className="capitalize">
                          {supplier.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <RatingIcon className={`h-4 w-4 ${ratingInfo.color}`} />
                          <span className="text-sm font-medium">{supplier.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>{supplier.totalOrders}</TableCell>
                      <TableCell>${supplier.totalPurchases.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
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
        </CardContent>
      </Card>
    </div>
  );
}