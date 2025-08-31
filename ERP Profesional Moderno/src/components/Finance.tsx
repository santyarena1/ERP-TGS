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
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  CreditCard,
  Wallet,
  PiggyBank,
  Target,
  ArrowUpCircle,
  ArrowDownCircle
} from "lucide-react";

interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'ingreso' | 'gasto';
  amount: number;
  account: string;
  reference: string;
  status: 'completado' | 'pendiente' | 'cancelado';
}

interface Account {
  id: string;
  name: string;
  type: 'banco' | 'efectivo' | 'inversion';
  balance: number;
  currency: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2024-01-15",
    description: "Pago factura INV-2024-001",
    category: "Ventas",
    type: "ingreso",
    amount: 98600,
    account: "Banco Principal",
    reference: "INV-2024-001",
    status: "completado"
  },
  {
    id: "2",
    date: "2024-01-14",
    description: "Pago nómina enero",
    category: "Recursos Humanos",
    type: "gasto",
    amount: 125000,
    account: "Banco Principal",
    reference: "NOM-ENE-2024",
    status: "completado"
  },
  {
    id: "3",
    date: "2024-01-13",
    description: "Compra equipo de oficina",
    category: "Oficina",
    type: "gasto",
    amount: 15000,
    account: "Tarjeta Corporativa",
    reference: "COMP-001",
    status: "completado"
  },
  {
    id: "4",
    date: "2024-01-12",
    description: "Pago proveedor Tech Solutions",
    category: "Proveedores",
    type: "gasto",
    amount: 45000,
    account: "Banco Principal",
    reference: "PROV-TS-001",
    status: "completado"
  },
  {
    id: "5",
    date: "2024-01-11",
    description: "Servicios de hosting",
    category: "Tecnología",
    type: "gasto",
    amount: 2500,
    account: "Tarjeta Corporativa",
    reference: "HOST-ENE",
    status: "completado"
  },
  {
    id: "6",
    date: "2024-01-10",
    description: "Anticipo proyecto ABC Corp",
    category: "Ventas",
    type: "ingreso",
    amount: 50000,
    account: "Banco Principal",
    reference: "ANT-ABC-001",
    status: "completado"
  },
  {
    id: "7",
    date: "2024-01-09",
    description: "Pago renta oficina",
    category: "Oficina",
    type: "gasto",
    amount: 25000,
    account: "Banco Principal",
    reference: "RENT-ENE",
    status: "completado"
  }
];

const mockAccounts: Account[] = [
  { id: "1", name: "Banco Principal", type: "banco", balance: 485750, currency: "MXN" },
  { id: "2", name: "Cuenta Ahorros", type: "banco", balance: 150000, currency: "MXN" },
  { id: "3", name: "Tarjeta Corporativa", type: "banco", balance: -17500, currency: "MXN" },
  { id: "4", name: "Caja Chica", type: "efectivo", balance: 5000, currency: "MXN" }
];

const cashFlowData = [
  { month: "Ago", ingresos: 180000, gastos: 135000, flujo: 45000 },
  { month: "Sep", ingresos: 195000, gastos: 142000, flujo: 53000 },
  { month: "Oct", ingresos: 210000, gastos: 158000, flujo: 52000 },
  { month: "Nov", ingresos: 225000, gastos: 165000, flujo: 60000 },
  { month: "Dic", ingresos: 240000, gastos: 175000, flujo: 65000 },
  { month: "Ene", ingresos: 255000, gastos: 185000, flujo: 70000 }
];

const expensesData = [
  { name: "Nómina", value: 45, color: "#8884d8" },
  { name: "Proveedores", value: 25, color: "#82ca9d" },
  { name: "Oficina", value: 15, color: "#ffc658" },
  { name: "Tecnología", value: 8, color: "#ff7300" },
  { name: "Marketing", value: 7, color: "#00ff00" }
];

