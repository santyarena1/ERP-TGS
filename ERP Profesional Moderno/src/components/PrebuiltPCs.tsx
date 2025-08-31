import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Separator } from "./ui/separator";
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2,
  Computer,
  Cpu,
  HardDrive,
  Monitor,
  MemoryStick,
  CircuitBoard,
  FileText,
  Download,
  Save,
  X,
  Check,
  GripVertical,
  Tag
} from "lucide-react";

interface Component {
  id: string;
  code: string;
  category: string;
  name: string;
  price: number;
  compatibility: string[];
}

interface Program {
  id: string;
  name: string;
  version: string;
  license: string;
}

interface PrebuiltPC {
  id: string;
  name: string;
  code: string;
  components: Component[];
  compatibility: string[];
  programs: Program[];
  totalPrice: number;
  createdDate: string;
  lastModified: string;
  lastPriceUpdate: string;
}

const mockComponents: Component[] = [
  { id: "1", code: "CPU001", category: "CPU", name: "Intel Core i5-12400F", price: 45000, compatibility: ["Gaming", "Office"] },
  { id: "2", code: "GPU001", category: "GPU", name: "NVIDIA RTX 3060", price: 85000, compatibility: ["Gaming"] },
  { id: "3", code: "RAM001", category: "RAM", name: "Corsair 16GB DDR4", price: 18000, compatibility: ["Gaming", "Office"] },
  { id: "4", code: "SSD001", category: "Storage", name: "Samsung 970 EVO 1TB", price: 25000, compatibility: ["Gaming", "Office"] },
  { id: "5", code: "MB001", category: "Motherboard", name: "ASUS B550M", price: 32000, compatibility: ["Gaming", "Office"] }
];

const mockPrograms: Program[] = [
  { id: "1", name: "Windows 11 Pro", version: "22H2", license: "Retail" },
  { id: "2", name: "Office 365", version: "2024", license: "Subscription" },
  { id: "3", name: "Steam", version: "Latest", license: "Free" },
  { id: "4", name: "Chrome", version: "Latest", license: "Free" }
];

const mockPrebuiltPCs: PrebuiltPC[] = [
  {
    id: "1",
    name: "Gaming PC Básica",
    code: "PC-GAM-001",
    components: [
      mockComponents[0], // CPU
      mockComponents[1], // GPU
      mockComponents[2], // RAM
      mockComponents[3], // SSD
      mockComponents[4]  // Motherboard
    ],
    compatibility: ["Gaming"],
    programs: [mockPrograms[0], mockPrograms[2], mockPrograms[3]],
    totalPrice: 205000,
    createdDate: "2024-01-15",
    lastModified: "2024-01-16",
    lastPriceUpdate: "2024-01-16"
  },
  {
    id: "2",
    name: "PC de Oficina",
    code: "PC-OFF-001",
    components: [
      mockComponents[0], // CPU
      mockComponents[2], // RAM
      mockComponents[3], // SSD
      mockComponents[4]  // Motherboard
    ],
    compatibility: ["Office"],
    programs: [mockPrograms[0], mockPrograms[1], mockPrograms[3]],
    totalPrice: 120000,
    createdDate: "2024-01-14",
    lastModified: "2024-01-15",
    lastPriceUpdate: "2024-01-15"
  }
];

const availableCompatibility = ["Gaming", "Office", "Workstation", "Server", "Budget"];

