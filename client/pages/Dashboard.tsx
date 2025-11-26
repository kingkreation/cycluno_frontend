import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import TopBar from "../components/dashboard/TopBar";
import StatsCard from "../components/dashboard/StatsCard";
import EmptyState from "../components/dashboard/EmptyState";
import ProductCard from "../components/dashboard/ProductCard";
import CreateProductModal from "../components/dashboard/CreateProductModal";
import Products from "./Products";
import Bugbed from "./Bugbed";
import Settings from "./Settings";
import Help from "./Help";
import { typography } from "../lib/typography";

export default function Dashboard() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoadingProducts(true);
        const response = await fetch("/api/products");
        const data = await response.json();
        if (response.ok) {
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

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
  const [products, setProducts] = useState<any[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const hasProducts = products.length > 0;
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const view = params.get("view") || "dashboard";
  const productId = params.get("id");

  // Load product if viewing product tab
  if (view === "product" && productId && !selectedProduct) {
    const product = products.find((p) => p.id === parseInt(productId));
    if (product) {
      setSelectedProduct(product);
    }
  }

  const stats = {
    totalProducts: 20,
    pendingCases: 20,
    openBugs: 20,
    totalCases: 20,
  };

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
        onProductSelect={(product) => {
          setSelectedProduct(product);
          navigate(`/dashboard?view=product&id=${product.id}`);
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar
          onNewProduct={() => setIsModalOpen(true)}
          showNewProductButton={hasProducts}
        />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-7">
            {/* Header Section */}
            <div className="flex flex-col gap-2 mb-7">
              <div className="flex items-center gap-2">
                <h1 className={typography.h1}>Hello, Hamzat</h1>
                <span className="text-2xl sm:text-3xl">👋</span>
              </div>
              <p className={typography.subtitle}>
                Let's kickstart your intelligent testing journey.
              </p>
            </div>

            {view === "product" ? (
              <Products />
            ) : view === "bugbed" ? (
              <Bugbed />
            ) : view === "settings" ? (
              <Settings />
            ) : view === "help" ? (
              <Help />
            ) : hasProducts ? (
              <>
                {/* Stats Cards */}
                <div className="flex gap-5 mb-7 flex-wrap">
                  <StatsCard
                    count={stats.totalProducts}
                    label="Total Products"
                    icon="products"
                  />
                  <StatsCard
                    count={stats.pendingCases}
                    label="Pending Cases"
                    icon="pending"
                  />
                  <StatsCard
                    count={stats.openBugs}
                    label="Open Bugs"
                    icon="bugs"
                  />
                  <StatsCard
                    count={stats.totalCases}
                    label="total Test Cases"
                    icon="cases"
                  />
                </div>

                {/* Products Section */}
                <div className="flex flex-col gap-7">
                  {/* Section Header */}
                  <div className="flex items-center justify-between">
                    <h2 className={typography.h2}>All Products</h2>
                    <div className="flex items-center gap-4">
                      <button
                        className={`flex items-center gap-2 px-3 py-2 text-[#737373] hover:text-[#262626] transition-colors ${typography.small}`}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="font-medium hidden sm:inline">
                          Search
                        </span>
                      </button>
                      <button
                        className={`flex items-center gap-2 px-3 py-2 text-[#737373] hover:text-[#262626] transition-colors ${typography.small}`}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5 10H15M2.5 5H17.5M7.5 15H12.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="font-medium hidden sm:inline">
                          Filters
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {products.map((product) => (
                      <ProductCard
                        key={product.id}
                        {...product}
                        onClick={() => navigate(`/products/${product.id}`)}
                      />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <EmptyState onCreateProduct={() => setIsModalOpen(true)} />
            )}
          </div>
        </div>
      </div>

      {/* Create Product Modal */}
      <CreateProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProductCreated={(product) => {
          setProducts([...products, product]);
          setSelectedProduct(product);
          setIsModalOpen(false);
          navigate(`/dashboard?view=product&id=${product.id}`);
        }}
      />
    </div>
  );
}
