import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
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
  Cell,
  AreaChart,
  Area
} from "recharts";
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Target,
  Filter,
  FileBarChart
} from "lucide-react";

const salesData = [
  { month: "Jul", ventas: 145000, objetivo: 150000, clientes: 35 },
  { month: "Ago", ventas: 165000, objetivo: 160000, clientes: 42 },
  { month: "Sep", ventas: 185000, objetivo: 170000, clientes: 38 },
  { month: "Oct", ventas: 195000, objetivo: 180000, clientes: 45 },
  { month: "Nov", ventas: 210000, objetivo: 200000, clientes: 48 },
  { month: "Dic", ventas: 225000, objetivo: 220000, clientes: 52 },
  { month: "Ene", ventas: 245000, objetivo: 240000, clientes: 55 }
];

const productSalesData = [
  { producto: "ERP Básico", ventas: 45, ingresos: 675000 },
  { producto: "ERP Pro", ventas: 32, ingresos: 896000 },
  { producto: "Consultoría", ventas: 28, ingresos: 420000 },
  { producto: "Soporte", ventas: 65, ingresos: 195000 },
  { producto: "Capacitación", ventas: 18, ingresos: 180000 }
];

const customerSegmentData = [
  { name: "Grandes Empresas", value: 35, color: "#8884d8", ingresos: 1250000 },
  { name: "Medianas Empresas", value: 40, color: "#82ca9d", ingresos: 980000 },
  { name: "Pequeñas Empresas", value: 25, color: "#ffc658", ingresos: 520000 }
];

const conversionData = [
  { etapa: "Prospectos", cantidad: 125, conversion: 100 },
  { etapa: "Calificados", cantidad: 89, conversion: 71 },
  { etapa: "Propuestas", cantidad: 56, conversion: 45 },
  { etapa: "Negociación", cantidad: 34, conversion: 27 },
  { etapa: "Cerrados", cantidad: 23, conversion: 18 }
];

const inventoryData = [
  { categoria: "Electrónicos", stock: 125, valoracion: 850000, rotacion: 4.2 },
  { categoria: "Accesorios", stock: 89, valoracion: 185000, rotacion: 6.8 },
  { categoria: "Software", stock: 45, valoracion: 425000, rotacion: 2.1 },
  { categoria: "Servicios", stock: 0, valoracion: 0, rotacion: 0 }
];

const financialData = [
  { mes: "Jul", ingresos: 185000, gastos: 145000, margen: 21.6 },
  { mes: "Ago", ingresos: 195000, gastos: 152000, margen: 22.1 },
  { mes: "Sep", ingresos: 210000, gastos: 165000, margen: 21.4 },
  { mes: "Oct", ingresos: 225000, gastos: 175000, margen: 22.2 },
  { mes: "Nov", ingresos: 240000, gastos: 185000, margen: 22.9 },
  { mes: "Dic", ingresos: 255000, gastos: 195000, margen: 23.5 },
  { mes: "Ene", ingresos: 270000, gastos: 205000, margen: 24.1 }
];

