import { useState } from "react";
import { typography } from "../../lib/typography";

interface CreateExecutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  testCases: Array<{
    id: string;
    scenario: string;
    priority: "High" | "Medium" | "Low";
    feature: string;
  }>;
  onExecute?: (execution: {
    id: string;
    name: string;
    total: number;
    passed: number;
    failed: number;
    pending: number;
    status: "completed" | "pending" | "in-progress";
    date: string;
  }) => void;
}

export default function CreateExecutionModal({
  isOpen,
  onClose,
  testCases,
  onExecute,
}: CreateExecutionModalProps) {
  const [formData, setFormData] = useState({
    executionName: "",
    productUrl: "",
    environment: "",
    notes: "",
  });

  const [selectedTestCases, setSelectedTestCases] = useState<Set<string>>(
    new Set(),
  );
  const [expandedFeatures, setExpandedFeatures] = useState<Set<string>>(
    new Set(["User Authentication"]),
  );
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  // Group test cases by feature
  const groupedTestCases = testCases.reduce(
    (acc, testCase) => {
      if (!acc[testCase.feature]) {
        acc[testCase.feature] = [];
      }
      acc[testCase.feature].push(testCase);
      return acc;
    },
    {} as Record<string, typeof testCases>,
  );

  const handleToggleFeature = (feature: string) => {
    setExpandedFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(feature)) {
        next.delete(feature);
      } else {
        next.add(feature);
      }
      return next;
    });
  };

  const handleToggleTestCase = (testCaseId: string) => {
    setSelectedTestCases((prev) => {
      const next = new Set(prev);
      if (next.has(testCaseId)) {
        next.delete(testCaseId);
      } else {
        next.add(testCaseId);
      }
      return next;
    });
  };

  const handleToggleAllInFeature = (feature: string) => {
    const featureTestCases = groupedTestCases[feature] || [];
    const featureIds = featureTestCases.map((tc) => tc.id);
    const allSelected = featureIds.every((id) => selectedTestCases.has(id));

    setSelectedTestCases((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        featureIds.forEach((id) => next.delete(id));
      } else {
        featureIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    const allIds = testCases.map((tc) => tc.id);
    const allSelected = allIds.every((id) => selectedTestCases.has(id));

    if (allSelected) {
      setSelectedTestCases(new Set());
    } else {
      setSelectedTestCases(new Set(allIds));
    }
  };

  const handleExecute = () => {
    const selectedIds = Array.from(selectedTestCases);
    const newExecution = {
      id: `exec-${Date.now()}`,
      name: formData.executionName,
      total: selectedIds.length,
      passed: Math.floor(selectedIds.length * 0.8),
      failed: Math.floor(selectedIds.length * 0.1),
      pending: Math.ceil(selectedIds.length * 0.1),
      status: "completed" as const,
      date: new Date().toLocaleString(),
    };

    if (onExecute) {
      onExecute(newExecution);
    }

    onClose();
  };

  const canExecute =
    formData.executionName.trim() &&
    formData.productUrl.trim() &&
    formData.environment &&
    selectedTestCases.size > 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "#EF4444";
      case "Medium":
        return "#F59E0B";
      case "Low":
        return "#10B981";
      default:
        return "#737373";
    }
  };

  const filteredTestCases = testCases.filter(
    (tc) =>
      tc.scenario.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tc.id.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[601px] max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-7 py-8 border-b border-[#F1F2F3]">
            <div className="flex items-center justify-between">
              <h2 className="text-[32px] font-semibold text-[#262626] leading-[125%]">
                Create Test Execution
              </h2>
              <button
                onClick={onClose}
                className="flex items-center gap-1 text-[#737373] hover:text-[#262626] transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.0501 2.49998C6.80844 2.38331 3.33344 5.79165 3.33344 9.99998H1.84177C1.46677 9.99998 1.28344 10.45 1.55011 10.7083L3.87511 13.0416C4.04177 13.2083 4.30011 13.2083 4.46677 13.0416L6.79177 10.7083C6.84936 10.6496 6.88827 10.5751 6.90359 10.4943C6.91892 10.4134 6.90998 10.3299 6.87789 10.2541C6.84581 10.1784 6.79202 10.1138 6.72331 10.0686C6.6546 10.0234 6.57403 9.9995 6.49177 9.99998H5.00011C5.00011 6.74998 7.6501 4.12498 10.9168 4.16665C14.0168 4.20831 16.6251 6.81665 16.6668 9.91665C16.7084 13.175 14.0834 15.8333 10.8334 15.8333C9.49177 15.8333 8.2501 15.375 7.26677 14.6C7.10716 14.4742 6.9069 14.4116 6.70408 14.4239C6.50126 14.4361 6.31003 14.5226 6.16677 14.6666C5.81677 15.0166 5.84177 15.6083 6.23344 15.9083C7.54277 16.9436 9.16427 17.5046 10.8334 17.5C15.0418 17.5 18.4501 14.025 18.3334 9.78331C18.2251 5.87498 14.9584 2.60831 11.0501 2.49998ZM10.6251 6.66665C10.2834 6.66665 10.0001 6.94998 10.0001 7.29165V10.3583C10.0001 10.65 10.1584 10.925 10.4084 11.075L13.0084 12.6166C13.3084 12.7916 13.6918 12.6916 13.8668 12.4C14.0418 12.1 13.9418 11.7166 13.6501 11.5416L11.2501 10.1166V7.28331C11.2501 6.94998 10.9668 6.66665 10.6251 6.66665Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="text-base font-medium leading-[150%]">
                  See History
                </span>
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-7 py-7">
            <div className="flex flex-col gap-5">
              {/* Execution Name */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Execution Name <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="eg, Release 2.0 QA"
                  value={formData.executionName}
                  onChange={(e) =>
                    setFormData({ ...formData, executionName: e.target.value })
                  }
                  className="w-full px-4 py-5 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20"
                />
              </div>

              {/* Product URL */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Product URL <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="eg, Release 2.0 QA"
                  value={formData.productUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, productUrl: e.target.value })
                  }
                  className="w-full px-4 py-5 border border-[#D3D5D7] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20"
                />
                <p className="text-base font-light text-[#A3A3A3] leading-[150%] px-0.5">
                  The base URL where tests will be executed
                </p>
              </div>

              {/* Environment */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Environment <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.environment}
                    onChange={(e) =>
                      setFormData({ ...formData, environment: e.target.value })
                    }
                    className="w-full px-4 py-5 border border-[#D3D5D7] rounded-xl text-base font-medium text-[#404040] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20 appearance-none bg-white cursor-pointer"
                  >
                    <option value="">Select Environment</option>
                    <option value="qa">QA</option>
                    <option value="staging">Staging</option>
                    <option value="production">Production</option>
                  </select>
                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    width="16"
                    height="11"
                    viewBox="0 0 16 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13 2.94641L8 8.05355L3 2.94641"
                      stroke="#737373"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Select test cases */}
              <div className="flex flex-col gap-4">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Select test cases to Execute{" "}
                  <span className="text-[#EF4444]">*</span>
                </label>

                <div className="flex flex-col bg-[#F9F9F9] rounded-xl overflow-hidden border-[0.6px] border-[#D3D5D7]">
                  {/* Header with All Features checkbox */}
                  <div className="flex items-center justify-between px-4 py-4 bg-[#E8F1F2] border-b-[0.6px] border-[#D3D5D7]">
                    <div className="flex items-center gap-3 px-1">
                      <div
                        className="w-[18px] h-[18px] rounded border border-[#D3D5D7] bg-white cursor-pointer flex items-center justify-center"
                        onClick={handleToggleAll}
                      >
                        {testCases.every((tc) =>
                          selectedTestCases.has(tc.id),
                        ) && (
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M10 3L4.5 8.5L2 6"
                              stroke="#146C78"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                      <span className="text-xl font-semibold text-[#262626] leading-[140%]">
                        All Features
                      </span>
                    </div>

                    {/* Search */}
                    <div className="flex items-center gap-2 px-2 py-1 border-[0.8px] border-[#BEC0C2] rounded-lg bg-white w-[230px]">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.79159 12.75C10.53 12.75 12.7499 10.5301 12.7499 7.79171C12.7499 5.0533 10.53 2.83337 7.79159 2.83337C5.05317 2.83337 2.83325 5.0533 2.83325 7.79171C2.83325 10.5301 5.05317 12.75 7.79159 12.75Z"
                          stroke="#737373"
                        />
                        <path
                          d="M14.1665 14.1667L12.0415 12.0417"
                          stroke="#737373"
                          strokeLinecap="round"
                        />
                      </svg>
                      <input
                        type="text"
                        placeholder="Search test cases"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 text-sm font-medium text-[#262626] placeholder:text-[#A3A3A3] outline-none bg-transparent leading-[160%]"
                      />
                    </div>
                  </div>

                  {/* Features List */}
                  {Object.entries(groupedTestCases).map(([feature, cases]) => {
                    const featureIds = cases.map((c) => c.id);
                    const allFeatureSelected = featureIds.every((id) =>
                      selectedTestCases.has(id),
                    );
                    const isExpanded = expandedFeatures.has(feature);

                    return (
                      <div
                        key={feature}
                        className="border-t-[0.6px] border-[#D3D5D7]"
                      >
                        {/* Feature Header */}
                        <div className="flex items-center gap-3 px-4 py-5 bg-[#F1F2F3] border-t-[0.6px] border-[#D3D5D7]">
                          <div
                            className="w-[18px] h-[18px] rounded border border-[#D3D5D7] bg-white cursor-pointer flex items-center justify-center"
                            onClick={() => handleToggleAllInFeature(feature)}
                          >
                            {allFeatureSelected && (
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M10 3L4.5 8.5L2 6"
                                  stroke="#146C78"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                          <button
                            onClick={() => handleToggleFeature(feature)}
                            className="flex-1 text-left text-base font-semibold text-[#262626] leading-[150%]"
                          >
                            {feature} • {cases.length} test cases
                          </button>
                        </div>

                        {/* Test Cases */}
                        {isExpanded && (
                          <div className="bg-white">
                            {cases
                              .filter(
                                (tc) =>
                                  !searchQuery ||
                                  tc.scenario
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()) ||
                                  tc.id
                                    .toLowerCase()
                                    .includes(searchQuery.toLowerCase()),
                              )
                              .map((testCase) => (
                                <div
                                  key={testCase.id}
                                  className="flex items-center justify-between px-4 py-5 border-b border-[#F1F2F3] last:border-b-0"
                                >
                                  <div className="flex items-center gap-1">
                                    <div className="flex items-center gap-2.5 w-[104px]">
                                      <div
                                        className="w-[14px] h-[14px] rounded border border-[#D3D5D7] bg-white cursor-pointer flex items-center justify-center flex-shrink-0"
                                        onClick={() =>
                                          handleToggleTestCase(testCase.id)
                                        }
                                      >
                                        {selectedTestCases.has(testCase.id) && (
                                          <svg
                                            width="10"
                                            height="10"
                                            viewBox="0 0 10 10"
                                            fill="none"
                                          >
                                            <path
                                              d="M8.5 2.5L3.75 7.25L1.5 5"
                                              stroke="#146C78"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                        )}
                                      </div>
                                      <span className="text-base font-medium text-[#146C78] leading-[150%]">
                                        {testCase.id}
                                      </span>
                                    </div>
                                    <span className="text-base font-medium text-[#404040] leading-[150%] flex-1">
                                      {testCase.scenario}
                                    </span>
                                  </div>

                                  {/* Priority Badge */}
                                  <div className="flex items-center gap-1">
                                    <svg
                                      width="17"
                                      height="17"
                                      viewBox="0 0 17 17"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M2.8335 3.54171C2.83351 3.44751 2.85231 3.35427 2.8888 3.26743C2.92529 3.18059 2.97873 3.10189 3.046 3.03596C3.81797 2.2792 4.84931 1.84506 5.93009 1.8219C7.01087 1.79874 8.05985 2.1883 8.86354 2.91129L9.11216 3.14363C9.62884 3.59632 10.2924 3.84589 10.9793 3.84589C11.6663 3.84589 12.3298 3.59632 12.8465 3.14363L13.0229 2.98283C13.455 2.64071 14.1045 2.91412 14.1633 3.46167L14.1668 3.54171V9.91671C14.1668 10.0109 14.148 10.1041 14.1115 10.191C14.075 10.2778 14.0216 10.3565 13.9543 10.4225C13.1824 11.1792 12.151 11.6134 11.0702 11.6365C9.98946 11.6597 8.94047 11.2701 8.13679 10.5471L7.88816 10.3148C7.38775 9.87634 6.749 9.62796 6.08384 9.6132C5.41868 9.59844 4.76954 9.81822 4.25016 10.234V14.875C4.24996 15.0556 4.18083 15.2292 4.0569 15.3605C3.93296 15.4918 3.76357 15.5708 3.58334 15.5814C3.40311 15.592 3.22564 15.5333 3.0872 15.4174C2.94875 15.3016 2.85978 15.1372 2.83845 14.9579L2.8335 14.875V3.54171Z"
                                        fill={getPriorityColor(
                                          testCase.priority,
                                        )}
                                      />
                                    </svg>
                                    <span className="text-sm font-medium text-[#404040] leading-[160%]">
                                      {testCase.priority}
                                    </span>
                                  </div>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Add Execution Notes */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Add Execution Notes (Optional)
                </label>
                <textarea
                  placeholder="eg, Release 2.0 QA"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={5}
                  className="w-full px-4 py-4 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-7 py-7 border-t border-[#F1F2F3]">
            <div className="flex justify-end">
              <button
                onClick={handleExecute}
                disabled={!canExecute}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-lg border-[0.8px] border-white transition-colors ${
                  canExecute
                    ? "bg-[#146C78] hover:bg-[#105660] text-white"
                    : "bg-[#D3D5D7] text-white cursor-not-allowed"
                }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.25183 3.56994C4.27209 3.39965 4.33179 3.23643 4.4262 3.09325C4.5206 2.95008 4.6471 2.83091 4.79565 2.7452C4.94419 2.6595 5.11068 2.60963 5.28188 2.59956C5.45308 2.58949 5.62427 2.6195 5.78183 2.68719C6.57833 3.02769 8.36333 3.83694 10.6283 5.14419C12.8941 6.45219 14.4878 7.59444 15.1801 8.11269C15.7711 8.55594 15.7726 9.43494 15.1808 9.87969C14.4953 10.3949 12.9211 11.5222 10.6283 12.8467C8.33333 14.1712 6.56933 14.9707 5.78033 15.3067C5.10083 15.5969 4.34033 15.1567 4.25183 14.4239C4.14833 13.5674 3.95483 11.6227 3.95483 8.99619C3.95483 6.37119 4.14758 4.42719 4.25183 3.56994Z"
                    fill="white"
                  />
                </svg>
                <span className="text-sm font-medium leading-[160%]">
                  Execute Tests
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
