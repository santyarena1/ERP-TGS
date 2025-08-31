import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2,
  Save,
  X,
  Check,
  Settings,
  Tag,
  Layers,
  CircuitBoard
} from "lucide-react";

interface Component {
  id: string;
  code: string;
  category: string;
  name: string;
  costPrice: number;
  markup: number;
  salePrice: number;
  compatibility: string[];
  lastModified: string;
}

interface Category {
  id: string;
  name: string;
  code: string;
}

interface CompatibilityTag {
  id: string;
  name: string;
}

const mockCategories: Category[] = [
  { id: "1", name: "Procesadores", code: "CPU" },
  { id: "2", name: "Tarjetas Gráficas", code: "GPU" },
  { id: "3", name: "Memoria RAM", code: "RAM" },
  { id: "4", name: "Almacenamiento", code: "STO" },
  { id: "5", name: "Placas Madre", code: "MOB" },
  { id: "6", name: "Fuentes", code: "PSU" },
  { id: "7", name: "Gabinetes", code: "CAS" }
];

const mockCompatibilityTags: CompatibilityTag[] = [
  { id: "1", name: "Gaming" },
  { id: "2", name: "Office" },
  { id: "3", name: "Workstation" },
  { id: "4", name: "Server" },
  { id: "5", name: "Budget" },
  { id: "6", name: "Premium" }
];

const mockComponents: Component[] = [
  {
    id: "1",
    code: "CPU001",
    category: "Procesadores",
    name: "Intel Core i5-12400F",
    costPrice: 38000,
    markup: 1.2,
    salePrice: 45600,
    compatibility: ["Gaming", "Office"],
    lastModified: "2024-01-15"
  },
  {
    id: "2",
    code: "GPU001",
    category: "Tarjetas Gráficas",
    name: "NVIDIA RTX 3060 12GB",
    costPrice: 72000,
    markup: 1.18,
    salePrice: 84960,
    compatibility: ["Gaming", "Workstation"],
    lastModified: "2024-01-14"
  },
  {
    id: "3",
    code: "RAM001",
    category: "Memoria RAM",
    name: "Corsair Vengeance LPX 16GB DDR4 3200MHz",
    costPrice: 15000,
    markup: 1.25,
    salePrice: 18750,
    compatibility: ["Gaming", "Office", "Workstation"],
    lastModified: "2024-01-13"
  }
];

