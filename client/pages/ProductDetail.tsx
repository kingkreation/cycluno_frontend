import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { TestCase } from "@shared/api";
import AppLayout from "../components/AppLayout";
import TestCaseTable from "../components/product/TestCaseTable";
import TestCaseDetailPanel from "../components/product/TestCaseDetailPanel";
import ExecuteEmptyState from "../components/product/ExecuteEmptyState";
import ExecutionHistoryTable from "../components/product/ExecutionHistoryTable";
import CreateExecutionModal from "../components/product/CreateExecutionModal";
import CreateTestCaseModal from "../components/product/CreateTestCaseModal";
import DeleteConfirmationModal from "../components/product/DeleteConfirmationModal";
import FilterModal, {
  type FilterOptions,
} from "../components/product/FilterModal";
import ReportView from "../components/product/ReportView";
import { typography } from "../lib/typography";

// Mock data for product
const mockProduct = {
  id: 1,
  name: "Moniepoint",
  description: "Customer onboarding and payments platform",
  createdDate: "12th May 2021",
  stats: {
    totalFeatures: 20,
    testCases: 20,
    executions: 20,
    openBugs: 20,
  },
};

const mockExecutions = [
  {
    id: "exec-1",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    pending: 20,
    status: "completed" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-2",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    pending: 20,
    status: "pending" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-3",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    pending: 20,
    status: "passed" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-4",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    pending: 20,
    status: "passed" as const,
    date: "2024-10-11 12:56",
  },
];

// Mock test cases data
const mockTestCases: TestCase[] = [
  {
    id: "TC-001",
    scenario: "Verify successful login with valid credentials",
    priority: "High",
    loggedBy: "Manual",
    created: "02/12/2014",
    feature: "User Authentication",
    description:
      "This test verifies that the authentication engine validates correct credentials and loads the user's dashboard on success",
    testSteps: [
      "Open login page",
      "Enter valid email",
      "Enter valid password",
      "Click Login",
      "Redirect to dashboard",
    ],
    testData: {
      email: "john.doe@test.com",
      password: "Test123!",
    },
    expectedResult:
      "User is redirected to dashboard and the user dashboard loads successfully",
  },
  {
    id: "TC-002",
    scenario: "Verify successful login with valid credentials",
    priority: "Medium",
    loggedBy: "Manual",
    created: "02/12/2014",
    feature: "User Authentication",
    description:
      "This test verifies that the authentication engine validates correct credentials and loads the user's dashboard on success",
    testSteps: [
      "Open login page",
      "Enter valid email",
      "Enter valid password",
      "Click Login",
      "Redirect to dashboard",
    ],
    testData: {
      email: "john.doe@test.com",
      password: "Test123!",
    },
    expectedResult:
      "User is redirected to dashboard and the user dashboard loads successfully",
  },
  {
    id: "TC-003",
    scenario: "Verify successful login with valid credentials",
    priority: "Low",
    loggedBy: "Manual",
    created: "02/12/2014",
    feature: "User Authentication",
    description:
      "This test verifies that the authentication engine validates correct credentials and loads the user's dashboard on success",
    testSteps: [
      "Open login page",
      "Enter valid email",
      "Enter valid password",
      "Click Login",
      "Redirect to dashboard",
    ],
    testData: {
      email: "john.doe@test.com",
      password: "Test123!",
    },
    expectedResult:
      "User is redirected to dashboard and the user dashboard loads successfully",
  },
  {
    id: "TC-004",
    scenario: "Verify successful login with valid credentials",
    priority: "Medium",
    loggedBy: "Manual",
    created: "02/12/2014",
    feature: "User Authentication",
    description:
      "This test verifies that the authentication engine validates correct credentials and loads the user's dashboard on success",
    testSteps: [
      "Open login page",
      "Enter valid email",
      "Enter valid password",
      "Click Login",
      "Redirect to dashboard",
    ],
    testData: {
      email: "john.doe@test.com",
      password: "Test123!",
    },
    expectedResult:
      "User is redirected to dashboard and the user dashboard loads successfully",
  },
];

