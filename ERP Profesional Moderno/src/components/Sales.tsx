import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  ShoppingCart,
  Target,
  TrendingUp,
  Calendar,
  DollarSign,
  User,
  Building,
  Package,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  FileText,
  Download,
  MessageSquare,
  Upload,
  Save,
  X,
  Check
} from "lucide-react";

interface Product {
  id: string;
  supplier: string;
  name: string;
  quantity: number;
  unitPrice: number;
  status: 'pendiente' | 'proceso' | 'listo' | 'entregado';
  needsChange: boolean;
}

interface Payment {
  id: string;
  method: 'efectivo' | 'mercado_pago' | 'transferencia' | 'usd' | 'usdt';
  amount: number;
  exchangeRate?: number;
  date: string;
}

interface Order {
  id: string;
  orderNumber: string;
  client: {
    name: string;
    phone: string;
    email: string;
    dni: string;
    address: string;
  };
  orderDetails: {
    invoiceType: 'A' | 'B' | 'C';
    issueDate: string;
    salesOrigin: 'tienda' | 'online' | 'telefono' | 'referido';
    salesperson: string;
    shippingMethod: 'retiro' | 'envio' | 'correo';
    shippingCost: number;
    observations: string;
  };
  products: Product[];
  payments: Payment[];
  status: 'pendiente' | 'proceso' | 'listo' | 'entregado' | 'cancelado';
  createdDate: string;
  lastModified: string;
  hasInvoice: boolean;
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "PED-001",
    client: {
      name: "Juan Pérez",
      phone: "+54-11-1234-5678",
      email: "juan@email.com",
      dni: "12345678",
      address: "Av. Corrientes 1234, CABA"
    },
    orderDetails: {
      invoiceType: 'B',
      issueDate: "2024-01-15",
      salesOrigin: 'tienda',
      salesperson: "María García",
      shippingMethod: 'retiro',
      shippingCost: 0,
      observations: "Cliente prefiere retirar por la tarde"
    },
    products: [
      { id: "p1", supplier: "TechCorp", name: "Laptop HP 15", quantity: 1, unitPrice: 85000, status: 'listo', needsChange: false },
      { id: "p2", supplier: "AccessoriosPro", name: "Mouse Logitech", quantity: 2, unitPrice: 1500, status: 'entregado', needsChange: false }
    ],
    payments: [
      { id: "pay1", method: 'transferencia', amount: 50000, date: "2024-01-15" },
      { id: "pay2", method: 'efectivo', amount: 38000, date: "2024-01-15" }
    ],
    status: 'listo',
    createdDate: "2024-01-15",
    lastModified: "2024-01-16",
    hasInvoice: true
  },
  {
    id: "2",
    orderNumber: "PED-002",
    client: {
      name: "Ana López",
      phone: "+54-11-9876-5432",
      email: "ana@email.com",
      dni: "87654321",
      address: "Belgrano 567, San Isidro"
    },
    orderDetails: {
      invoiceType: 'A',
      issueDate: "2024-01-14",
      salesOrigin: 'online',
      salesperson: "Carlos Mendoza",
      shippingMethod: 'envio',
      shippingCost: 2500,
      observations: "Envío urgente"
    },
    products: [
      { id: "p3", supplier: "ElectroMax", name: "Tablet Samsung", quantity: 1, unitPrice: 65000, status: 'proceso', needsChange: false },
      { id: "p4", supplier: "AccessoriosPro", name: "Funda protectora", quantity: 1, unitPrice: 2800, status: 'pendiente', needsChange: true }
    ],
    payments: [
      { id: "pay3", method: 'mercado_pago', amount: 70300, date: "2024-01-14" }
    ],
    status: 'proceso',
    createdDate: "2024-01-14",
    lastModified: "2024-01-15",
    hasInvoice: false
  }
];

