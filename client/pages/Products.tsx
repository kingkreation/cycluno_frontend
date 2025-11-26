import { useState } from "react";
import type { TestCase } from "@shared/api";
import AppLayout from "../components/AppLayout";
import TestCaseTable from "../components/product/TestCaseTable";
import TestCaseDetailPanel from "../components/product/TestCaseDetailPanel";
import ExecuteEmptyState from "../components/product/ExecuteEmptyState";
import CreateExecutionModal from "../components/product/CreateExecutionModal";
import CreateTestCaseModal from "../components/product/CreateTestCaseModal";
import DeleteConfirmationModal from "../components/product/DeleteConfirmationModal";
import FilterModal, {
  type FilterOptions,
} from "../components/product/FilterModal";
import LogBugModal from "../components/product/LogBugModal";
import ReportView from "../components/product/ReportView";
import { typography } from "../lib/typography";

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
    scenario: "Verify login failure with invalid credentials",
    priority: "Medium",
    loggedBy: "Manual",
    created: "03/12/2014",
    feature: "User Authentication",
    description:
      "This test verifies that invalid credentials show an error message",
    testSteps: [
      "Open login page",
      "Enter invalid email",
      "Enter invalid password",
      "Click Login",
    ],
    testData: {
      email: "invalid@test.com",
      password: "Wrong123!",
    },
    expectedResult: "Error message is displayed: Invalid credentials",
  },
  {
    id: "TC-003",
    scenario: "Verify password reset functionality",
    priority: "High",
    loggedBy: "Manual",
    created: "04/12/2014",
    feature: "User Authentication",
    description: "User should be able to reset password via email",
    testSteps: [
      "Click Forgot Password",
      "Enter email",
      "Receive reset link",
      "Create new password",
    ],
    testData: {
      email: "john.doe@test.com",
    },
    expectedResult: "Password is reset successfully",
  },
  {
    id: "TC-004",
    scenario: "Verify product filter by category",
    priority: "Medium",
    loggedBy: "Manual",
    created: "05/12/2014",
    feature: "Product Catalog",
    description: "Products should be filtered by selected category",
    testSteps: [
      "Navigate to products",
      "Select a category",
      "Verify filtered results",
    ],
    testData: {
      category: "Electronics",
    },
    expectedResult: "Only products from selected category are shown",
  },
];