export default function ProductDetail() {
  const location = useLocation();
  const [testCases, setTestCases] = useState(mockTestCases);
  const [selectedTestCase, setSelectedTestCase] = useState<TestCase | null>(null);
  const [activeTab, setActiveTab] = useState<"design" | "execute" | "report">(
    (location.state?.activeTab as "design" | "execute" | "report") || "design",
  );
  const [isExecutionModalOpen, setIsExecutionModalOpen] = useState(false);
  const [isCreateTestCaseModalOpen, setIsCreateTestCaseModalOpen] =
    useState(false);
  const [editingTestCase, setEditingTestCase] = useState<TestCase | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<
    string | null
  >(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({
    priority: [],
    loggedBy: [],
  });

  const handleAddTestCase = (newTestCase: TestCase) => {
    setTestCases([...testCases, newTestCase]);
    setIsCreateTestCaseModalOpen(false);
  };

  const handleEditTestCase = (testCase: TestCase) => {
    setEditingTestCase(testCase);
    setIsCreateTestCaseModalOpen(true);
  };

  const handleUpdateTestCase = (updatedTestCase: TestCase) => {
    setTestCases(
      testCases.map((tc) =>
        tc.id === updatedTestCase.id ? updatedTestCase : tc,
      ),
    );
    setEditingTestCase(null);
    setIsCreateTestCaseModalOpen(false);
  };

  const handleDeleteTestCase = (testCaseId: string) => {
    setTestCases(testCases.filter((tc) => tc.id !== testCaseId));
    setDeleteConfirmationId(null);
  };

  const handleApplyFilters = (filters: FilterOptions) => {
    setActiveFilters(filters);
  };

  const handleBulkDelete = (testCaseIds: string[]) => {
    setTestCases(testCases.filter((tc) => !testCaseIds.includes(tc.id)));
  };

  return (
    <AppLayout>
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 px-7 py-4 border-b-[0.6px] border-[#D3D5D7] bg-white">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.70434 8.99992H3.12101C2.77874 9.00186 2.45114 9.13918 2.20981 9.3819C1.96847 9.62461 1.833 9.95298 1.83301 10.2953V12.8786C1.83283 13.0478 1.86603 13.2153 1.93069 13.3717C1.99536 13.528 2.09023 13.6701 2.20986 13.7897C2.3295 13.9094 2.47156 14.0042 2.6279 14.0689C2.78425 14.1336 2.95182 14.1668 3.12101 14.1666H5.70434C6.04666 14.1669 6.37517 14.0316 6.61785 13.7901C6.86053 13.5487 6.9976 13.2209 6.99901 12.8786V10.2953C6.99918 10.1252 6.96582 9.95675 6.90082 9.7996C6.83581 9.64244 6.74046 9.49965 6.6202 9.37939C6.49994 9.25914 6.35715 9.16378 6.2 9.09878C6.04284 9.03378 5.87441 9.00041 5.70434 9.00059V8.99992ZM5.70434 1.83325H3.12101C2.95182 1.83308 2.78425 1.86627 2.6279 1.93094C2.47156 1.9956 2.3295 2.09047 2.20986 2.21011C2.09023 2.32974 1.99536 2.4718 1.93069 2.62815C1.86603 2.7845 1.83283 2.95206 1.83301 3.12125V5.70459C1.83265 6.04691 1.96803 6.37541 2.20946 6.61809C2.45089 6.86077 2.77869 6.99784 3.12101 6.99925H5.70434C5.87441 6.99943 6.04284 6.96606 6.2 6.90106C6.35715 6.83606 6.49994 6.7407 6.6202 6.62044C6.74046 6.50019 6.83581 6.3574 6.90082 6.20024C6.96582 6.04309 6.99918 5.87465 6.99901 5.70459V3.12125C6.9976 2.77893 6.86053 2.45114 6.61785 2.2097C6.37517 1.96827 6.04666 1.8329 5.70434 1.83325ZM12.8783 1.83325H10.295C9.95269 1.8329 9.62419 1.96827 9.3815 2.2097C9.13882 2.45114 9.00175 2.77893 9.00034 3.12125V5.70459C9.00052 6.0479 9.13698 6.3771 9.37974 6.61986C9.62249 6.86262 9.9517 6.99908 10.295 6.99925H12.8783C13.2207 6.99784 13.5485 6.86133 13.7951 6.6128C14.0417 6.36426 14.1838 6.02892 14.1825 5.68475V3.12125C14.1867 2.77705 14.0448 2.44189 13.7993 2.19217C13.5537 1.94245 13.2182 1.79862 12.8738 1.80325H12.8783Z"
            stroke="#737373"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={`${typography.body} text-[#737373]`}>Dashboard</span>
        <span className={`${typography.body} text-[#737373] font-light`}>
          /
        </span>
        <span className={`${typography.body} text-[#737373]`}>Products</span>
        <span className={`${typography.body} text-[#737373] font-light`}>
          /
        </span>
        <span className={`${typography.body} text-[#737373]`}>
          {mockProduct.name}
        </span>
      </div>

      {/* Content Area */}
      <div className="bg-white">
        <div className="p-7">
          {/* Product Header */}
          <div className="flex flex-col gap-3 mb-5">
            <h1 className="text-2xl font-bold text-[#262626]">
              {mockProduct.name}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base text-[#A3A3A3] font-medium">
                {mockProduct.description}
              </span>
              <div className="w-1 h-1 rounded-full bg-[#404040]"></div>
              <span className="text-base text-[#105660] font-medium">
                Created : {mockProduct.createdDate}
              </span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="flex gap-5 mb-5 flex-wrap">
            <StatCard
              icon={<LayersIcon />}
              count={mockProduct.stats.totalFeatures}
              label="Total Features"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockProduct.stats.testCases}
              label="Test Cases"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockProduct.stats.executions}
              label="Executions"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockProduct.stats.openBugs}
              label="Open Bugs"
            />
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-8 border-b-[0.6px] border-[#D3D5D7] mb-8">
            <button
              onClick={() => setActiveTab("design")}
              className={`flex items-center gap-3 py-4 px-2 border-b-2 transition-colors ${
                activeTab === "design"
                  ? "border-[#146C78] text-[#146C78]"
                  : "border-transparent text-[#A3A3A3]"
              }`}
            >
              <DesignIcon />
              <span className="text-base font-medium">Design</span>
            </button>
            <button
              onClick={() => setActiveTab("execute")}
              className={`flex items-center gap-3 py-4 px-2 border-b-2 transition-colors ${
                activeTab === "execute"
                  ? "border-[#146C78] text-[#146C78]"
                  : "border-transparent text-[#A3A3A3]"
              }`}
            >
              <ExecuteIcon />
              <span className="text-base font-medium">Execute</span>
            </button>
            <button
              onClick={() => setActiveTab("report")}
              className={`flex items-center gap-3 py-4 px-2 border-b-2 transition-colors ${
                activeTab === "report"
                  ? "border-[#146C78] text-[#146C78]"
                  : "border-transparent text-[#A3A3A3]"
              }`}
            >
              <ReportIcon />
              <span className="text-base font-medium">Report</span>
            </button>
          </div>

          {/* Test Cases Table */}
          {activeTab === "design" && (
            <TestCaseTable
              testCases={testCases}
              onViewTestCase={(testCase) => setSelectedTestCase(testCase)}
              onAddTests={() => {
                setEditingTestCase(null);
                setIsCreateTestCaseModalOpen(true);
              }}
              onEditTestCase={handleEditTestCase}
              onDeleteTestCase={setDeleteConfirmationId}
              onFilterChange={setIsFilterModalOpen}
              onBulkDelete={handleBulkDelete}
              activeFilters={activeFilters}
            />
          )}

          {activeTab === "execute" &&
            (mockExecutions.length === 0 ? (
              <ExecuteEmptyState
                onStartExecuting={() => setIsExecutionModalOpen(true)}
              />
            ) : (
              <ExecutionHistoryTable
                productId={mockProduct.id}
                executions={mockExecutions}
                onStartNew={() => setIsExecutionModalOpen(true)}
              />
            ))}

          {activeTab === "report" && <ReportView />}
        </div>
      </div>

      {/* Test Case Detail Panel */}
      {selectedTestCase && (
        <TestCaseDetailPanel
          testCase={selectedTestCase}
          onClose={() => setSelectedTestCase(null)}
          onEdit={(testCase) => {
            handleEditTestCase(testCase);
            setSelectedTestCase(null);
          }}
          onDelete={(testCaseId) => setDeleteConfirmationId(testCaseId)}
        />
      )}

      {/* Create Execution Modal */}
      <CreateExecutionModal
        isOpen={isExecutionModalOpen}
        onClose={() => setIsExecutionModalOpen(false)}
        testCases={testCases}
      />

      {/* Create/Edit Test Case Modal */}
      <CreateTestCaseModal
        isOpen={isCreateTestCaseModalOpen}
        onClose={() => {
          setIsCreateTestCaseModalOpen(false);
          setEditingTestCase(null);
        }}
        onCreateTestCase={handleAddTestCase}
        onUpdateTestCase={handleUpdateTestCase}
        existingTestCases={testCases}
        editingTestCase={editingTestCase}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteConfirmationId !== null}
        title="Delete Test Case"
        description="Are you sure you want to delete this test case? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous={true}
        onConfirm={() => {
          if (deleteConfirmationId) {
            handleDeleteTestCase(deleteConfirmationId);
          }
        }}
        onCancel={() => setDeleteConfirmationId(null)}
      />

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
      />
    </AppLayout>
  );
}

