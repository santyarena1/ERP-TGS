import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  FileText,
  DollarSign,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  Send,
  Eye
} from "lucide-react";

interface Invoice {
  id: string;
  number: string;
  client: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  tax: number;
  total: number;
  status: 'borrador' | 'enviada' | 'vista' | 'pagada' | 'vencida' | 'cancelada';
  paymentMethod: string;
  paymentDate?: string;
  description: string;
  items: InvoiceItem[];
}

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

const mockInvoices: Invoice[] = [
  {
    id: "1",
    number: "INV-2024-001",
    client: "Acme Corp",
    clientEmail: "facturacion@acmecorp.com",
    issueDate: "2024-01-15",
    dueDate: "2024-02-14",
    amount: 85000,
    tax: 13600,
    total: 98600,
    status: "pagada",
    paymentMethod: "Transferencia",
    paymentDate: "2024-01-20",
    description: "Desarrollo de sistema ERP",
    items: [
      { id: "1", description: "Licencia ERP Base", quantity: 1, unitPrice: 50000, total: 50000 },
      { id: "2", description: "Módulos adicionales", quantity: 2, unitPrice: 15000, total: 30000 },
      { id: "3", description: "Configuración inicial", quantity: 1, unitPrice: 5000, total: 5000 }
    ]
  },
  {
    id: "2",
    number: "INV-2024-002",
    client: "TechStart Ltd",
    clientEmail: "admin@techstart.com",
    issueDate: "2024-01-10",
    dueDate: "2024-02-09",
    amount: 45000,
    tax: 7200,
    total: 52200,
    status: "enviada",
    paymentMethod: "",
    description: "Consultoría en transformación digital",
    items: [
      { id: "1", description: "Análisis de procesos", quantity: 20, unitPrice: 1500, total: 30000 },
      { id: "2", description: "Plan de implementación", quantity: 1, unitPrice: 15000, total: 15000 }
    ]
  },
  {
    id: "3",
    number: "INV-2024-003",
    client: "Global Industries",
    clientEmail: "compras@global.com",
    issueDate: "2024-01-05",
    dueDate: "2024-01-20",
    amount: 120000,
    tax: 19200,
    total: 139200,
    status: "vencida",
    paymentMethod: "",
    description: "Plataforma de comercio electrónico",
    items: [
      { id: "1", description: "Desarrollo frontend", quantity: 1, unitPrice: 60000, total: 60000 },
      { id: "2", description: "Desarrollo backend", quantity: 1, unitPrice: 50000, total: 50000 },
      { id: "3", description: "Integración pagos", quantity: 1, unitPrice: 10000, total: 10000 }
    ]
  },
  {
    id: "4",
    number: "INV-2024-004",
    client: "Small Business Inc",
    clientEmail: "info@smallbiz.com",
    issueDate: "2024-01-12",
    dueDate: "2024-02-11",
    amount: 25000,
    tax: 4000,
    total: 29000,
    status: "vista",
    paymentMethod: "",
    description: "Mantenimiento sistema",
    items: [
      { id: "1", description: "Soporte técnico mensual", quantity: 3, unitPrice: 8000, total: 24000 },
      { id: "2", description: "Actualización de seguridad", quantity: 1, unitPrice: 1000, total: 1000 }
    ]
  },
  {
    id: "5",
    number: "INV-2024-005",
    client: "Innovation Co",
    clientEmail: "factura@innovation.com",
    issueDate: "2024-01-18",
    dueDate: "2024-02-17",
    amount: 75000,
    tax: 12000,
    total: 87000,
    status: "borrador",
    paymentMethod: "",
    description: "Sistema de gestión de inventario",
    items: [
      { id: "1", description: "Desarrollo del sistema", quantity: 1, unitPrice: 60000, total: 60000 },
      { id: "2", description: "Capacitación usuarios", quantity: 5, unitPrice: 3000, total: 15000 }
    ]
  }
];

