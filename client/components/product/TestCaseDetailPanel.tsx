import type { TestCase } from "@shared/api";

interface TestCaseDetailPanelProps {
  testCase: TestCase;
  onClose: () => void;
  onEdit?: (testCase: TestCase) => void;
  onDelete?: (testCaseId: string) => void;
}

export default function TestCaseDetailPanel({
  testCase,
  onClose,
  onEdit,
  onDelete,
}: TestCaseDetailPanelProps) {
  return (
    <div className="fixed inset-0 bg-black/20 z-50 flex justify-end">
      <div
        className="flex-1"
        onClick={onClose}
        aria-label="Close panel overlay"
      />
      <div className="w-full max-w-[504px] bg-white shadow-[-3px_0_7px_0_rgba(0,0,0,0.05)] flex flex-col">
        <div className="flex flex-col p-12 gap-7 flex-1 overflow-y-auto">
          {/* Close Button */}
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="text-[#D3D5D7] hover:text-[#737373] transition-colors"
              aria-label="Close panel"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 5L5 15M15 15L5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-7">
            {/* Header */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium text-[#737373]">
                    {testCase.id}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (onEdit) {
                          onEdit(testCase);
                          onClose();
                        }
                      }}
                      className="text-[#A3A3A3] hover:text-[#737373] transition-colors"
                      title="Edit"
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
                      onClick={() => {
                        if (onDelete) {
                          onDelete(testCase.id);
                          onClose();
                        }
                      }}
                      className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                      title="Delete"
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
                <h2 className="text-2xl font-medium text-[#262626]">
                  {testCase.scenario}
                </h2>
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-sm font-medium text-[#A3A3A3]">
                  {testCase.feature}
                </span>
                <div className="w-1 h-1 rounded-full bg-[#A3A3A3]"></div>
                <div className="flex items-center gap-1">
                  <PriorityFlag priority={testCase.priority} />
                  <span
                    className={`text-sm font-medium ${
                      testCase.priority === "High"
                        ? "text-[#EF4444]"
                        : testCase.priority === "Medium"
                          ? "text-[#F59E0B]"
                          : "text-[#146C78]"
                    }`}
                  >
                    {testCase.priority}
                  </span>
                </div>
                <div className="w-1 h-1 rounded-full bg-[#A3A3A3]"></div>
                <span className="text-sm font-medium text-[#A3A3A3]">
                  Cycluno AI
                </span>
                <div className="w-1 h-1 rounded-full bg-[#A3A3A3]"></div>
                <span className="text-sm font-medium text-[#A3A3A3]">
                  Jan 24, 2025 10:42 AM
                </span>
              </div>
            </div>

            {/* Sections */}
            <div className="flex flex-col gap-10">
              {/* Scenario */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-medium text-[#404040]">
                  Scenario
                </h3>
                <p className="text-sm font-light text-[#737373] leading-relaxed">
                  User logs in using correct credentials and is redirected to
                  dashboard
                </p>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-medium text-[#404040]">
                  Description
                </h3>
                <p className="text-sm font-light text-[#737373] leading-relaxed">
                  {testCase.description}
                </p>
              </div>

              {/* Test Steps */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-medium text-[#404040]">
                  Test Steps
                </h3>
                <div className="text-sm font-light leading-relaxed">
                  {testCase.testSteps.map((step, index) => (
                    <div key={index} className="flex gap-1">
                      <span className="text-[#404040] font-normal">
                        {index + 1}.
                      </span>
                      <span className="text-[#737373]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Test Data */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-medium text-[#404040]">
                  Test Data
                </h3>
                <div className="text-sm font-light leading-relaxed">
                  {Object.entries(testCase.testData).map(([key, value]) => (
                    <div key={key} className="flex gap-1">
                      <span className="text-[#404040] font-normal">
                        {key.charAt(0).toUpperCase() + key.slice(1)}:
                      </span>
                      <span className="text-[#737373]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expected Result */}
              <div className="flex flex-col gap-4">
                <h3 className="text-base font-medium text-[#404040]">
                  Expected Result
                </h3>
                <p className="text-sm font-light text-[#737373] leading-relaxed">
                  {testCase.expectedResult}
                </p>
              </div>
            </div>
          </div>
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
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.1665 2.70823C2.16651 2.6362 2.18089 2.56489 2.20879 2.49848C2.2367 2.43208 2.27756 2.3719 2.329 2.32148C2.91934 1.74278 3.70801 1.41079 4.53448 1.39308C5.36096 1.37537 6.16313 1.67327 6.77771 2.22615L6.96784 2.40381C7.36294 2.74999 7.87036 2.94084 8.39567 2.94084C8.92098 2.94084 9.4284 2.74999 9.8235 2.40381L9.95838 2.28085C10.2888 2.01923 10.7855 2.22831 10.8305 2.64702L10.8332 2.70823V7.58323C10.8332 7.65526 10.8188 7.72656 10.7909 7.79297C10.763 7.85938 10.7221 7.91956 10.6707 7.96998C10.0803 8.54867 9.29167 8.88066 8.46519 8.89838C7.63871 8.91609 6.83654 8.61819 6.22196 8.06531L6.03184 7.88764C5.64917 7.55235 5.16071 7.36242 4.65206 7.35113C4.14341 7.33984 3.64701 7.50791 3.24984 7.82589V11.3749C3.24968 11.513 3.19682 11.6457 3.10204 11.7461C3.00727 11.8465 2.87774 11.9069 2.73991 11.915C2.60209 11.9231 2.46638 11.8783 2.36051 11.7897C2.25464 11.7011 2.1866 11.5754 2.1703 11.4383L2.1665 11.3749V2.70823Z"
        fill={colors[priority]}
      />
    </svg>
  );
}