function StatCard({
  icon,
  count,
  label,
}: {
  icon: React.ReactNode;
  count: number;
  label: string;
}) {
  return (
    <div className="flex-1 min-w-[200px] flex items-center gap-3 p-3 border-[0.6px] border-[#D3D5D7] rounded-xl bg-white">
      <div className="p-1.5 bg-[#F6F9FA] rounded-lg">{icon}</div>
      <div className="flex flex-col gap-4">
        <div className="text-xl font-bold text-[#262626]">{count}</div>
        <div className="text-sm text-[#A3A3A3] font-medium">{label}</div>
      </div>
    </div>
  );
}

function LayersIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.35409 12.375C3.13187 12.2084 3.02437 11.9897 3.03159 11.7192C3.03881 11.4486 3.15326 11.2297 3.37492 11.0625C3.5277 10.9514 3.69437 10.8959 3.87492 10.8959C4.05548 10.8959 4.22215 10.9514 4.37492 11.0625L9.99992 15.4167L15.6249 11.0625C15.7777 10.9514 15.9444 10.8959 16.1249 10.8959C16.3055 10.8959 16.4721 10.9514 16.6249 11.0625C16.8471 11.2292 16.9619 11.4478 16.9691 11.7184C16.9763 11.9889 16.8685 12.2078 16.6458 12.375L11.0208 16.75C10.7152 16.9861 10.3749 17.1042 9.99992 17.1042C9.62492 17.1042 9.28465 16.9861 8.97909 16.75L3.35409 12.375ZM8.97909 12.5417L4.18742 8.81252C3.75687 8.47919 3.54159 8.04169 3.54159 7.50002C3.54159 6.95835 3.75687 6.52085 4.18742 6.18752L8.97909 2.45835C9.28465 2.22224 9.62492 2.10419 9.99992 2.10419C10.3749 2.10419 10.7152 2.22224 11.0208 2.45835L15.8124 6.18752C16.243 6.52085 16.4583 6.95835 16.4583 7.50002C16.4583 8.04169 16.243 8.47919 15.8124 8.81252L11.0208 12.5417C10.7152 12.7778 10.3749 12.8959 9.99992 12.8959C9.62492 12.8959 9.28465 12.7778 8.97909 12.5417ZM9.99992 11.2084L14.7916 7.50002L9.99992 3.79169L5.20826 7.50002L9.99992 11.2084Z"
        fill="#27A979"
      />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 8C1 9.85652 1.7375 11.637 3.05025 12.9497C4.36301 14.2625 6.14348 15 8 15C9.85652 15 11.637 14.2625 12.9497 12.9497C14.2625 11.637 15 9.85652 15 8C15 6.14348 14.2625 4.36301 12.9497 3.05025C11.637 1.7375 9.85652 1 8 1C6.14348 1 4.36301 1.7375 3.05025 3.05025C1.7375 4.36301 1 6.14348 1 8Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      <path
        d="M4.33301 7.99992C4.33301 8.97238 4.71932 9.90501 5.40695 10.5926C6.09458 11.2803 7.02721 11.6666 7.99967 11.6666C8.97214 11.6666 9.90477 11.2803 10.5924 10.5926C11.28 9.90501 11.6663 8.97238 11.6663 7.99992C11.6663 7.02746 11.28 6.09483 10.5924 5.40719C9.90477 4.71956 8.97214 4.33325 7.99967 4.33325C7.02721 4.33325 6.09458 4.71956 5.40695 5.40719C4.71932 6.09483 4.33301 7.02746 4.33301 7.99992Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      <path
        d="M11.417 6.66671H14.8736M11.417 9.33338H14.8736M1.12695 9.33338H4.58362M4.58362 6.66671H1.12695M6.66695 11.4167V14.8734M9.33362 11.4167V14.8734M6.66695 4.58338V1.12671M9.33362 4.58338V1.12671"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExecuteIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.33366 10.6666C3.75633 10.6666 1.66699 8.57725 1.66699 5.99992C1.66699 3.42259 3.75633 1.33325 6.33366 1.33325C8.91099 1.33325 11.0003 3.42259 11.0003 5.99992"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M14.6667 6H6V14.6667H14.6667V6Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_268_5042)">
        <path
          d="M12.5 2.5H12.415V3.5H12.5C12.6326 3.5 12.7598 3.55268 12.8536 3.64645C12.9473 3.74021 13 3.86739 13 4V14C13 14.1326 12.9473 14.2598 12.8536 14.3536C12.7598 14.4473 12.6326 14.5 12.5 14.5H3.5C3.36739 14.5 3.24021 14.4473 3.14645 14.3536C3.05268 14.2598 3 14.1326 3 14V4C3 3.86739 3.05268 3.74021 3.14645 3.64645C3.24021 3.55268 3.36739 3.5 3.5 3.5H3.585V2.5H3.5C3.10218 2.5 2.72064 2.65804 2.43934 2.93934C2.15804 3.22064 2 3.60218 2 4V14C2 14.3978 2.15804 14.7794 2.43934 15.0607C2.72064 15.342 3.10218 15.5 3.5 15.5H12.5C12.8978 15.5 13.2794 15.342 13.5607 15.0607C13.842 14.7794 14 14.3978 14 14V4C14 3.60218 13.842 3.22064 13.5607 2.93934C13.2794 2.65804 12.8978 2.5 12.5 2.5Z"
          fill="currentColor"
        />
        <path
          d="M11.5 1.5H10V0H6V1.5H4.5V4.5H11.5V1.5ZM10.5 3.5H5.5V2.5H7V1H9V2.5H10.5V3.5Z"
          fill="currentColor"
        />
        <path
          d="M5 6.5H11V7.5H5V6.5ZM5 9H11V10H5V9ZM5 11.5H11V12.5H5V11.5Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_268_5042">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