export function Finance() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [accounts, setAccounts] = useState<Account[]>(mockAccounts);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || filterType === "" || transaction.type === filterType;
    const matchesCategory = filterCategory === "all" || filterCategory === "" || transaction.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const getTypeColor = (type: Transaction['type']) => {
    return type === 'ingreso' ? 'default' : 'destructive';
  };

  const getTypeIcon = (type: Transaction['type']) => {
    return type === 'ingreso' ? ArrowUpCircle : ArrowDownCircle;
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completado': return 'default';
      case 'pendiente': return 'secondary';
      case 'cancelado': return 'destructive';
    }
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalIncome = transactions.filter(t => t.type === 'ingreso').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'gasto').reduce((sum, t) => sum + t.amount, 0);
  const netCashFlow = totalIncome - totalExpenses;

  const categories = [...new Set(transactions.map(t => t.category))];

  return (
    <div className="space-y-6">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Balance Total</p>
                <p className="text-lg font-semibold">${totalBalance.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ArrowUpCircle className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Ingresos</p>
                <p className="text-lg font-semibold">${totalIncome.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ArrowDownCircle className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Gastos</p>
                <p className="text-lg font-semibold">${totalExpenses.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className={`h-4 w-4 ${netCashFlow >= 0 ? 'text-green-500' : 'text-red-500'}`} />
              <div>
                <p className="text-sm text-muted-foreground">Flujo Neto</p>
                <p className={`text-lg font-semibold ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${netCashFlow.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cuentas */}
      <Card>
        <CardHeader>
          <CardTitle>Estado de Cuentas</CardTitle>
          <CardDescription>Balances actuales de tus cuentas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {accounts.map((account) => (
              <div key={account.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  {account.type === 'banco' ? (
                    <CreditCard className="h-4 w-4 text-blue-500" />
                  ) : account.type === 'efectivo' ? (
                    <Wallet className="h-4 w-4 text-green-500" />
                  ) : (
                    <PiggyBank className="h-4 w-4 text-purple-500" />
                  )}
                  <h3 className="font-medium">{account.name}</h3>
                </div>
                <p className={`text-lg font-semibold ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${account.balance.toLocaleString()} {account.currency}
                </p>
                <p className="text-sm text-muted-foreground capitalize">{account.type}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de flujo de efectivo */}
        <Card>
          <CardHeader>
            <CardTitle>Flujo de Efectivo</CardTitle>
            <CardDescription>Ingresos vs gastos últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cashFlowData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                  <Line 
                    type="monotone" 
                    dataKey="ingresos" 
                    stroke="#22c55e" 
                    strokeWidth={2}
                    name="Ingresos"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="gastos" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    name="Gastos"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="flujo" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Flujo Neto"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Distribución de gastos */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Gastos</CardTitle>
            <CardDescription>Gastos por categoría este mes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expensesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {expensesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {expensesData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de transacciones */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Transacciones Recientes</CardTitle>
              <CardDescription>Historial de ingresos y gastos</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Transacción
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Nueva Transacción</DialogTitle>
                  <DialogDescription>
                    Registra una nueva transacción financiera
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                      Tipo
                    </Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecciona tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ingreso">Ingreso</SelectItem>
                        <SelectItem value="gasto">Gasto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="description" className="text-right">
                      Descripción
                    </Label>
                    <Input id="description" placeholder="Descripción de la transacción" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="amount" className="text-right">
                      Monto
                    </Label>
                    <Input id="amount" type="number" placeholder="0.00" className="col-span-3" />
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
                        <SelectItem value="Ventas">Ventas</SelectItem>
                        <SelectItem value="Recursos Humanos">Recursos Humanos</SelectItem>
                        <SelectItem value="Oficina">Oficina</SelectItem>
                        <SelectItem value="Tecnología">Tecnología</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Proveedores">Proveedores</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="account" className="text-right">
                      Cuenta
                    </Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecciona cuenta" />
                      </SelectTrigger>
                      <SelectContent>
                        {accounts.map((account) => (
                          <SelectItem key={account.id} value={account.name}>
                            {account.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">
                      Fecha
                    </Label>
                    <Input id="date" type="date" className="col-span-3" />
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
                placeholder="Buscar por descripción, categoría o referencia..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="ingreso">Ingresos</SelectItem>
                <SelectItem value="gasto">Gastos</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tabla */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Cuenta</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => {
                  const TypeIcon = getTypeIcon(transaction.type);
                  
                  return (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {transaction.date}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.reference}</p>
                        </div>
                      </TableCell>
                      <TableCell>{transaction.category}</TableCell>
                      <TableCell>
                        <Badge variant={getTypeColor(transaction.type)} className="capitalize">
                          <TypeIcon className="h-3 w-3 mr-1" />
                          {transaction.type}
                        </Badge>
                      </TableCell>
                      <TableCell className={`font-medium ${transaction.type === 'ingreso' ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.type === 'ingreso' ? '+' : '-'}${transaction.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>{transaction.account}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(transaction.status)} className="capitalize">
                          {transaction.status}
                        </Badge>
                      </TableCell>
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