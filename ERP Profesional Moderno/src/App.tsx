import { useState } from "react";
import { MainLayout } from "./components/MainLayout";
import { Dashboard } from "./components/Dashboard";
import { Inventory } from "./components/Inventory";
import { PrebuiltPCs } from "./components/PrebuiltPCs";
import { Components } from "./components/Components";
import { Customers } from "./components/Customers";
import { Suppliers } from "./components/Suppliers";
import { Sales } from "./components/Sales";
import { Invoicing } from "./components/Invoicing";
import { Finance } from "./components/Finance";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";



export default function App() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "inventory":
        return <Inventory />;
      case "prebuilt-pcs":
        return <PrebuiltPCs />;
      case "components":
        return <Components />;
      case "customers":
        return <Customers />;
      case "suppliers":
        return <Suppliers />;
      case "sales":
        return <Sales />;
      case "invoicing":
        return <Invoicing />;
      case "finance":
        return <Finance />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="size-full">
      <MainLayout activeSection={activeSection} onSectionChange={setActiveSection}>
        {renderContent()}
      </MainLayout>
    </div>
  );
}