export function Sales() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [activeTab, setActiveTab] = useState("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPeriod, setFilterPeriod] = useState<string>("all");
  const [editingOrder, setEditingOrder] = useState<string | null>(null);

  // Nuevo pedido - Estado del formulario
  const [newOrder, setNewOrder] = useState({
    client: { name: "", phone: "", email: "", dni: "", address: "" },
    orderDetails: {
      invoiceType: 'B' as 'A' | 'B' | 'C',
      issueDate: new Date().toISOString().split('T')[0],
      salesOrigin: 'tienda' as 'tienda' | 'online' | 'telefono' | 'referido',
      salesperson: "María García",
      shippingMethod: 'retiro' as 'retiro' | 'envio' | 'correo',
      shippingCost: 0,
      observations: ""
    },
    products: [] as Omit<Product, 'id'>[],
    payments: [] as Omit<Payment, 'id'>[]
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const calculateOrderTotal = (products: Product[], shippingCost: number = 0) => {
    const subtotal = products.reduce((sum, product) => sum + (product.quantity * product.unitPrice), 0);
    return subtotal + shippingCost;
  };

  const calculatePaymentsTotal = (payments: Payment[]) => {
    return payments.reduce((sum, payment) => {
      if (payment.method === 'usd' || payment.method === 'usdt') {
        return sum + (payment.amount * (payment.exchangeRate || 1));
      }
      return sum + payment.amount;
    }, 0);
  };

  const addProduct = () => {
    setNewOrder(prev => ({
      ...prev,
      products: [...prev.products, {
        supplier: "",
        name: "",
        quantity: 1,
        unitPrice: 0,
        status: 'pendiente',
        needsChange: false
      }]
    }));
  };

  const addPayment = () => {
    setNewOrder(prev => ({
      ...prev,
      payments: [...prev.payments, {
        method: 'efectivo',
        amount: 0,
        date: new Date().toISOString().split('T')[0]
      }]
    }));
  };

  const removeProduct = (index: number) => {
    setNewOrder(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }));
  };

  const removePayment = (index: number) => {
    setNewOrder(prev => ({
      ...prev,
      payments: prev.payments.filter((_, i) => i !== index)
    }));
  };

  const updateProduct = (index: number, field: string, value: any) => {
    setNewOrder(prev => ({
      ...prev,
      products: prev.products.map((product, i) => 
        i === index ? { ...product, [field]: value } : product
      )
    }));
  };

  const updatePayment = (index: number, field: string, value: any) => {
    setNewOrder(prev => ({
      ...prev,
      payments: prev.payments.map((payment, i) => 
        i === index ? { ...payment, [field]: value } : payment
      )
    }));
  };

  const handleSubmitOrder = () => {
    if (!newOrder.client.name || newOrder.products.length === 0) {
      alert("Por favor completa el nombre del cliente y agrega al menos un producto");
      return;
    }

    const order: Order = {
      id: Date.now().toString(),
      orderNumber: `PED-${String(orders.length + 1).padStart(3, '0')}`,
      client: newOrder.client,
      orderDetails: newOrder.orderDetails,
      products: newOrder.products.map((p, i) => ({ ...p, id: `p${Date.now()}-${i}` })),
      payments: newOrder.payments.map((p, i) => ({ ...p, id: `pay${Date.now()}-${i}` })),
      status: 'pendiente',
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      hasInvoice: false
    };

    setOrders(prev => [order, ...prev]);
    
    // Resetear formulario
    setNewOrder({
      client: { name: "", phone: "", email: "", dni: "", address: "" },
      orderDetails: {
        invoiceType: 'B',
        issueDate: new Date().toISOString().split('T')[0],
        salesOrigin: 'tienda',
        salesperson: "María García",
        shippingMethod: 'retiro',
        shippingCost: 0,
        observations: ""
      },
      products: [],
      payments: []
    });

    setActiveTab("list");
    alert("Pedido creado exitosamente");
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.client.phone.includes(searchTerm);
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pendiente': return 'outline';
      case 'proceso': return 'secondary';
      case 'listo': return 'default';
      case 'entregado': return 'default';
      case 'cancelado': return 'destructive';
    }
  };

  const getProductStatusColor = (status: Product['status']) => {
    switch (status) {
      case 'pendiente': return 'outline';
      case 'proceso': return 'secondary';
      case 'listo': return 'default';
      case 'entregado': return 'default';
    }
  };

  const currentTotal = calculateOrderTotal(
    newOrder.products.map((p, i) => ({ ...p, id: i.toString() })),
    newOrder.orderDetails.shippingCost
  );
  const currentPaid = calculatePaymentsTotal(
    newOrder.payments.map((p, i) => ({ ...p, id: i.toString() }))
  );

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pendiente').length;
  const readyOrders = orders.filter(o => o.status === 'listo').length;
  const totalSales = orders.reduce((sum, order) => 
    sum + calculateOrderTotal(order.products, order.orderDetails.shippingCost), 0
  );

  return (
    <div className="space-y-6">
      {/* Header con métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Pedidos</p>
                <p className="text-lg font-semibold">{totalOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pendientes</p>
                <p className="text-lg font-semibold">{pendingOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Listos</p>
                <p className="text-lg font-semibold">{readyOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Ventas</p>
                <p className="text-lg font-semibold">{formatCurrency(totalSales)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pestañas principales */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">Lista de Pedidos</TabsTrigger>
          <TabsTrigger value="new">Nuevo Pedido</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Crear Nuevo Pedido</CardTitle>
              <CardDescription>Completa la información del cliente y los productos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Información del cliente */}
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Información del Cliente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clientName">Nombre completo</Label>
                    <Input
                      id="clientName"
                      value={newOrder.client.name}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        client: { ...prev.client, name: e.target.value }
                      }))}
                      placeholder="Nombre del cliente"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientPhone">Teléfono</Label>
                    <Input
                      id="clientPhone"
                      value={newOrder.client.phone}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        client: { ...prev.client, phone: e.target.value }
                      }))}
                      placeholder="+54-11-1234-5678"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientEmail">Email</Label>
                    <Input
                      id="clientEmail"
                      type="email"
                      value={newOrder.client.email}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        client: { ...prev.client, email: e.target.value }
                      }))}
                      placeholder="email@cliente.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientDni">DNI/CUIT</Label>
                    <Input
                      id="clientDni"
                      value={newOrder.client.dni}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        client: { ...prev.client, dni: e.target.value }
                      }))}
                      placeholder="12345678"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="clientAddress">Dirección</Label>
                    <Input
                      id="clientAddress"
                      value={newOrder.client.address}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        client: { ...prev.client, address: e.target.value }
                      }))}
                      placeholder="Dirección completa"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Detalles del pedido */}
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Detalles del Pedido
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="invoiceType">Tipo de Factura</Label>
                    <Select 
                      value={newOrder.orderDetails.invoiceType} 
                      onValueChange={(value: 'A' | 'B' | 'C') => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, invoiceType: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A">Factura A</SelectItem>
                        <SelectItem value="B">Factura B</SelectItem>
                        <SelectItem value="C">Factura C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="salesOrigin">Origen de Venta</Label>
                    <Select 
                      value={newOrder.orderDetails.salesOrigin}
                      onValueChange={(value: any) => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, salesOrigin: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tienda">Tienda</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="telefono">Teléfono</SelectItem>
                        <SelectItem value="referido">Referido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="salesperson">Vendedor</Label>
                    <Select 
                      value={newOrder.orderDetails.salesperson}
                      onValueChange={(value) => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, salesperson: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="María García">María García</SelectItem>
                        <SelectItem value="Carlos Mendoza">Carlos Mendoza</SelectItem>
                        <SelectItem value="Ana López">Ana López</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="shippingMethod">Forma de Envío</Label>
                    <Select 
                      value={newOrder.orderDetails.shippingMethod}
                      onValueChange={(value: any) => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, shippingMethod: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="retiro">Retiro en tienda</SelectItem>
                        <SelectItem value="envio">Envío a domicilio</SelectItem>
                        <SelectItem value="correo">Correo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="shippingCost">Costo de Envío</Label>
                    <Input
                      id="shippingCost"
                      type="number"
                      value={newOrder.orderDetails.shippingCost}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, shippingCost: Number(e.target.value) }
                      }))}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="issueDate">Fecha de Emisión</Label>
                    <Input
                      id="issueDate"
                      type="date"
                      value={newOrder.orderDetails.issueDate}
                      onChange={(e) => setNewOrder(prev => ({
                        ...prev,
                        orderDetails: { ...prev.orderDetails, issueDate: e.target.value }
                      }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="observations">Observaciones</Label>
                  <Textarea
                    id="observations"
                    value={newOrder.orderDetails.observations}
                    onChange={(e) => setNewOrder(prev => ({
                      ...prev,
                      orderDetails: { ...prev.orderDetails, observations: e.target.value }
                    }))}
                    placeholder="Observaciones adicionales..."
                  />
                </div>
              </div>

              <Separator />

              {/* Productos */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    Productos
                  </h3>
                  <Button onClick={addProduct} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Producto
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {newOrder.products.map((product, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <Label>Proveedor</Label>
                          <Input
                            value={product.supplier}
                            onChange={(e) => updateProduct(index, 'supplier', e.target.value)}
                            placeholder="Nombre del proveedor"
                          />
                        </div>
                        <div>
                          <Label>Producto</Label>
                          <Input
                            value={product.name}
                            onChange={(e) => updateProduct(index, 'name', e.target.value)}
                            placeholder="Nombre del producto"
                          />
                        </div>
                        <div>
                          <Label>Cantidad</Label>
                          <Input
                            type="number"
                            value={product.quantity}
                            onChange={(e) => updateProduct(index, 'quantity', Number(e.target.value))}
                            min="1"
                          />
                        </div>
                        <div>
                          <Label>Precio Unitario</Label>
                          <Input
                            type="number"
                            value={product.unitPrice}
                            onChange={(e) => updateProduct(index, 'unitPrice', Number(e.target.value))}
                            placeholder="0"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div>
                            <Label>Estado</Label>
                            <Select 
                              value={product.status}
                              onValueChange={(value: any) => updateProduct(index, 'status', value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pendiente">Pendiente</SelectItem>
                                <SelectItem value="proceso">En proceso</SelectItem>
                                <SelectItem value="listo">Listo</SelectItem>
                                <SelectItem value="entregado">Entregado</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="text-sm">
                            <strong>Total: {formatCurrency(product.quantity * product.unitPrice)}</strong>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeProduct(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Pagos */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Pagos
                  </h3>
                  <Button onClick={addPayment} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Pago
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {newOrder.payments.map((payment, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <Label>Forma de Pago</Label>
                          <Select 
                            value={payment.method}
                            onValueChange={(value: any) => updatePayment(index, 'method', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="efectivo">Efectivo</SelectItem>
                              <SelectItem value="mercado_pago">Mercado Pago</SelectItem>
                              <SelectItem value="transferencia">Transferencia</SelectItem>
                              <SelectItem value="usd">USD</SelectItem>
                              <SelectItem value="usdt">USDT</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Monto</Label>
                          <Input
                            type="number"
                            value={payment.amount}
                            onChange={(e) => updatePayment(index, 'amount', Number(e.target.value))}
                            placeholder="0"
                          />
                        </div>
                        {(payment.method === 'usd' || payment.method === 'usdt') && (
                          <div>
                            <Label>Tipo de Cambio</Label>
                            <Input
                              type="number"
                              value={payment.exchangeRate || 1}
                              onChange={(e) => updatePayment(index, 'exchangeRate', Number(e.target.value))}
                              placeholder="1"
                            />
                          </div>
                        )}
                        <div className="flex items-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removePayment(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totales */}
              <div className="bg-muted p-4 rounded-lg">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Venta</p>
                    <p className="text-lg font-semibold">{formatCurrency(currentTotal)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Abonado</p>
                    <p className="text-lg font-semibold text-green-600">{formatCurrency(currentPaid)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Debe</p>
                    <p className={`text-lg font-semibold ${currentTotal - currentPaid > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {formatCurrency(currentTotal - currentPaid)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setActiveTab("list")}>
                  Cancelar
                </Button>
                <Button onClick={handleSubmitOrder}>
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Pedido
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          {/* Filtros */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por número, cliente o teléfono..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="proceso">En proceso</SelectItem>
                    <SelectItem value="listo">Listo</SelectItem>
                    <SelectItem value="entregado">Entregado</SelectItem>
                    <SelectItem value="cancelado">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Lista de pedidos */}
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const orderTotal = calculateOrderTotal(order.products, order.orderDetails.shippingCost);
              const totalPaid = calculatePaymentsTotal(order.payments);
              const balance = orderTotal - totalPaid;
              
              return (
                <Card key={order.id} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div>
                          <CardTitle className="text-lg">Pedido N° {order.orderNumber}</CardTitle>
                          <Badge variant={getStatusColor(order.status)} className="mt-2">
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Constancia
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Avisar Listo
                        </Button>
                        {editingOrder === order.id ? (
                          <>
                            <Button variant="outline" size="sm" onClick={() => setEditingOrder(null)}>
                              <X className="h-4 w-4 mr-2" />
                              Cancelar
                            </Button>
                            <Button size="sm" onClick={() => setEditingOrder(null)}>
                              <Check className="h-4 w-4 mr-2" />
                              Guardar
                            </Button>
                          </>
                        ) : (
                          <Button variant="outline" size="sm" onClick={() => setEditingOrder(order.id)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Editar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Información del cliente y pedido */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Información del Cliente
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="h-3 w-3 text-muted-foreground" />
                            <span>{order.client.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span>{order.client.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span>{order.client.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span>{order.client.address}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Detalles del Pedido
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Vendedor:</span>
                            <span>{order.orderDetails.salesperson}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Tipo factura:</span>
                            <span>{order.orderDetails.invoiceType}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Envío:</span>
                            <span>{order.orderDetails.shippingMethod}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Costo envío:</span>
                            <span>{formatCurrency(order.orderDetails.shippingCost)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Fecha:</span>
                            <span>{order.orderDetails.issueDate}</span>
                          </div>
                        </div>
                        {order.orderDetails.observations && (
                          <div className="mt-2">
                            <span className="text-sm text-muted-foreground">Observaciones: </span>
                            <span className="text-sm">{order.orderDetails.observations}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Tabla de productos */}
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        Productos
                      </h4>
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-muted px-4 py-2 grid grid-cols-6 gap-4 text-sm font-medium">
                          <span>Proveedor</span>
                          <span>Producto</span>
                          <span>Cant.</span>
                          <span>Precio Unit.</span>
                          <span>Estado</span>
                          <span>Total</span>
                        </div>
                        {order.products.map((product) => (
                          <div key={product.id} className="px-4 py-3 grid grid-cols-6 gap-4 text-sm border-t">
                            <span className="font-medium">{product.supplier}</span>
                            <span>{product.name}</span>
                            <span>{product.quantity}</span>
                            <span>{formatCurrency(product.unitPrice)}</span>
                            <Badge variant={getProductStatusColor(product.status)} className="w-fit">
                              {product.status}
                            </Badge>
                            <span className="font-medium">{formatCurrency(product.quantity * product.unitPrice)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tabla de pagos */}
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Pagos
                      </h4>
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-muted px-4 py-2 grid grid-cols-4 gap-4 text-sm font-medium">
                          <span>Forma de Pago</span>
                          <span>Monto</span>
                          <span>Tipo Cambio</span>
                          <span>Fecha</span>
                        </div>
                        {order.payments.map((payment) => (
                          <div key={payment.id} className="px-4 py-3 grid grid-cols-4 gap-4 text-sm border-t">
                            <span className="capitalize">{payment.method.replace('_', ' ')}</span>
                            <span>{formatCurrency(payment.amount)}</span>
                            <span>{payment.exchangeRate ? `${payment.exchangeRate}` : '-'}</span>
                            <span>{payment.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Totales */}
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Venta</p>
                          <p className="font-semibold">{formatCurrency(orderTotal)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total Abonado</p>
                          <p className="font-semibold text-green-600">{formatCurrency(totalPaid)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Debe</p>
                          <p className={`font-semibold ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {formatCurrency(balance)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Información adicional */}
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>Última modificación: {order.lastModified}</span>
                      <div className="flex gap-2">
                        {order.hasInvoice ? (
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Descargar FC
                          </Button>
                        ) : (
                          <Button variant="outline" size="sm">
                            <Upload className="h-4 w-4 mr-2" />
                            Subir Factura
                          </Button>
                        )}
                        {editingOrder === order.id && (
                          <Button variant="destructive" size="sm">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Eliminar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}