export function Components() {
  const [components, setComponents] = useState<Component[]>(mockComponents);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [compatibilityTags, setCompatibilityTags] = useState<CompatibilityTag[]>(mockCompatibilityTags);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingComponent, setEditingComponent] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [isManagingConfig, setIsManagingConfig] = useState(false);
  
  // Estado para nuevo componente
  const [newComponent, setNewComponent] = useState({
    category: "",
    name: "",
    costPrice: 0,
    markup: 1.2,
    compatibility: [] as string[]
  });

  // Estados para gestión de configuración
  const [newCategory, setNewCategory] = useState("");
  const [newCompatibilityTag, setNewCompatibilityTag] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const generateComponentCode = (categoryName: string) => {
    const category = categories.find(c => c.name === categoryName);
    const prefix = category ? category.code : categoryName.substring(0, 3).toUpperCase();
    const timestamp = Date.now().toString().slice(-3);
    return `${prefix}${timestamp}`;
  };

  const calculateSalePrice = (cost: number, markup: number) => {
    return cost * markup;
  };

  const filteredComponents = components.filter(component =>
    component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    component.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    component.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    component.compatibility.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const startEditing = (componentId: string) => {
    setEditingComponent(componentId);
  };

  const cancelEditing = () => {
    setEditingComponent(null);
  };

  const saveComponent = (componentId: string, data: any) => {
    setComponents(prev => prev.map(comp => {
      if (comp.id === componentId) {
        const salePrice = calculateSalePrice(data.costPrice, data.markup);
        return {
          ...comp,
          ...data,
          salePrice,
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return comp;
    }));
    setEditingComponent(null);
  };

  const deleteComponent = (componentId: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este componente?")) {
      setComponents(prev => prev.filter(comp => comp.id !== componentId));
    }
  };

  const startAddingNew = () => {
    setIsAddingNew(true);
    setNewComponent({
      category: "",
      name: "",
      costPrice: 0,
      markup: 1.2,
      compatibility: []
    });
  };

  const cancelAddingNew = () => {
    setIsAddingNew(false);
  };

  const saveNewComponent = () => {
    if (!newComponent.category || !newComponent.name) {
      alert("Por favor completa la categoría y el nombre del producto");
      return;
    }

    const component: Component = {
      id: Date.now().toString(),
      code: generateComponentCode(newComponent.category),
      category: newComponent.category,
      name: newComponent.name,
      costPrice: newComponent.costPrice,
      markup: newComponent.markup,
      salePrice: calculateSalePrice(newComponent.costPrice, newComponent.markup),
      compatibility: newComponent.compatibility,
      lastModified: new Date().toISOString().split('T')[0]
    };

    setComponents(prev => [component, ...prev]);
    setIsAddingNew(false);
  };

  const updateNewComponent = (field: string, value: any) => {
    setNewComponent(prev => ({ ...prev, [field]: value }));
  };

  const toggleCompatibilityTag = (componentId: string, tag: string) => {
    setComponents(prev => prev.map(comp => {
      if (comp.id === componentId) {
        const compatibility = comp.compatibility.includes(tag)
          ? comp.compatibility.filter(t => t !== tag)
          : [...comp.compatibility, tag];
        return { ...comp, compatibility };
      }
      return comp;
    }));
  };

  const addCategory = () => {
    if (!newCategory.trim()) return;
    
    const category: Category = {
      id: Date.now().toString(),
      name: newCategory,
      code: newCategory.substring(0, 3).toUpperCase()
    };
    
    setCategories(prev => [...prev, category]);
    setNewCategory("");
  };

  const deleteCategory = (categoryId: string) => {
    if (confirm("¿Estás seguro? Esto puede afectar componentes existentes.")) {
      setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    }
  };

  const addCompatibilityTag = () => {
    if (!newCompatibilityTag.trim()) return;
    
    const tag: CompatibilityTag = {
      id: Date.now().toString(),
      name: newCompatibilityTag
    };
    
    setCompatibilityTags(prev => [...prev, tag]);
    setNewCompatibilityTag("");
  };

  const deleteCompatibilityTag = (tagId: string) => {
    if (confirm("¿Estás seguro? Esto puede afectar componentes existentes.")) {
      setCompatibilityTags(prev => prev.filter(tag => tag.id !== tagId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Componentes</h2>
          <p className="text-muted-foreground">Administra tu catálogo de componentes y precios</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isManagingConfig} onOpenChange={setIsManagingConfig}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Administrar Categorías y Etiquetas
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Gestión de Configuración</DialogTitle>
                <DialogDescription>Administra categorías y etiquetas de compatibilidad</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                {/* Categorías */}
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <Layers className="h-4 w-4" />
                    Categorías
                  </h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nueva categoría..."
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                      />
                      <Button onClick={addCategory} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {categories.map(category => (
                        <div key={category.id} className="flex items-center justify-between p-2 border rounded">
                          <div>
                            <span className="font-medium">{category.name}</span>
                            <span className="text-sm text-muted-foreground ml-2">({category.code})</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteCategory(category.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Etiquetas de Compatibilidad */}
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Etiquetas de Compatibilidad
                  </h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nueva etiqueta..."
                        value={newCompatibilityTag}
                        onChange={(e) => setNewCompatibilityTag(e.target.value)}
                      />
                      <Button onClick={addCompatibilityTag} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {compatibilityTags.map(tag => (
                        <div key={tag.id} className="flex items-center justify-between p-2 border rounded">
                          <Badge variant="secondary">{tag.name}</Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteCompatibilityTag(tag.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={startAddingNew}>
            <Plus className="h-4 w-4 mr-2" />
            Agregar Componente
          </Button>
        </div>
      </div>

      {/* Búsqueda */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por código, categoría, producto o etiquetas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabla de componentes */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead>Precio Costo</TableHead>
                  <TableHead>Mark-up</TableHead>
                  <TableHead>Precio Venta</TableHead>
                  <TableHead>Compatibilidad</TableHead>
                  <TableHead>Última Modificación</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Fila para agregar nuevo componente */}
                {isAddingNew && (
                  <TableRow className="bg-muted/50">
                    <TableCell>
                      <Badge variant="outline">AUTO</Badge>
                    </TableCell>
                    <TableCell>
                      <Select 
                        value={newComponent.category} 
                        onValueChange={(value) => updateNewComponent('category', value)}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category.id} value={category.name}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        value={newComponent.name}
                        onChange={(e) => updateNewComponent('name', e.target.value)}
                        placeholder="Nombre del producto"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={newComponent.costPrice}
                        onChange={(e) => updateNewComponent('costPrice', Number(e.target.value))}
                        placeholder="0"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        step="0.1"
                        value={newComponent.markup}
                        onChange={(e) => updateNewComponent('markup', Number(e.target.value))}
                      />
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">
                        {formatCurrency(calculateSalePrice(newComponent.costPrice, newComponent.markup))}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {compatibilityTags.map(tag => (
                          <Badge
                            key={tag.id}
                            variant={newComponent.compatibility.includes(tag.name) ? "default" : "outline"}
                            className="cursor-pointer text-xs"
                            onClick={() => {
                              const compatibility = newComponent.compatibility.includes(tag.name)
                                ? newComponent.compatibility.filter(t => t !== tag.name)
                                : [...newComponent.compatibility, tag.name];
                              updateNewComponent('compatibility', compatibility);
                            }}
                          >
                            {tag.name}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={saveNewComponent}>
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={cancelAddingNew}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}

                {/* Filas de componentes */}
                {filteredComponents.map(component => (
                  <ComponentRow
                    key={component.id}
                    component={component}
                    categories={categories}
                    compatibilityTags={compatibilityTags}
                    isEditing={editingComponent === component.id}
                    onStartEditing={() => startEditing(component.id)}
                    onCancelEditing={cancelEditing}
                    onSave={(data) => saveComponent(component.id, data)}
                    onDelete={() => deleteComponent(component.id)}
                    onToggleCompatibility={(tag) => toggleCompatibilityTag(component.id, tag)}
                    formatCurrency={formatCurrency}
                    calculateSalePrice={calculateSalePrice}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Componente separado para la fila de componente
function ComponentRow({
  component,
  categories,
  compatibilityTags,
  isEditing,
  onStartEditing,
  onCancelEditing,
  onSave,
  onDelete,
  onToggleCompatibility,
  formatCurrency,
  calculateSalePrice
}: {
  component: Component;
  categories: Category[];
  compatibilityTags: CompatibilityTag[];
  isEditing: boolean;
  onStartEditing: () => void;
  onCancelEditing: () => void;
  onSave: (data: any) => void;
  onDelete: () => void;
  onToggleCompatibility: (tag: string) => void;
  formatCurrency: (amount: number) => string;
  calculateSalePrice: (cost: number, markup: number) => number;
}) {
  const [editData, setEditData] = useState({
    category: component.category,
    name: component.name,
    costPrice: component.costPrice,
    markup: component.markup,
    compatibility: component.compatibility
  });

  const updateEditData = (field: string, value: any) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  if (isEditing) {
    return (
      <TableRow className="bg-blue-50/50">
        <TableCell>
          <span className="text-sm text-muted-foreground">{component.code}</span>
        </TableCell>
        <TableCell>
          <Select 
            value={editData.category} 
            onValueChange={(value) => updateEditData('category', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category.id} value={category.name}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </TableCell>
        <TableCell>
          <Input
            value={editData.name}
            onChange={(e) => updateEditData('name', e.target.value)}
          />
        </TableCell>
        <TableCell>
          <Input
            type="number"
            value={editData.costPrice}
            onChange={(e) => updateEditData('costPrice', Number(e.target.value))}
          />
        </TableCell>
        <TableCell>
          <Input
            type="number"
            step="0.1"
            value={editData.markup}
            onChange={(e) => updateEditData('markup', Number(e.target.value))}
          />
        </TableCell>
        <TableCell>
          <span className="font-medium">
            {formatCurrency(calculateSalePrice(editData.costPrice, editData.markup))}
          </span>
        </TableCell>
        <TableCell>
          <div className="flex flex-wrap gap-1">
            {compatibilityTags.map(tag => (
              <Badge
                key={tag.id}
                variant={editData.compatibility.includes(tag.name) ? "default" : "outline"}
                className="cursor-pointer text-xs"
                onClick={() => {
                  const compatibility = editData.compatibility.includes(tag.name)
                    ? editData.compatibility.filter(t => t !== tag.name)
                    : [...editData.compatibility, tag.name];
                  updateEditData('compatibility', compatibility);
                }}
              >
                {tag.name}
              </Badge>
            ))}
          </div>
        </TableCell>
        <TableCell>{component.lastModified}</TableCell>
        <TableCell>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => onSave(editData)}>
              <Check className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={onCancelEditing}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <TableRow>
      <TableCell>
        <code className="text-sm bg-muted px-2 py-1 rounded">{component.code}</code>
      </TableCell>
      <TableCell>{component.category}</TableCell>
      <TableCell className="font-medium">{component.name}</TableCell>
      <TableCell>{formatCurrency(component.costPrice)}</TableCell>
      <TableCell>{component.markup}x</TableCell>
      <TableCell className="font-semibold">{formatCurrency(component.salePrice)}</TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {component.compatibility.map(tag => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">{component.lastModified}</TableCell>
      <TableCell>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onStartEditing}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}