export function PrebuiltPCs() {
  const [prebuiltPCs, setPrebuiltPCs] = useState<PrebuiltPC[]>(mockPrebuiltPCs);
  const [components, setComponents] = useState<Component[]>(mockComponents);
  const [programs, setPrograms] = useState<Program[]>(mockPrograms);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCompatibility, setFilterCompatibility] = useState<string>("all");
  const [sortBy, setSortBy] = useState("name");
  const [editingPC, setEditingPC] = useState<string | null>(null);
  const [isNewPCDialogOpen, setIsNewPCDialogOpen] = useState(false);
  const [newPCName, setNewPCName] = useState("");

  const [componentSearch, setComponentSearch] = useState("");
  const [componentSuggestions, setComponentSuggestions] = useState<Component[]>([]);
  const [showComponentSuggestions, setShowComponentSuggestions] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'cpu': return Cpu;
      case 'gpu': return CircuitBoard;
      case 'ram': return MemoryStick;
      case 'storage': return HardDrive;
      case 'motherboard': return CircuitBoard;
      default: return CircuitBoard;
    }
  };

  const searchComponents = (query: string) => {
    if (query.length < 2) {
      setComponentSuggestions([]);
      setShowComponentSuggestions(false);
      return;
    }

    const filtered = components.filter(comp => 
      comp.name.toLowerCase().includes(query.toLowerCase()) ||
      comp.code.toLowerCase().includes(query.toLowerCase()) ||
      comp.category.toLowerCase().includes(query.toLowerCase())
    );
    
    setComponentSuggestions(filtered.slice(0, 5));
    setShowComponentSuggestions(true);
  };

  const addComponentToPC = (pcId: string, component: Component) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId) {
        const updatedComponents = [...pc.components, component];
        const totalPrice = updatedComponents.reduce((sum, comp) => sum + comp.price, 0);
        return {
          ...pc,
          components: updatedComponents,
          totalPrice,
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
    setComponentSearch("");
    setShowComponentSuggestions(false);
  };

  const removeComponentFromPC = (pcId: string, componentId: string) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId) {
        const updatedComponents = pc.components.filter(comp => comp.id !== componentId);
        const totalPrice = updatedComponents.reduce((sum, comp) => sum + comp.price, 0);
        return {
          ...pc,
          components: updatedComponents,
          totalPrice,
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
  };

  const addCompatibilityTag = (pcId: string, tag: string) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId && !pc.compatibility.includes(tag)) {
        return {
          ...pc,
          compatibility: [...pc.compatibility, tag],
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
  };

  const removeCompatibilityTag = (pcId: string, tag: string) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId) {
        return {
          ...pc,
          compatibility: pc.compatibility.filter(t => t !== tag),
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
  };

  const addProgramToPC = (pcId: string, program: Program) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId && !pc.programs.find(p => p.id === program.id)) {
        return {
          ...pc,
          programs: [...pc.programs, program],
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
  };

  const removeProgramFromPC = (pcId: string, programId: string) => {
    setPrebuiltPCs(prev => prev.map(pc => {
      if (pc.id === pcId) {
        return {
          ...pc,
          programs: pc.programs.filter(p => p.id !== programId),
          lastModified: new Date().toISOString().split('T')[0]
        };
      }
      return pc;
    }));
  };

  const createNewPC = () => {
    if (!newPCName.trim()) return;

    const newPC: PrebuiltPC = {
      id: Date.now().toString(),
      name: newPCName,
      code: `PC-${String(prebuiltPCs.length + 1).padStart(3, '0')}`,
      components: [],
      compatibility: [],
      programs: [],
      totalPrice: 0,
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      lastPriceUpdate: new Date().toISOString().split('T')[0]
    };

    setPrebuiltPCs(prev => [newPC, ...prev]);
    setNewPCName("");
    setIsNewPCDialogOpen(false);
    setEditingPC(newPC.id);
  };

  const deletePC = (pcId: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta PC?")) {
      setPrebuiltPCs(prev => prev.filter(pc => pc.id !== pcId));
    }
  };

  const filteredPCs = prebuiltPCs.filter(pc => {
    const matchesSearch = pc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pc.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompatibility = filterCompatibility === "all" || 
                                 pc.compatibility.includes(filterCompatibility);
    return matchesSearch && matchesCompatibility;
  });

  const sortedPCs = [...filteredPCs].sort((a, b) => {
    switch (sortBy) {
      case "price-asc": return a.totalPrice - b.totalPrice;
      case "price-desc": return b.totalPrice - a.totalPrice;
      case "date": return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
      default: return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">PCs Predeterminadas</h2>
          <p className="text-muted-foreground">Gestiona tus configuraciones de PC armadas</p>
        </div>
        <Dialog open={isNewPCDialogOpen} onOpenChange={setIsNewPCDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva PC
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nueva PC</DialogTitle>
              <DialogDescription>Ingresa un nombre para la nueva configuración de PC</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="pcName">Nombre de la PC</Label>
                <Input
                  id="pcName"
                  value={newPCName}
                  onChange={(e) => setNewPCName(e.target.value)}
                  placeholder="Ej: Gaming PC Premium"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsNewPCDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={createNewPC}>Crear PC</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros y búsqueda */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o código..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCompatibility} onValueChange={setFilterCompatibility}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Compatibilidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {availableCompatibility.map(tag => (
                  <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nombre</SelectItem>
                <SelectItem value="price-asc">Precio (menor)</SelectItem>
                <SelectItem value="price-desc">Precio (mayor)</SelectItem>
                <SelectItem value="date">Fecha</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista de PCs */}
      <div className="grid gap-6">
        {sortedPCs.map(pc => (
          <Card key={pc.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3">
                    <Computer className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg">{pc.name}</CardTitle>
                      <CardDescription>{pc.code}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl font-bold text-primary">
                      {formatCurrency(pc.totalPrice)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({pc.components.length} componentes)
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Presupuesto PDF
                  </Button>
                  {editingPC === pc.id ? (
                    <>
                      <Button variant="outline" size="sm" onClick={() => setEditingPC(null)}>
                        <X className="h-4 w-4 mr-2" />
                        Cancelar
                      </Button>
                      <Button size="sm" onClick={() => setEditingPC(null)}>
                        <Check className="h-4 w-4 mr-2" />
                        Guardar
                      </Button>
                    </>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => setEditingPC(pc.id)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                  )}
                  {editingPC === pc.id && (
                    <Button variant="destructive" size="sm" onClick={() => deletePC(pc.id)}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Eliminar
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Componentes */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium">Componentes</h4>
                  {editingPC === pc.id && (
                    <div className="relative">
                      <Input
                        placeholder="Buscar componente..."
                        value={componentSearch}
                        onChange={(e) => {
                          setComponentSearch(e.target.value);
                          searchComponents(e.target.value);
                        }}
                        className="w-64"
                      />
                      {showComponentSuggestions && componentSuggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 z-10 bg-background border rounded-md mt-1 max-h-60 overflow-y-auto">
                          {componentSuggestions.map(component => {
                            const Icon = getCategoryIcon(component.category);
                            return (
                              <div
                                key={component.id}
                                className="p-2 hover:bg-muted cursor-pointer flex items-center justify-between"
                                onClick={() => addComponentToPC(pc.id, component)}
                              >
                                <div className="flex items-center gap-2">
                                  <Icon className="h-4 w-4" />
                                  <div>
                                    <p className="font-medium">{component.name}</p>
                                    <p className="text-sm text-muted-foreground">{component.code} - {component.category}</p>
                                  </div>
                                </div>
                                <span className="font-medium">{formatCurrency(component.price)}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  {pc.components.map(component => {
                    const Icon = getCategoryIcon(component.category);
                    return (
                      <div key={component.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {editingPC === pc.id && (
                            <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                          )}
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{component.name}</p>
                            <p className="text-sm text-muted-foreground">{component.code} - {component.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{formatCurrency(component.price)}</span>
                          {editingPC === pc.id && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => removeComponentFromPC(pc.id, component.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator />

              {/* Compatibilidad y Programas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Etiquetas de Compatibilidad */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Tag className="h-4 w-4" />
                      Compatibilidad
                    </h4>
                    {editingPC === pc.id && (
                      <Select onValueChange={(value) => addCompatibilityTag(pc.id, value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Agregar" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableCompatibility
                            .filter(tag => !pc.compatibility.includes(tag))
                            .map(tag => (
                              <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pc.compatibility.map(tag => (
                      <div key={tag} className="flex items-center gap-1">
                        <Badge variant="secondary">{tag}</Badge>
                        {editingPC === pc.id && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeCompatibilityTag(pc.id, tag)}
                            className="h-6 w-6 p-0"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Programas */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Monitor className="h-4 w-4" />
                      Programas
                    </h4>
                    {editingPC === pc.id && (
                      <Select onValueChange={(value) => {
                        const program = programs.find(p => p.id === value);
                        if (program) addProgramToPC(pc.id, program);
                      }}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Agregar" />
                        </SelectTrigger>
                        <SelectContent>
                          {programs
                            .filter(program => !pc.programs.find(p => p.id === program.id))
                            .map(program => (
                              <SelectItem key={program.id} value={program.id}>
                                {program.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                  <div className="space-y-2">
                    {pc.programs.map(program => (
                      <div key={program.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <p className="font-medium">{program.name}</p>
                          <p className="text-sm text-muted-foreground">{program.version} - {program.license}</p>
                        </div>
                        {editingPC === pc.id && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeProgramFromPC(pc.id, program.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Información adicional */}
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <div className="space-y-1">
                  <p>Creado: {pc.createdDate}</p>
                  <p>Modificado: {pc.lastModified}</p>
                </div>
                <div className="text-right space-y-1">
                  <p>Última actualización de precios: {pc.lastPriceUpdate}</p>
                  <p>Total: <span className="font-medium text-foreground">{formatCurrency(pc.totalPrice)}</span></p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}