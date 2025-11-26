import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./dashboard/Sidebar";
import TopBar from "./dashboard/TopBar";

interface AppLayoutProps {
  children: React.ReactNode;
  showNewProductButton?: boolean;
  onNewProduct?: () => void;
  selectedProduct?: any;
  onProductSelect?: (product: any) => void;
}

export default function AppLayout({
  children,
  showNewProductButton = false,
  onNewProduct,
  selectedProduct,
  onProductSelect,
}: AppLayoutProps) {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Restore persisted sidebar preference on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("sidebarCollapsed");
      if (stored !== null) setIsSidebarCollapsed(stored === "true");
    } catch (e) {
      // ignore (e.g., SSR or blocked storage)
    }
  }, []);

  // Persist preference when it changes
  useEffect(() => {
    try {
      localStorage.setItem("sidebarCollapsed", String(isSidebarCollapsed));
    } catch (e) {
      // ignore
    }
  }, [isSidebarCollapsed]);

  return (
    <div className="flex h-screen bg-[#F9F9F9] overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((s) => !s)}
        onLogout={() => navigate("/login")}
        onSettings={() => navigate("/settings")}
        onHelp={() => navigate("/help")}
        selectedProduct={selectedProduct}
        onProductSelect={onProductSelect}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar
          onNewProduct={onNewProduct}
          showNewProductButton={showNewProductButton}
        />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
