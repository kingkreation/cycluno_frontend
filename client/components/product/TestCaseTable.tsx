import { useState } from "react";
import type { TestCase } from "@shared/api";
import type { FilterOptions } from "./FilterModal";

interface TestCaseTableProps {
  testCases: TestCase[];
  onViewTestCase: (testCase: TestCase) => void;
  onAddTests?: () => void;
  onEditTestCase?: (testCase: TestCase) => void;
  onDeleteTestCase?: (testCaseId: string) => void;
  onFilterChange?: (showFilter: boolean) => void;
  onBulkDelete?: (testCaseIds: string[]) => void;
  activeFilters?: FilterOptions;
}

export default function TestCaseTable({
  testCases,
  onViewTestCase,
  onAddTests,
  onEditTestCase,
  onDeleteTestCase,
  onFilterChange,
  onBulkDelete,
  activeFilters = { priority: [], loggedBy: [] },
}: TestCaseTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCases, setSelectedCases] = useState<Set<string>>(new Set());
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);
  const [showBulkActionsMenu, setShowBulkActionsMenu] = useState(false);

  const filteredTestCases = testCases.filter((testCase) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      testCase.id.toLowerCase().includes(query) ||
      testCase.scenario.toLowerCase().includes(query) ||
      testCase.feature.toLowerCase().includes(query);

    const matchesPriorityFilter =
      activeFilters.priority.length === 0 ||
      activeFilters.priority.includes(testCase.priority);
    const matchesLoggedByFilter =
      activeFilters.loggedBy.length === 0 ||
      activeFilters.loggedBy.includes(testCase.loggedBy);

    return matchesSearch && matchesPriorityFilter && matchesLoggedByFilter;
  });

  const handleSelectAll = () => {
    if (selectedCases.size === filteredTestCases.length) {
      setSelectedCases(new Set());
    } else {
      setSelectedCases(new Set(filteredTestCases.map((tc) => tc.id)));
    }
  };

  const handleSelectTestCase = (testCaseId: string) => {
    const newSelected = new Set(selectedCases);
    if (newSelected.has(testCaseId)) {
      newSelected.delete(testCaseId);
    } else {
      newSelected.add(testCaseId);
    }
    setSelectedCases(newSelected);
  };

  const handleBulkDelete = () => {
    if (onBulkDelete && selectedCases.size > 0) {
      onBulkDelete(Array.from(selectedCases));
      setSelectedCases(new Set());
      setShowBulkDeleteConfirm(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Bulk Delete Confirmation Dialog */}
      {showBulkDeleteConfirm && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-5 z-40"
            onClick={() => setShowBulkDeleteConfirm(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[501px] overflow-hidden flex flex-col">
              <div className="px-7 py-8 border-b border-[#F1F2F3]">
                <div className="flex items-center justify-between">
                  <h2 className="text-[32px] font-semibold text-[#262626] leading-[125%]">
                    Delete {selectedCases.size} Test Case
                    {selectedCases.size > 1 ? "s" : ""}
                  </h2>
                  <button
                    onClick={() => setShowBulkDeleteConfirm(false)}
                    className="flex items-center justify-center w-10 h-10 text-[#737373] hover:text-[#262626] transition-colors"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 5L5 15M5 5L15 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="px-7 py-7">
                <p className="text-base text-[#737373] leading-[150%]">
                  Are you sure you want to delete {selectedCases.size} test case
                  {selectedCases.size > 1 ? "s" : ""}? This action cannot be
                  undone.
                </p>
              </div>
              <div className="px-7 py-5 border-t border-[#F1F2F3] flex items-center justify-end gap-3">
                <button
                  onClick={() => setShowBulkDeleteConfirm(false)}
                  className="px-5 py-3 text-[#146C78] font-medium rounded-lg border border-[#D3D5D7] hover:bg-[#F9F9F9] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="px-5 py-3 bg-[#EF4444] text-white font-medium rounded-lg hover:bg-[#DC2626] transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Controls */}
      <div className="flex justify-end items-center gap-7">
        {isSearchOpen && (
          <div className="flex items-center gap-2 px-3 py-2 border-[0.6px] border-[#D3D5D7] rounded-lg bg-white">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.16683 15C12.3885 15 15.0002 12.3884 15.0002 9.16671C15.0002 5.94505 12.3885 3.33337 9.16683 3.33337C5.94517 3.33337 3.3335 5.94505 3.3335 9.16671C3.3335 12.3884 5.94517 15 9.16683 15Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.667 16.6667L14.167 14.1667"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by ID, scenario, or feature..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="outline-none text-base bg-transparent placeholder:text-[#A3A3A3] flex-1"
            />
            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
              }}
              className="text-[#737373] hover:text-[#262626] transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 4L4 12M12 12L4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
        {!isSearchOpen && (
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2.5 py-2 text-[#737373] hover:text-[#262626] transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.16683 15C12.3885 15 15.0002 12.3884 15.0002 9.16671C15.0002 5.94505 12.3885 3.33337 9.16683 3.33337C5.94517 3.33337 3.3335 5.94505 3.3335 9.16671C3.3335 12.3884 5.94517 15 9.16683 15Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.667 16.6667L14.167 14.1667"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-base font-medium">Search</span>
          </button>
        )}
        <button
          onClick={() => onFilterChange && onFilterChange(true)}
          className="flex items-center gap-2.5 py-2 text-[#737373] hover:text-[#262626] transition-colors"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 19 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.92129 1.78125H15.079C15.6071 1.78125 16.0583 1.78125 16.4193 1.82637C16.8017 1.87467 17.1714 1.98312 17.4754 2.26812C17.7842 2.55867 17.9069 2.92046 17.9607 3.2965C18.0106 3.64246 18.0106 4.07233 18.0106 4.56317V5.1775C18.0106 5.56462 18.0106 5.89792 17.9821 6.17737C17.9504 6.47821 17.8831 6.75925 17.72 7.02921C17.5577 7.29758 17.34 7.49233 17.0883 7.6665C16.8516 7.83117 16.55 8.00137 16.1937 8.20167L13.8646 9.51267C13.3342 9.81112 13.1497 9.91879 13.0262 10.0257C12.7436 10.2711 12.5813 10.5442 12.5053 10.8854C12.4729 11.0319 12.4689 11.2155 12.4689 11.7745V13.9373C12.4689 14.6506 12.4689 15.2562 12.3953 15.7225C12.3177 16.2173 12.1364 16.6923 11.6614 16.9892C11.1967 17.2797 10.6861 17.2528 10.1889 17.1348C9.70995 17.0216 9.12016 16.7905 8.41241 16.5142L8.34433 16.4872C8.01183 16.3574 7.72208 16.2442 7.49249 16.1255C7.24549 15.998 7.01591 15.8397 6.84095 15.5927C6.66283 15.3425 6.59237 15.0749 6.55991 14.801C6.53141 14.5516 6.53141 14.2524 6.53141 13.9183V11.7745C6.53141 11.2155 6.52825 11.0319 6.495 10.8854C6.4233 10.5483 6.23972 10.2453 5.97408 10.0257C5.85058 9.91879 5.66533 9.81112 5.1357 9.51267L2.80662 8.20167C2.45037 8.00137 2.14875 7.83117 1.91204 7.6665C1.66029 7.49233 1.44258 7.29758 1.28029 7.02921C1.1172 6.75925 1.04991 6.47742 1.01904 6.17737C0.989746 5.89871 0.989746 5.56462 0.989746 5.1775V4.56317C0.989746 4.07233 0.989746 3.64246 1.03962 3.2965C1.09345 2.92046 1.21616 2.55867 1.52491 2.26812C1.82891 1.98312 2.19783 1.87467 2.581 1.82637C2.97395 1.79125 3.50127 1.78125 3.92129 1.78125Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-base font-medium">Filter</span>
        </button>
        <div className="relative">
          <button
            onClick={() => setShowBulkActionsMenu(!showBulkActionsMenu)}
            className={`flex items-center gap-2.5 py-2 px-2 transition-colors border-[0.6px] border-[#D3D5D7] rounded-lg ${
              selectedCases.size > 0
                ? "text-[#262626] bg-[#F9F9F9]"
                : "text-[#A3A3A3] cursor-not-allowed opacity-50"
            }`}
            disabled={selectedCases.size === 0}
          >
            <span className="text-sm font-medium">
              Bulk Actions
              {selectedCases.size > 0 && ` (${selectedCases.size})`}
            </span>
            <svg
              width="16"
              height="11"
              viewBox="0 0 16 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 2.94641L8 8.05355L3 2.94641"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {showBulkActionsMenu && selectedCases.size > 0 && (
            <div className="absolute right-0 top-full mt-2 bg-white border border-[#D3D5D7] rounded-lg shadow-lg z-40">
              <button
                onClick={() => {
                  setShowBulkActionsMenu(false);
                  setShowBulkDeleteConfirm(true);
                }}
                className="w-full px-4 py-2 text-left text-[#EF4444] hover:bg-[#FFF5F5] transition-colors text-sm font-medium"
              >
                Delete Selected
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Feature Group */}
      <div className="flex flex-col border-[0.6px] border-[#D3D5D7] rounded-xl overflow-hidden">
        {/* Feature Header */}
        <div className="flex items-center justify-between px-4 py-4 bg-white border-b-[0.6px] border-[#D3D5D7]">
          <span className="text-base font-semibold text-[#262626]">
            User Authentication • {testCases.length} test cases
          </span>
          <button
            onClick={onAddTests}
            className="flex items-center gap-2 px-3 py-3 bg-[#146C78] text-white rounded-lg hover:bg-[#105660] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 12.75C6 12.9489 6.07902 13.1397 6.21967 13.2803C6.36032 13.421 6.55109 13.5 6.75 13.5C6.94891 13.5 7.13968 13.421 7.28033 13.2803C7.42098 13.1397 7.5 12.9489 7.5 12.75V7.5H12.75C12.9489 7.5 13.1397 7.42098 13.2803 7.28033C13.421 7.13968 13.5 6.94891 13.5 6.75C13.5 6.55109 13.421 6.36032 13.2803 6.21967C13.1397 6.07902 12.9489 6 12.75 6H7.5V0.75C7.5 0.551088 7.42098 0.360322 7.28033 0.21967C7.13968 0.0790176 6.94891 0 6.75 0C6.55109 0 6.36032 0.0790176 6.21967 0.21967C6.07902 0.360322 6 0.551088 6 0.75V6H0.75C0.551088 6 0.360322 6.07902 0.21967 6.21967C0.0790176 6.36032 0 6.55109 0 6.75C0 6.94891 0.0790176 7.13968 0.21967 7.28033C0.360322 7.42098 0.551088 7.5 0.75 7.5H6V12.75Z"
                fill="white"
              />
            </svg>
            <span className="text-sm font-medium">Add Tests</span>
          </button>
        </div>

        {/* Table Header */}
        <div className="flex items-center justify-between px-4 py-5 bg-[#F9F9F9] border-b-[0.6px] border-[#D3D5D7]">
          <div className="flex items-center gap-2 w-[104px]">
            <button
              onClick={handleSelectAll}
              className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
                selectedCases.size === filteredTestCases.length &&
                filteredTestCases.length > 0
                  ? "bg-[#146C78] border-[#146C78]"
                  : "border-[#D3D5D7] bg-white hover:border-[#146C78]"
              }`}
            >
              {selectedCases.size === filteredTestCases.length &&
                filteredTestCases.length > 0 && (
                  <svg
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
            </button>
            <span className="text-sm font-medium text-[#737373]">Case ID</span>
          </div>
          <div className="w-[180px]">
            <span className="text-sm font-medium text-[#737373]">Scenario</span>
          </div>
          <div className="w-[76px]">
            <span className="text-sm font-medium text-[#737373]">Priority</span>
          </div>
          <div className="w-[73px]">
            <span className="text-sm font-medium text-[#737373]">
              Logged By
            </span>
          </div>
          <div className="w-[83px]">
            <span className="text-sm font-medium text-[#737373]">Created</span>
          </div>
          <div className="w-[101px]">
            <span className="text-sm font-medium text-[#737373]">Actions</span>
          </div>
        </div>

        {/* Table Rows */}
        <div className="flex flex-col">
          {filteredTestCases.length > 0 ? (
            filteredTestCases.map((testCase, index) => (
              <div
                key={testCase.id}
                className={`flex items-center justify-between px-4 py-5 ${
                  index % 2 === 0 ? "bg-[#E8F1F2]" : "bg-white"
                } ${
                  index !== filteredTestCases.length - 1
                    ? "border-b border-[#F1F2F3]"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2.5 w-[104px]">
                  <button
                    onClick={() => handleSelectTestCase(testCase.id)}
                    className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
                      selectedCases.has(testCase.id)
                        ? "bg-[#146C78] border-[#146C78]"
                        : "border-[#D3D5D7] bg-white hover:border-[#146C78]"
                    }`}
                  >
                    {selectedCases.has(testCase.id) && (
                      <svg
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 4L3.5 6.5L9 1"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                  <span className="text-base font-medium text-[#146C78]">
                    {testCase.id}
                  </span>
                </div>
                <div className="w-[180px]">
                  <span className="text-base font-medium text-[#404040] line-clamp-2">
                    {testCase.scenario}
                  </span>
                </div>
                <div className="w-[76px] flex items-center gap-1">
                  <PriorityFlag priority={testCase.priority} />
                  <span className="text-sm font-medium text-[#404040]">
                    {testCase.priority}
                  </span>
                </div>
                <div className="w-[73px]">
                  <span className="text-base font-medium text-[#404040]">
                    {testCase.loggedBy}
                  </span>
                </div>
                <div className="w-[83px]">
                  <span className="text-sm font-medium text-[#404040]">
                    {testCase.created}
                  </span>
                </div>
                <div className="w-[101px] flex items-center gap-2">
                  <button
                    onClick={() => onViewTestCase(testCase)}
                    className="px-2 py-2 bg-[#146C78] text-white rounded-lg hover:bg-[#105660] transition-colors"
                  >
                    <span className="text-sm font-medium">View</span>
                  </button>
                  <button
                    onClick={() => onEditTestCase && onEditTestCase(testCase)}
                    title="Edit"
                    className="text-[#737373] hover:text-[#262626] transition-colors"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.25 13.095V15.375C2.25 15.585 2.415 15.75 2.625 15.75H4.905C5.0025 15.75 5.1 15.7125 5.1675 15.6375L13.3575 7.455L10.545 4.6425L2.3625 12.825C2.2875 12.9 2.25 12.99 2.25 13.095ZM15.5325 5.28C15.602 5.21062 15.6572 5.1282 15.6948 5.03747C15.7325 4.94674 15.7518 4.84948 15.7518 4.75125C15.7518 4.65303 15.7325 4.55576 15.6948 4.46503C15.6572 4.3743 15.602 4.29189 15.5325 4.2225L13.7775 2.4675C13.7081 2.39797 13.6257 2.34281 13.535 2.30518C13.4442 2.26754 13.347 2.24817 13.2488 2.24817C13.1505 2.24817 13.0533 2.26754 12.9625 2.30518C12.8718 2.34281 12.7894 2.39797 12.72 2.4675L11.3475 3.84L14.16 6.6525L15.5325 5.28Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() =>
                      onDeleteTestCase && onDeleteTestCase(testCase.id)
                    }
                    title="Delete"
                    className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.5 14.25C4.5 15.075 5.175 15.75 6 15.75H12C12.825 15.75 13.5 15.075 13.5 14.25V6.75C13.5 5.925 12.825 5.25 12 5.25H6C5.175 5.25 4.5 5.925 4.5 6.75V14.25ZM13.5 3H11.625L11.0925 2.4675C10.9575 2.3325 10.7625 2.25 10.5675 2.25H7.4325C7.2375 2.25 7.0425 2.3325 6.9075 2.4675L6.375 3H4.5C4.0875 3 3.75 3.3375 3.75 3.75C3.75 4.1625 4.0875 4.5 4.5 4.5H13.5C13.9125 4.5 14.25 4.1625 14.25 3.75C14.25 3.3375 13.9125 3 13.5 3Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center py-8 text-[#737373]">
              <span className="text-base font-medium">No test cases found</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PriorityFlag({ priority }: { priority: "High" | "Medium" | "Low" }) {
  const colors = {
    High: "#EF4444",
    Medium: "#F59E0B",
    Low: "#146C78",
  };

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59831 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5812C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
        fill={colors[priority]}
      />
    </svg>
  );
}
