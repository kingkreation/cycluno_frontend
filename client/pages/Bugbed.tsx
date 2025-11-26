import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import LogBugModal from "../components/product/LogBugModal";
import { typography } from "../lib/typography";
import { ChevronDown, Grid3X3, SquareKanban, Plus, Search } from "lucide-react";

interface Bug {
  id: string;
  description: string;
  feature: string;
  severity: "High" | "Medium" | "Low";
  status: "Passed" | "Failed" | "Pending";
  assignedTo: string;
  date: string;
}

export default function Bugbed() {
  const navigate = useNavigate();
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("All Products");
  const [selectedFeature, setSelectedFeature] = useState("All features");
  const [selectedSeverity, setSelectedSeverity] = useState("All Severity");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [isLogBugModalOpen, setIsLogBugModalOpen] = useState(false);

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        setIsLoading(true);
        const bugsData: Bug[] = [
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
          {
            id: "BUG-001",
            description: "Verify successful login with valid credentials",
            feature: "User Authentication",
            severity: "High",
            status: "Passed",
            assignedTo: "Abdul Gafar Sonola",
            date: "Nov 16, 2024",
          },
        ];
        setBugs(bugsData);
      } catch (error) {
        console.error("Failed to fetch bugs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBugs();
  }, []);

  const filteredBugs = bugs.filter((bug) => {
    const matchesSearch =
      bug.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bug.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bug.feature.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getSeverityIcon = (severity: string) => {
    return (
      <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
        <path
          d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59832 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5813C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
          fill={
            severity === "High"
              ? "#EF4444"
              : severity === "Medium"
                ? "#F59E0B"
                : "#146C78"
          }
        />
      </svg>
    );
  };

  const getStatusBadge = (status: string) => {
    if (status === "Passed") {
      return (
        <div className="flex items-center gap-2 px-2 py-1 bg-[#EAF7F2] rounded-base">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <g clip-path="url(#clip0)">
              <mask
                id="mask0"
                style={{ maskType: "luminance" }}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="13"
                height="13"
              >
                <path
                  d="M6.50017 11.9168C7.21162 11.9177 7.91624 11.778 8.57353 11.5057C9.23083 11.2335 9.82785 10.834 10.3303 10.3303C10.834 9.82785 11.2335 9.23083 11.5057 8.57353C11.778 7.91624 11.9177 7.21162 11.9168 6.50017C11.9177 5.78871 11.778 5.0841 11.5057 4.4268C11.2335 3.7695 10.834 3.17248 10.3303 2.67004C9.82785 2.16634 9.23083 1.76687 8.57353 1.4946C7.91624 1.22233 7.21162 1.08262 6.50017 1.0835C5.78871 1.08262 5.0841 1.22233 4.4268 1.4946C3.7695 1.76687 3.17248 2.16634 2.67004 2.67004C2.16634 3.17248 1.76687 3.7695 1.4946 4.4268C1.22233 5.0841 1.08262 5.78871 1.0835 6.50017C1.08262 7.21162 1.22233 7.91624 1.4946 8.57353C1.76687 9.23083 2.16634 9.82785 2.67004 10.3303C3.17248 10.834 3.7695 11.2335 4.4268 11.5057C5.0841 11.778 5.78871 11.9177 6.50017 11.9168Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.3335 6.5L5.9585 8.125L9.2085 4.875"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
              <g mask="url(#mask0)">
                <path d="M0 0H13V13H0V0Z" fill="#176549" />
              </g>
            </g>
            <defs>
              <clipPath id="clip0">
                <rect width="13" height="13" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <span className="text-xs font-medium text-[#176549]">Passed</span>
        </div>
      );
    }
    return null;
  };

  const StatCard = ({ icon: Icon, value, label, iconColor }: any) => (
    <div className="flex p-3 items-center gap-4 flex-1 rounded-lg border border-[#D3D5D7] bg-white">
      <div className="flex py-1 px-5 items-center gap-2 rounded-lg bg-[#F6F9FA]">
        <Icon size={20} color={iconColor} strokeWidth={1.5} />
      </div>
      <div className="flex flex-col items-start gap-4">
        <div className="text-xl font-bold text-[#262626]">{value}</div>
        <div className="text-xs font-medium text-[#A3A3A3]">{label}</div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <AppLayout>
        <div className="p-7 bg-white min-h-full flex items-center justify-center">
          <p className="text-[#737373]">Loading bugs...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="p-7 flex flex-col gap-8">
          {/* Header Section */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-[#262626]">Bugbed</h1>
                <p className="text-sm text-[#A3A3A3] mt-1">
                  Manage and track your bugs
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex p-1 items-center gap-2 rounded-lg bg-[#F1F2F3]">
                  <button
                    onClick={() => setViewMode("table")}
                    className={`flex p-2 items-center gap-3 rounded-lg ${
                      viewMode === "table" ? "bg-white" : ""
                    }`}
                  >
                    <Grid3X3
                      size={17}
                      color={viewMode === "table" ? "#737373" : "#737373"}
                      strokeWidth={1.3}
                    />
                  </button>
                  <button
                    onClick={() => setViewMode("kanban")}
                    className={`flex p-2 items-center gap-3 rounded-lg ${
                      viewMode === "kanban" ? "bg-white" : ""
                    }`}
                  >
                    <SquareKanban
                      size={17}
                      color={viewMode === "kanban" ? "#737373" : "#737373"}
                      strokeWidth={1.3}
                    />
                  </button>
                </div>
                <button
                  onClick={() => setIsLogBugModalOpen(true)}
                  className="flex p-3 items-center gap-2 rounded-lg bg-[#146C78] hover:bg-[#0F4F58] transition"
                >
                  <Plus size={14} color="white" />
                  <span className="text-sm font-medium text-white">
                    Log Bug
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="flex gap-5">
            <StatCard
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.35409 12.3748C3.13187 12.2082 3.02437 11.9896 3.03159 11.719C3.03881 11.4484 3.15326 11.2296 3.37492 11.0623C3.5277 10.9512 3.69437 10.8957 3.87492 10.8957C4.05548 10.8957 4.22215 10.9512 4.37492 11.0623L9.99992 15.4165L15.6249 11.0623C15.7777 10.9512 15.9444 10.8957 16.1249 10.8957C16.3055 10.8957 16.4721 10.9512 16.6249 11.0623C16.8471 11.229 16.9619 11.4476 16.9691 11.7182C16.9763 11.9887 16.8685 12.2076 16.6458 12.3748L11.0208 16.7498C10.7152 16.9859 10.3749 17.104 9.99992 17.104C9.62492 17.104 9.28465 16.9859 8.97909 16.7498L3.35409 12.3748ZM8.97909 12.5415L4.18742 8.81234C3.75687 8.479 3.54159 8.0415 3.54159 7.49984C3.54159 6.95817 3.75687 6.52067 4.18742 6.18734L8.97909 2.45817C9.28465 2.22206 9.62492 2.104 9.99992 2.104C10.3749 2.104 10.7152 2.22206 11.0208 2.45817L15.8124 6.18734C16.243 6.52067 16.4583 6.95817 16.4583 7.49984C16.4583 8.0415 16.243 8.479 15.8124 8.81234L11.0208 12.5415C10.7152 12.7776 10.3749 12.8957 9.99992 12.8957C9.62492 12.8957 9.28465 12.7776 8.97909 12.5415ZM9.99992 11.2082L14.7916 7.49984L9.99992 3.7915L5.20826 7.49984L9.99992 11.2082Z"
                    fill="#27A979"
                  />
                </svg>
              )}
              value="20"
              label="Total Features"
              iconColor="#27A979"
            />
            <StatCard
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.35409 12.3748C3.13187 12.2082 3.02437 11.9896 3.03159 11.719C3.03881 11.4484 3.15326 11.2296 3.37492 11.0623C3.5277 10.9512 3.69437 10.8957 3.87492 10.8957C4.05548 10.8957 4.22215 10.9512 4.37492 11.0623L9.99992 15.4165L15.6249 11.0623C15.7777 10.9512 15.9444 10.8957 16.1249 10.8957C16.3055 10.8957 16.4721 10.9512 16.6249 11.0623C16.8471 11.229 16.9619 11.4476 16.9691 11.7182C16.9763 11.9887 16.8685 12.2076 16.6458 12.3748L11.0208 16.7498C10.7152 16.9859 10.3749 17.104 9.99992 17.104C9.62492 17.104 9.28465 16.9859 8.97909 16.7498L3.35409 12.3748ZM8.97909 12.5415L4.18742 8.81234C3.75687 8.479 3.54159 8.0415 3.54159 7.49984C3.54159 6.95817 3.75687 6.52067 4.18742 6.18734L8.97909 2.45817C9.28465 2.22206 9.62492 2.104 9.99992 2.104C10.3749 2.104 10.7152 2.22206 11.0208 2.45817L15.8124 6.18734C16.243 6.52067 16.4583 6.95817 16.4583 7.49984C16.4583 8.0415 16.243 8.479 15.8124 8.81234L11.0208 12.5415C10.7152 12.7776 10.3749 12.8957 9.99992 12.8957C9.62492 12.8957 9.28465 12.7776 8.97909 12.5415ZM9.99992 11.2082L14.7916 7.49984L9.99992 3.7915L5.20826 7.49984L9.99992 11.2082Z"
                    fill="#27A979"
                  />
                </svg>
              )}
              value="20"
              label="Test Cases"
              iconColor="#27A979"
            />
            <StatCard
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.35409 12.3748C3.13187 12.2082 3.02437 11.9896 3.03159 11.719C3.03881 11.4484 3.15326 11.2296 3.37492 11.0623C3.5277 10.9512 3.69437 10.8957 3.87492 10.8957C4.05548 10.8957 4.22215 10.9512 4.37492 11.0623L9.99992 15.4165L15.6249 11.0623C15.7777 10.9512 15.9444 10.8957 16.1249 10.8957C16.3055 10.8957 16.4721 10.9512 16.6249 11.0623C16.8471 11.229 16.9619 11.4476 16.9691 11.7182C16.9763 11.9887 16.8685 12.2076 16.6458 12.3748L11.0208 16.7498C10.7152 16.9859 10.3749 17.104 9.99992 17.104C9.62492 17.104 9.28465 16.9859 8.97909 16.7498L3.35409 12.3748ZM8.97909 12.5415L4.18742 8.81234C3.75687 8.479 3.54159 8.0415 3.54159 7.49984C3.54159 6.95817 3.75687 6.52067 4.18742 6.18734L8.97909 2.45817C9.28465 2.22206 9.62492 2.104 9.99992 2.104C10.3749 2.104 10.7152 2.22206 11.0208 2.45817L15.8124 6.18734C16.243 6.52067 16.4583 6.95817 16.4583 7.49984C16.4583 8.0415 16.243 8.479 15.8124 8.81234L11.0208 12.5415C10.7152 12.7776 10.3749 12.8957 9.99992 12.8957C9.62492 12.8957 9.28465 12.7776 8.97909 12.5415ZM9.99992 11.2082L14.7916 7.49984L9.99992 3.7915L5.20826 7.49984L9.99992 11.2082Z"
                    fill="#27A979"
                  />
                </svg>
              )}
              value="20"
              label="Executions"
              iconColor="#27A979"
            />
            <StatCard
              icon={() => (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.35409 12.3748C3.13187 12.2082 3.02437 11.9896 3.03159 11.719C3.03881 11.4484 3.15326 11.2296 3.37492 11.0623C3.5277 10.9512 3.69437 10.8957 3.87492 10.8957C4.05548 10.8957 4.22215 10.9512 4.37492 11.0623L9.99992 15.4165L15.6249 11.0623C15.7777 10.9512 15.9444 10.8957 16.1249 10.8957C16.3055 10.8957 16.4721 10.9512 16.6249 11.0623C16.8471 11.229 16.9619 11.4476 16.9691 11.7182C16.9763 11.9887 16.8685 12.2076 16.6458 12.3748L11.0208 16.7498C10.7152 16.9859 10.3749 17.104 9.99992 17.104C9.62492 17.104 9.28465 16.9859 8.97909 16.7498L3.35409 12.3748ZM8.97909 12.5415L4.18742 8.81234C3.75687 8.479 3.54159 8.0415 3.54159 7.49984C3.54159 6.95817 3.75687 6.52067 4.18742 6.18734L8.97909 2.45817C9.28465 2.22206 9.62492 2.104 9.99992 2.104C10.3749 2.104 10.7152 2.22206 11.0208 2.45817L15.8124 6.18734C16.243 6.52067 16.4583 6.95817 16.4583 7.49984C16.4583 8.0415 16.243 8.479 15.8124 8.81234L11.0208 12.5415C10.7152 12.7776 10.3749 12.8957 9.99992 12.8957C9.62492 12.8957 9.28465 12.7776 8.97909 12.5415ZM9.99992 11.2082L14.7916 7.49984L9.99992 3.7915L5.20826 7.49984L9.99992 11.2082Z"
                    fill="#27A979"
                  />
                </svg>
              )}
              value="20"
              label="Open Bugs"
              iconColor="#27A979"
            />
          </div>

          {/* Filters Section */}
          <div className="flex gap-3 items-center">
            <div className="flex h-9 p-2 items-center gap-2 rounded-lg border border-[#D3D5D7]">
              <Search size={17} color="#737373" strokeWidth={2} />
              <input
                type="text"
                placeholder="Search bugs by ID, description, or feature..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-sm text-[#A3A3A3] placeholder-[#A3A3A3] bg-transparent outline-none flex-1"
              />
            </div>

            <button className="flex h-9 p-2 items-center gap-3 rounded-lg border border-[#D3D5D7] text-sm text-[#737373]">
              All Products
              <ChevronDown size={16} strokeWidth={1.5} />
            </button>

            <button className="flex h-9 p-2 items-center gap-3 rounded-lg border border-[#D3D5D7] text-sm text-[#737373]">
              All features
              <ChevronDown size={16} strokeWidth={1.5} />
            </button>

            <button className="flex h-9 p-2 items-center gap-3 rounded-lg border border-[#D3D5D7] text-sm text-[#737373]">
              All Severity
              <ChevronDown size={16} strokeWidth={1.5} />
            </button>

            <button className="flex h-9 p-2 items-center gap-3 rounded-lg border border-[#D3D5D7] text-sm text-[#737373]">
              All Status
              <ChevronDown size={16} strokeWidth={1.5} />
            </button>
          </div>

          {/* Table Section */}
          {viewMode === "table" && (
            <div className="border border-[#D3D5D7] rounded-lg overflow-hidden">
              {/* Table Header */}
              <div className="flex items-center px-5 py-5 bg-[#F9F9F9] border-b border-[#D3D5D7] text-sm font-medium text-[#737373]">
                <div className="flex-1 min-w-[100px]">Bug ID</div>
                <div className="flex-1 min-w-[200px]">Description</div>
                <div className="flex-1 min-w-[150px]">Feature</div>
                <div className="w-20">Severity</div>
                <div className="w-24">Status</div>
                <div className="flex-1 min-w-[140px]">Assigned to</div>
                <div className="w-28">Date</div>
                <div className="w-20">Actions</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-[#D3D5D7]">
                {filteredBugs.map((bug, idx) => (
                  <div
                    key={idx}
                    className="flex items-center px-5 py-4 text-sm hover:bg-[#F9F9F9] transition-colors"
                  >
                    <div className="flex-1 min-w-[100px] font-semibold text-[#146C78]">
                      {bug.id}
                    </div>
                    <div className="flex-1 min-w-[200px] text-[#404040]">
                      {bug.description}
                    </div>
                    <div className="flex-1 min-w-[150px] text-[#404040]">
                      {bug.feature}
                    </div>
                    <div className="w-20 flex items-center gap-1 text-[#EF4444] font-medium">
                      {getSeverityIcon(bug.severity)}
                      {bug.severity}
                    </div>
                    <div className="w-24">{getStatusBadge(bug.status)}</div>
                    <div className="flex-1 min-w-[140px] flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#E8F1F2] flex items-center justify-center text-xs font-medium text-[#105660]">
                        A
                      </div>
                      <span className="text-[#737373]">{bug.assignedTo}</span>
                    </div>
                    <div className="w-28 text-[#737373]">{bug.date}</div>
                    <div className="w-20">
                      <button
                        onClick={() => navigate(`/bugbed/${bug.id}`)}
                        className="px-2 py-1 text-xs font-medium text-white bg-[#146C78] rounded hover:bg-[#0F4F58] transition"
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Kanban View (placeholder) */}
          {viewMode === "kanban" && (
            <div className="flex items-center justify-center p-12 text-[#737373]">
              <p>Kanban view coming soon</p>
            </div>
          )}
        </div>
      </div>

      {/* Log Bug Modal */}
      <LogBugModal
        isOpen={isLogBugModalOpen}
        onClose={() => setIsLogBugModalOpen(false)}
      />
    </AppLayout>
  );
}