export function Invoicing() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || filterStatus === "" || invoice.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Invoice['status']) => {
    switch (status) {
      case 'borrador': return 'outline';
      case 'enviada': return 'secondary';
      case 'vista': return 'default';
      case 'pagada': return 'default';
      case 'vencida': return 'destructive';
      case 'cancelada': return 'destructive';
    }
  };

  const getStatusIcon = (status: Invoice['status']) => {
    switch (status) {
      case 'borrador': return Edit;
      case 'enviada': return Send;
      case 'vista': return Eye;
      case 'pagada': return CheckCircle;
      case 'vencida': return AlertTriangle;
      case 'cancelada': return AlertTriangle;
    }
  };

  const totalInvoices = invoices.length;
  const pendingInvoices = invoices.filter(i => ['enviada', 'vista'].includes(i.status)).length;
  const paidInvoices = invoices.filter(i => i.status === 'pagada').length;
  const overdueInvoices = invoices.filter(i => i.status === 'vencida').length;
  const totalAmount = invoices.reduce((sum, i) => sum + i.total, 0);
  const paidAmount = invoices.filter(i => i.status === 'pagada').reduce((sum, i) => sum + i.total, 0);
  const pendingAmount = invoices.filter(i => ['enviada', 'vista', 'vencida'].includes(i.status)).reduce((sum, i) => sum + i.total, 0);

  const statusLabels = {
    'borrador': 'Borrador',
    'enviada': 'Enviada',
    'vista': 'Vista',
    'pagada': 'Pagada',
    'vencida': 'Vencida',
    'cancelada': 'Cancelada'
  };

  return (
    <div className="space-y-6">
      {/* Header con métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Facturas</p>
                <p className="text-lg font-semibold">{totalInvoices}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pendientes</p>
                <p className="text-lg font-semibold">{pendingInvoices}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pagadas</p>
                <p className="text-lg font-semibold">{paidInvoices}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Vencidas</p>
                <p className="text-lg font-semibold">{overdueInvoices}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen financiero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Facturado</p>
                <p className="text-xl font-semibold">${totalAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Cobrado</p>
                <p className="text-xl font-semibold">${paidAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Por Cobrar</p>
                <p className="text-xl font-semibold">${pendingAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de facturas */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Gestión de Facturas</CardTitle>
              <CardDescription>Administra tus facturas y pagos</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Factura
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Nueva Factura</DialogTitle>
                  <DialogDescription>
                    Crea una nueva factura para tu cliente
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="client" className="text-right">
                      Cliente
                    </Label>
                    <Input id="client" placeholder="Nombre del cliente" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                      Email
                    </Label>
                    <Input id="email" type="email" placeholder="email@cliente.com" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">
                      Descripción
                    </Label>
                    <Input id="description" placeholder="Descripción del servicio" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="amount" className="text-right">
                      Monto
                    </Label>
                    <Input id="amount" type="number" placeholder="0.00" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="dueDate" className="text-right">
                      Vencimiento
                    </Label>
                    <Input id="dueDate" type="date" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="status" className="text-right">
                      Estado
                    </Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecciona estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="borrador">Borrador</SelectItem>
                        <SelectItem value="enviada">Enviada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Crear Factura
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
                placeholder="Buscar por número, cliente o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Todos los estados" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tabla */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Factura</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Fechas</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Pago</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => {
                  const StatusIcon = getStatusIcon(invoice.status);
                  
                  return (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{invoice.number}</p>
                          <p className="text-sm text-muted-foreground">{invoice.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{invoice.client}</p>
                          <p className="text-sm text-muted-foreground">{invoice.clientEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="text-sm">
                            <span className="text-muted-foreground">Emitida:</span> {invoice.issueDate}
                          </p>
                          <p className="text-sm">
                            <span className="text-muted-foreground">Vence:</span> {invoice.dueDate}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">${invoice.total.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">
                            Base: ${invoice.amount.toLocaleString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(invoice.status)} className="capitalize">
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusLabels[invoice.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {invoice.paymentDate ? (
                          <div>
                            <p className="text-sm font-medium text-green-600">
                              {invoice.paymentMethod}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {invoice.paymentDate}
                            </p>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">Pendiente</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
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