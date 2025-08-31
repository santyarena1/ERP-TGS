
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  FileText, 
  DollarSign, 
  BarChart3, 
  Settings,
  ShoppingCart,
  Truck,
  Computer,
  CircuitBoard
} from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    id: "dashboard"
  },
  {
    title: "Stock",
    icon: Package,
    id: "inventory"
  },
  {
    title: "PCs Predeterminadas",
    icon: Computer,
    id: "prebuilt-pcs"
  },
  {
    title: "Componentes",
    icon: CircuitBoard,
    id: "components"
  },
  {
    title: "Clientes",
    icon: Users,
    id: "customers"
  },
  {
    title: "Proveedores",
    icon: Truck,
    id: "suppliers"
  },
  {
    title: "Pedidos",
    icon: ShoppingCart,
    id: "sales"
  },
  {
    title: "Facturación",
    icon: FileText,
    id: "invoicing"
  },
  {
    title: "Finanzas",
    icon: DollarSign,
    id: "finance"
  },
  {
    title: "Reportes",
    icon: BarChart3,
    id: "reports"
  },
  {
    title: "Configuración",
    icon: Settings,
    id: "settings"
  }
];

export function MainLayout({ children, activeSection, onSectionChange }: MainLayoutProps) {

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r">
          <SidebarContent>
            <div className="p-4">
              <h2 className="text-lg font-semibold text-primary">Mi ERP</h2>
              <p className="text-sm text-muted-foreground">Sistema de Gestión</p>
            </div>
            <SidebarGroup>
              <SidebarGroupLabel>Módulos Principales</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => onSectionChange(item.id)}
                        className={activeSection === item.id ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 overflow-hidden">
          <div className="h-full flex flex-col">
            <header className="border-b bg-background px-6 py-3 flex items-center">
              <SidebarTrigger />
              <div className="ml-4">
                <h1 className="capitalize">{menuItems.find(item => item.id === activeSection)?.title || "Dashboard"}</h1>
              </div>
            </header>
            <div className="flex-1 overflow-auto p-6">
              {children}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}