export function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("ultimo-mes");
  const [selectedReport, setSelectedReport] = useState("ventas");

  const currentMonth = financialData[financialData.length - 1];
  const previousMonth = financialData[financialData.length - 2];
  const salesGrowth = ((currentMonth.ingresos - previousMonth.ingresos) / previousMonth.ingresos * 100);
  const marginGrowth = currentMonth.margen - previousMonth.margen;

  const totalRevenue = salesData.reduce((sum, item) => sum + item.ventas, 0);
  const totalCustomers = customerSegmentData.reduce((sum, item) => sum + item.value, 0);
  const avgOrderValue = totalRevenue / salesData.reduce((sum, item) => sum + item.clientes, 0);
  const conversionRate = (conversionData[conversionData.length - 1].cantidad / conversionData[0].cantidad * 100);

  return (
    <div className="space-y-6">
      {/* Header con controles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Reportes y Análisis</h2>
          <p className="text-muted-foreground">Insights detallados del rendimiento de tu negocio</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ultima-semana">Última semana</SelectItem>
              <SelectItem value="ultimo-mes">Último mes</SelectItem>
              <SelectItem value="ultimo-trimestre">Último trimestre</SelectItem>
              <SelectItem value="ultimo-año">Último año</SelectItem>
              <SelectItem value="personalizado">Personalizado</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Ingresos Totales</p>
                <p className="text-lg font-semibold">${currentMonth.ingresos.toLocaleString()}</p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +{salesGrowth.toFixed(1)}% vs mes anterior
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Margen de Ganancia</p>
                <p className="text-lg font-semibold">{currentMonth.margen.toFixed(1)}%</p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +{marginGrowth.toFixed(1)}% vs mes anterior
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Valor Promedio Orden</p>
                <p className="text-lg font-semibold">${avgOrderValue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Por transacción</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tasa de Conversión</p>
                <p className="text-lg font-semibold">{conversionRate.toFixed(1)}%</p>
                <p className="text-xs text-muted-foreground">Prospectos a ventas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pestañas de reportes */}
      <Tabs value={selectedReport} onValueChange={setSelectedReport} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="ventas">Ventas</TabsTrigger>
          <TabsTrigger value="clientes">Clientes</TabsTrigger>
          <TabsTrigger value="productos">Productos</TabsTrigger>
          <TabsTrigger value="inventario">Inventario</TabsTrigger>
          <TabsTrigger value="financiero">Financiero</TabsTrigger>
        </TabsList>

        <TabsContent value="ventas" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tendencia de Ventas</CardTitle>
                <CardDescription>Ventas vs objetivos últimos 7 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                      <Line 
                        type="monotone" 
                        dataKey="ventas" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        name="Ventas Reales"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="objetivo" 
                        stroke="#94a3b8" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Objetivo"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Embudo de Conversión</CardTitle>
                <CardDescription>Pipeline de ventas y tasas de conversión</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conversionData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="etapa" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="cantidad" fill="hsl(var(--primary))" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clientes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Segmentación de Clientes</CardTitle>
                <CardDescription>Distribución por tamaño de empresa</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={customerSegmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {customerSegmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ingresos por Segmento</CardTitle>
                <CardDescription>Contribución de ingresos por tipo de cliente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerSegmentData.map((segment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: segment.color }}
                        />
                        <div>
                          <p className="font-medium">{segment.name}</p>
                          <p className="text-sm text-muted-foreground">{segment.value}% de clientes</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${segment.ingresos.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Ingresos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="productos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rendimiento de Productos</CardTitle>
              <CardDescription>Ventas e ingresos por producto</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productSalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="producto" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="ventas" fill="#8884d8" name="Unidades Vendidas" />
                    <Bar yAxisId="right" dataKey="ingresos" fill="#82ca9d" name="Ingresos ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventario" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Inventario</CardTitle>
              <CardDescription>Stock, valoración y rotación por categoría</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryData.map((item, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.categoria}</p>
                      <p className="text-sm text-muted-foreground">Categoría</p>
                    </div>
                    <div>
                      <p className="font-medium">{item.stock}</p>
                      <p className="text-sm text-muted-foreground">Unidades en stock</p>
                    </div>
                    <div>
                      <p className="font-medium">${item.valoracion.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Valoración total</p>
                    </div>
                    <div>
                      <p className="font-medium">{item.rotacion}x</p>
                      <p className="text-sm text-muted-foreground">Rotación anual</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financiero" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tendencia Financiera</CardTitle>
                <CardDescription>Ingresos vs gastos últimos 7 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={financialData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                      <Area 
                        type="monotone" 
                        dataKey="ingresos" 
                        stackId="1"
                        stroke="#22c55e" 
                        fill="#22c55e"
                        fillOpacity={0.6}
                        name="Ingresos"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="gastos" 
                        stackId="2"
                        stroke="#ef4444" 
                        fill="#ef4444"
                        fillOpacity={0.6}
                        name="Gastos"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Evolución del Margen</CardTitle>
                <CardDescription>Porcentaje de margen de ganancia mensual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={financialData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Line 
                        type="monotone" 
                        dataKey="margen" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        name="Margen %"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Reportes predefinidos */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Predefinidos</CardTitle>
          <CardDescription>Descarga reportes listos para usar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Reporte de Ventas Mensual", description: "Análisis completo de ventas del mes", icon: BarChart3 },
              { name: "Estado Financiero", description: "Balance general y estado de resultados", icon: DollarSign },
              { name: "Análisis de Clientes", description: "Segmentación y comportamiento de clientes", icon: Users },
              { name: "Inventario Valorizado", description: "Stock actual y valoración por categorías", icon: Package },
              { name: "Rendimiento de Productos", description: "Top productos y análisis de rentabilidad", icon: Target },
              { name: "Flujo de Efectivo", description: "Proyección y análisis de flujo de caja", icon: TrendingUp }
            ].map((report, index) => (
              <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                <div className="flex items-start gap-3">
                  <report.icon className="h-8 w-8 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="font-medium">{report.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                    <Button variant="outline" size="sm" className="mt-3">
                      <Download className="h-3 w-3 mr-1" />
                      Descargar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}