export default function Products() {
  const [testCases, setTestCases] = useState(mockTestCases);
  const [selectedTestCase, setSelectedTestCase] = useState<TestCase | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState<"design" | "execute" | "report">(
    "design",
  );
  const [isExecutionModalOpen, setIsExecutionModalOpen] = useState(false);
  const [isCreateTestCaseModalOpen, setIsCreateTestCaseModalOpen] =
    useState(false);
  const [isLogBugModalOpen, setIsLogBugModalOpen] = useState(false);
  const [failedTestCase, setFailedTestCase] = useState<TestCase | null>(null);
  const [editingTestCase, setEditingTestCase] = useState<TestCase | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<
    string | null
  >(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({
    priority: [],
    loggedBy: [],
  });
  const [executions, setExecutions] = useState<
    Array<{
      id: string;
      name: string;
      total: number;
      passed: number;
      failed: number;
      pending: number;
      status: "completed" | "pending" | "in-progress";
      date: string;
    }>
  >([]);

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

  const handleAddTestCase = (newTestCase: (typeof mockTestCases)[0]) => {
    setTestCases([...testCases, newTestCase]);
    setIsCreateTestCaseModalOpen(false);
  };

  return (
    <AppLayout>
      <div className="flex-1 overflow-y-auto bg-white">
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
            (executions.length === 0 ? (
              <div className="space-y-4">
                <ExecuteEmptyState
                  onStartExecuting={() => setIsExecutionModalOpen(true)}
                />
                <div className="mt-8 pt-8 border-t border-[#D3D5D7]">
                  <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-[#262626]">
                          Execution Failed
                        </h3>
                        <p className="text-sm text-[#737373]">
                          Test case TC-001 failed. Click below to log a bug for
                          this failure.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setFailedTestCase(mockTestCases[0]);
                          setIsLogBugModalOpen(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-[#EF4444] text-white rounded-lg font-medium hover:bg-[#DC2626] transition whitespace-nowrap"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10 5V15M5 10H15"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Log Bug
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-[#262626]">
                    Execution History ({executions.length})
                  </h3>
                  <button
                    onClick={() => setIsExecutionModalOpen(true)}
                    className="px-4 py-2 bg-[#146C78] text-white rounded-lg font-medium hover:bg-[#105660] transition"
                  >
                    New Execution
                  </button>
                </div>
                <div className="border-[0.6px] border-[#D3D5D7] rounded-xl overflow-hidden bg-white">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 bg-[#F9F9F9] border-b-[0.6px] border-[#D3D5D7] items-center">
                    <div className="col-span-4">
                      <span className="text-sm font-medium text-[#737373]">
                        Execution Name
                      </span>
                    </div>
                    <div className="col-span-1 text-center">
                      <span className="text-sm font-medium text-[#737373]">
                        Total
                      </span>
                    </div>
                    <div className="col-span-1 text-center">
                      <span className="text-sm font-medium text-[#737373]">
                        Passed
                      </span>
                    </div>
                    <div className="col-span-1 text-center">
                      <span className="text-sm font-medium text-[#737373]">
                        Failed
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <span className="text-sm font-medium text-[#737373]">
                        Status
                      </span>
                    </div>
                    <div className="col-span-2 text-left">
                      <span className="text-sm font-medium text-[#737373]">
                        Date
                      </span>
                    </div>
                    <div className="col-span-2 text-right">
                      <span className="text-sm font-medium text-[#737373]">
                        Action
                      </span>
                    </div>
                  </div>

                  {/* Table Body */}
                  <div className="divide-y divide-[#F1F2F3]">
                    {executions.map((execution) => (
                      <div
                        key={execution.id}
                        className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-[#F9F9F9] transition-colors items-center"
                      >
                        <div className="col-span-4">
                          <p className="text-base font-medium text-[#404040] truncate">
                            {execution.name}
                          </p>
                        </div>
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-medium text-[#404040]">
                            {execution.total}
                          </span>
                        </div>
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-medium text-[#404040]">
                            {execution.passed}
                          </span>
                        </div>
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-medium text-[#404040]">
                            {execution.failed}
                          </span>
                        </div>
                        <div className="col-span-1 flex justify-center">
                          <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7F2] rounded-2xl">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#176549]"></div>
                            <span className="text-xs font-medium text-[#176549]">
                              Completed
                            </span>
                          </div>
                        </div>
                        <div className="col-span-2 text-left">
                          <span className="text-sm font-medium text-[#404040]">
                            {execution.date}
                          </span>
                        </div>
                        <div className="col-span-2 flex justify-end">
                          <button className="px-3 py-2 bg-[#146C78] text-white text-xs font-medium rounded-lg hover:bg-[#105660] transition-colors whitespace-nowrap">
                            View Report
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

          {activeTab === "report" && <ReportView />}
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
          testCases={mockTestCases}
          onExecute={(execution) => {
            setExecutions([execution, ...executions]);
            setIsExecutionModalOpen(false);
          }}
        />

        {/* Log Bug Modal */}
        <LogBugModal
          isOpen={isLogBugModalOpen}
          onClose={() => {
            setIsLogBugModalOpen(false);
            setFailedTestCase(null);
          }}
          testCase={failedTestCase || undefined}
          isAIGenerated={true}
          productId={mockProduct.id}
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
      </div>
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
        fill="currentColor"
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
        d="M2 7.5C2 4.18629 4.68629 1.5 8 1.5C11.3137 1.5 14 4.18629 14 7.5C14 10.8137 11.3137 13.5 8 13.5C4.68629 13.5 2 10.8137 2 7.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 11V4.5M5.5 7.5H10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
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
        d="M3 2H13C13.5304 2 14.0391 2.21071 14.4142 2.58579C14.7893 2.96086 15 3.46957 15 4V12C15 12.5304 14.7893 13.0391 14.4142 13.4142C14.0391 13.7893 13.5304 14 13 14H3C2.46957 14 1.96086 13.7893 1.58579 13.4142C1.21071 13.0391 1 12.5304 1 12V4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 10L11 7L6 4V10Z" fill="currentColor" />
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
