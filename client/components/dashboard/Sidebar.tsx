import { useLocation, useNavigate } from "react-router-dom";
import { typography } from "../../lib/typography";

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onLogout?: () => void;
  onSettings?: () => void;
  onHelp?: () => void;
  selectedProduct?: any;
  onProductSelect?: (product: any) => void;
}

export default function Sidebar({
  isCollapsed = false,
  onToggleCollapse,
  onLogout,
  onSettings,
  onHelp,
  selectedProduct,
  onProductSelect,
}: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { label: "Dashboard", key: "dashboard", icon: DashboardIcon },
    ...(selectedProduct
      ? [{ label: "Product", key: "product", icon: ProductsIcon }]
      : [{ label: "Products", key: "products", icon: ProductsIcon }]),
    { label: "Bugbed", key: "bugbed", icon: BugbedIcon },
  ];

  const bottomItems = [
    { label: "Settings", key: "settings", icon: SettingsIcon },
    { label: "Help & Support", key: "help", icon: HelpIcon },
    { label: "Logout", key: "logout", icon: LogoutIcon, isLogout: true },
  ];

  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const currentView =
    location.pathname === "/dashboard"
      ? searchParams.get("view") || "dashboard"
      : null;

  const isProductActive =
    currentView === "product" || (selectedProduct && currentView === "product");
  const isBugbedActive = location.pathname === "/bugbed";

  return (
    <div
      className={`h-screen bg-white flex flex-col transition-all duration-300 ${
        isCollapsed
          ? "w-[76px] items-center gap-6 border-r-0.5 border-[#D3D5D7]"
          : "w-[225px] items-center gap-6 border-r-0.5 border-[#D3D5D7]"
      }`}
    >
      {/* Top section */}
      <div
        className={`flex items-center w-full pt-6 ${
          isCollapsed ? "justify-center px-0" : "justify-between px-6"
        }`}
      >
        {!isCollapsed ? (
          <>
            <span className="text-[#4A7C7E] font-semibold text-lg sm:text-xl transition-all duration-200">
              Cycluno
            </span>
            <button
              onClick={() => onToggleCollapse && onToggleCollapse()}
              aria-expanded={isCollapsed ? "false" : "true"}
              aria-label="Toggle sidebar"
              title="Toggle sidebar"
              className="text-[#737373] hover:text-[#262626] transition-colors p-1"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M9 3V21M15 3V21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#4A7C7E] font-bold text-xl">Cy</span>
            <button
              onClick={() => onToggleCollapse && onToggleCollapse()}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#737373] hover:text-[#262626] transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 6L15 12L9 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Main navigation */}
      <nav
        className={`flex-1 flex flex-col w-full gap-2 ${
          isCollapsed ? "px-4" : "px-4"
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.key === "product"
              ? isProductActive
              : item.key === "bugbed"
                ? isBugbedActive
                : currentView === item.key ||
                  (location.pathname === `/${item.key}` &&
                    item.key !== "dashboard");

          const collapsedBtnClass =
            "w-10 h-10 flex items-center justify-center rounded-full transition-all";
          const expandedBtnClass =
            "w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all";

          return (
            <button
              key={item.key}
              onClick={() => {
                if (item.key === "dashboard") return navigate("/dashboard");
                if (item.key === "products") return navigate("/products");
                if (item.key === "bugbed") return navigate("/bugbed");
                if (
                  item.key === "product" &&
                  selectedProduct &&
                  onProductSelect
                ) {
                  return onProductSelect(selectedProduct);
                }
                return navigate(`/dashboard?view=${item.key}`);
              }}
              title={item.label}
              aria-label={item.label}
              className={`${
                isCollapsed ? collapsedBtnClass : expandedBtnClass
              } ${
                isActive
                  ? isCollapsed
                    ? "bg-[#E8F1F2] text-[#105660]"
                    : "bg-[#E8F1F2] text-[#105660]"
                  : "text-[#737373] hover:bg-[#F9F9F9]"
              }`}
            >
              <Icon className="w-6 h-6 flex-none block" />
              <span
                className={`font-medium text-sm sm:text-base transition-all duration-200 transform ${isCollapsed ? "opacity-0 -translate-x-1 pointer-events-none" : "opacity-100 translate-x-0"}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom navigation */}
      <div
        className={`w-full pb-6 flex flex-col gap-2 ${
          isCollapsed ? "px-4" : "px-4"
        }`}
      >
        {bottomItems.map((item, index) => {
          const Icon = item.icon;
          const isLogout = item.isLogout;
          const isActiveBottom =
            (item.key === "settings" && location.pathname === "/settings") ||
            (item.key === "help" && location.pathname === "/help");

          return (
            <button
              key={index}
              onClick={() => {
                if (isLogout) return onLogout && onLogout();
                if (item.key === "settings") return navigate("/settings");
                if (item.key === "help") return navigate("/help");
                return;
              }}
              title={item.label}
              aria-label={item.label}
              className={`transition-all ${
                isCollapsed
                  ? "w-10 h-10 flex items-center justify-center rounded-full"
                  : "flex items-center gap-3 px-4 py-3 rounded-xl"
              } ${
                isActiveBottom
                  ? "bg-[#E8F1F2] text-[#105660]"
                  : isLogout
                    ? "text-[#EF4444] hover:bg-[#FEF2F2]"
                    : "text-[#737373] hover:bg-[#F9F9F9]"
              }`}
            >
              <Icon className="w-6 h-6 flex-none block" />
              <span
                className={`font-medium text-sm sm:text-base transition-all duration-200 transform ${isCollapsed ? "opacity-0 -translate-x-1 pointer-events-none" : "opacity-100 translate-x-0"}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 3H5C3.89543 3 3 3.89543 3 5V9C3 10.1046 3.89543 11 5 11H9C10.1046 11 11 10.1046 11 9V5C11 3.89543 10.1046 3 9 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M19 3H15C13.8954 3 13 3.89543 13 5V9C13 10.1046 13.8954 11 15 11H19C20.1046 11 21 10.1046 21 9V5C21 3.89543 20.1046 3 19 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M9 13H5C3.89543 13 3 13.8954 3 15V19C3 20.1046 3.89543 21 5 21H9C10.1046 21 11 20.1046 11 19V15C11 13.8954 10.1046 13 9 13Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M16 21C18.7614 21 21 18.7614 21 16C21 13.2386 18.7614 11 16 11C13.2386 11 11 13.2386 11 16C11 18.7614 13.2386 21 16 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ProductsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BugbedIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 8V6C8 3.79086 9.79086 2 12 2C14.2091 2 16 3.79086 16 6V8M12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14ZM12 14V17M8 12H4M20 12H16M4 7L6 9M18 9L20 7M6 15L4 17M18 15L20 17M7 21H17C18.1046 21 19 20.1046 19 19V9C19 7.89543 18.1046 7 17 7H7C5.89543 7 5 7.89543 5 9V19C5 20.1046 5.89543 21 7 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M18.7273 14.7273C18.6063 15.0015 18.5702 15.3056 18.6236 15.6005C18.6771 15.8954 18.8177 16.1676 19.0273 16.3818L19.0818 16.4364C19.2509 16.6052 19.385 16.8057 19.4765 17.0265C19.568 17.2472 19.6151 17.4838 19.6151 17.7227C19.6151 17.9617 19.568 18.1983 19.4765 18.419C19.385 18.6397 19.2509 18.8402 19.0818 19.0091C18.913 19.1781 18.7124 19.3122 18.4917 19.4037C18.271 19.4952 18.0344 19.5423 17.7955 19.5423C17.5565 19.5423 17.3199 19.4952 17.0992 19.4037C16.8785 19.3122 16.678 19.1781 16.5091 19.0091L16.4545 18.9545C16.2403 18.745 15.9682 18.6044 15.6733 18.5509C15.3784 18.4974 15.0742 18.5335 14.8 18.6545C14.5311 18.7698 14.3018 18.9611 14.1403 19.205C13.9788 19.4490 13.8921 19.7347 13.8909 20.0273V20.1818C13.8909 20.6657 13.6987 21.1298 13.3564 21.4721C13.0141 21.8144 12.55 22.0065 12.0661 22.0065C11.5822 22.0065 11.1181 21.8144 10.7758 21.4721C10.4335 21.1298 10.2413 20.6657 10.2413 20.1818V20.1C10.2328 19.7991 10.1353 19.5073 9.96026 19.2625C9.78521 19.0176 9.54094 18.8303 9.25908 18.7236C8.98489 18.6026 8.68073 18.5665 8.38583 18.62C8.09093 18.6735 7.81883 18.814 7.60454 19.0236L7.54999 19.0782C7.38113 19.2472 7.18062 19.3813 6.95991 19.4728C6.7392 19.5643 6.50256 19.6114 6.26362 19.6114C6.02469 19.6114 5.78805 19.5643 5.56734 19.4728C5.34663 19.3813 5.14612 19.2472 4.97726 19.0782C4.80822 18.9093 4.67413 18.7088 4.58264 18.4881C4.49115 18.2674 4.44401 18.0308 4.44401 17.7918C4.44401 17.5529 4.49115 17.3163 4.58264 17.0956C4.67413 16.8749 4.80822 16.6743 4.97726 16.5055L5.03181 16.4509C5.24137 16.2367 5.38194 15.9645 5.43542 15.6696C5.48889 15.3747 5.45283 15.0706 5.33181 14.7964C5.21646 14.5275 5.02521 14.2982 4.78127 14.1367C4.53732 13.9752 4.25157 13.8885 3.95908 13.8873H3.80454C3.32063 13.8873 2.85653 13.6951 2.51423 13.3528C2.17193 13.0105 1.97981 12.5464 1.97981 12.0625C1.97981 11.5786 2.17193 11.1145 2.51423 10.7722C2.85653 10.4299 3.32063 10.2377 3.80454 10.2377H3.88999C4.19085 10.2293 4.48266 10.1318 4.72748 9.95673C4.97229 9.78168 5.15966 9.53741 5.26635 9.25555C5.38738 8.98135 5.42344 8.67719 5.36997 8.38229C5.31649 8.08739 5.17592 7.81529 4.96635 7.601L4.91181 7.54645C4.74277 7.37759 4.60868 7.17708 4.51719 6.95637C4.4257 6.73566 4.37856 6.49902 4.37856 6.26009C4.37856 6.02115 4.4257 5.78451 4.51719 5.5638C4.60868 5.34309 4.74277 5.14258 4.91181 4.97372C5.08067 4.80468 5.28118 4.67059 5.50189 4.5791C5.7226 4.48761 5.95924 4.44047 6.19817 4.44047C6.43711 4.44047 6.67375 4.48761 6.89446 4.5791C7.11517 4.67059 7.31568 4.80468 7.48454 4.97372L7.53908 5.02827C7.75337 5.23782 8.02548 5.37839 8.32038 5.43187C8.61528 5.48535 8.91943 5.44929 9.19363 5.32827H9.25908C9.52793 5.21292 9.75719 5.02167 9.91869 4.77773C10.0802 4.53378 10.1669 4.24803 10.1681 3.95555V3.801C10.1681 3.31709 10.3602 2.85299 10.7025 2.51069C11.0448 2.16839 11.5089 1.97627 11.9928 1.97627C12.4767 1.97627 12.9408 2.16839 13.2831 2.51069C13.6254 2.85299 13.8175 3.31709 13.8175 3.801V3.88645C13.8187 4.17893 13.9054 4.46468 14.0669 4.70863C14.2284 4.95257 14.4577 5.14382 14.7265 5.25918C15.0007 5.3802 15.3049 5.41626 15.5998 5.36279C15.8947 5.30931 16.1668 5.16874 16.3811 4.95918L16.4356 4.90463C16.6045 4.73559 16.805 4.6015 17.0257 4.51001C17.2464 4.41852 17.4831 4.37138 17.722 4.37138C17.9609 4.37138 18.1976 4.41852 18.4183 4.51001C18.639 4.6015 18.8395 4.73559 19.0084 4.90463C19.1774 5.07349 19.3115 5.274 19.403 5.49471C19.4945 5.71542 19.5416 5.95206 19.5416 6.191C19.5416 6.42993 19.4945 6.66657 19.403 6.88728C19.3115 7.10799 19.1774 7.3085 19.0084 7.47736L18.9538 7.53191C18.7443 7.7462 18.6037 8.0183 18.5502 8.3132C18.4967 8.6081 18.5328 8.91225 18.6538 9.18645V9.25191C18.7691 9.52076 18.9604 9.75002 19.2043 9.91152C19.4483 10.073 19.734 10.1597 20.0265 10.1609H20.1811C20.665 10.1609 21.1291 10.353 21.4714 10.6953C21.8137 11.0376 22.0058 11.5017 22.0058 11.9856C22.0058 12.4695 21.8137 12.9336 21.4714 13.2759C21.1291 13.6182 20.665 13.8104 20.1811 13.8104H20.0956C19.8031 13.8116 19.5174 13.8983 19.2734 14.0598C19.0295 14.2213 18.8382 14.4505 18.7229 14.7194V14.7273Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HelpIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.20712 17.6106L2.58151 21.0298C2.47568 21.5975 2.95598 22.0778 3.52369 21.9719L6.94289 21.3463C7.33742 21.2734 7.74475 21.3325 8.10104 21.5099C9.44192 22.1777 10.9538 22.5533 12.5533 22.5533"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11.9956 12.0049H11.9956M11.9956 16.0049H11.9956M11.9956 8.00488H11.9956"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LogoutIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 17L21 12M21 12L16 7M21 12H9M12 17C12 17.93 12 18.395 11.8978 18.7765C11.6204 19.8117 10.8117 20.6204 9.77646 20.8978C9.39496 21 8.92997 21 8 21H7.5C6.10218 21 5.40326 21 4.85195 20.7716C4.11687 20.4672 3.53284 19.8831 3.22836 19.1481C3 18.5967 3 17.8978 3 16.5V7.5C3 6.10217 3 5.40326 3.22836 4.85195C3.53284 4.11687 4.11687 3.53284 4.85195 3.22836C5.40326 3 6.10218 3 7.5 3H8C8.92997 3 9.39496 3 9.77646 3.10222C10.8117 3.37962 11.6204 4.18827 11.8978 5.22354C12 5.60504 12 6.07003 12 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
