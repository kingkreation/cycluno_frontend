import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { X } from "lucide-react";

interface BugDetailData {
  id: string;
  title: string;
  description: string;
  bugId: string;
  environment: string;
  severity: "High" | "Medium" | "Low";
  status: "Passed" | "Failed" | "Pending";
  assignedTo: string;
  date: string;
  assignedToInitial: string;
  testSteps: string;
  possibleSolution: string;
  expectedResult: string;
  actualResult: string;
  additionalComments?: string;
}

export default function BugDetail() {
  const { bugId } = useParams();
  const navigate = useNavigate();

  const [bug, setBug] = useState<BugDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Try to fetch bug from localStorage
    try {
      const bugs = JSON.parse(localStorage.getItem("bugs") || "[]");
      const foundBug = bugs.find(
        (b: any) => b.bugId === bugId || b.id === bugId,
      );

      if (foundBug) {
        setBug({
          id: foundBug.bugId || bugId || "BUG-001",
          title: "Bug Details",
          description: foundBug.description || "",
          bugId: foundBug.bugId || bugId || "BUG-001",
          environment: foundBug.environment || "QA Testing",
          severity: foundBug.severity || "High",
          status: foundBug.status || "Pending",
          assignedTo: "Unassigned",
          date: new Date(foundBug.createdAt || Date.now()).toLocaleString(),
          assignedToInitial: "U",
          testSteps: foundBug.steps || "",
          possibleSolution: foundBug.solution || "",
          expectedResult: "Bug should be fixed",
          actualResult: foundBug.description || "",
          additionalComments: foundBug.additionalComments || "",
        });
      } else {
        // Use mock data if no bug found
        setBug({
          id: bugId || "BUG-001",
          title: "Login with valid credentials",
          description:
            "Login button does not respond when valid credentials are entered. User remains on login screen without any error message or redirection to dashboard.",
          bugId: "BUG 1274",
          environment: "QA Testing",
          severity: "High",
          status: "Passed",
          assignedTo: "Abdul Gafar Sonola",
          date: "November 19, 2025 • 2:45 PM",
          assignedToInitial: "A",
          testSteps: `Navigate to login page (https://app.moniepoint.com/login)
Enter valid email: user@example.com
Enter valid password: ********
Click "Sign In" button
Observe that button does not respond
No error message displayed
User remains on login screen`,
          possibleSolution:
            "Based on the error pattern, this appears to be a JavaScript event listener issue. The login button's onClick handler may not be properly bound. Recommended actions:\n1. Check if login button event listener is attached correctly\n2. Verify API endpoint is reachable (/api/auth/login)\n3. Review browser console for JavaScript errors\n4. Test with different browsers to isolate environment-specific issues",
          expectedResult:
            "User should be redirected to dashboard after successful authentication",
          actualResult:
            "Login button does not respond. No visual feedback, no error message, no redirection. User stuck on login screen.",
        });
      }
    } catch (error) {
      console.error("Error loading bug details:", error);
    } finally {
      setIsLoading(false);
    }
  }, [bugId]);

  const handleClose = () => {
    navigate("/bugbed");
  };

  const getSeverityColor = (severity: string) => {
    return severity === "High"
      ? "#EF4444"
      : severity === "Medium"
        ? "#F59E0B"
        : "#146C78";
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-[#737373]">Loading bug details...</p>
        </div>
      </AppLayout>
    );
  }

  if (!bug) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
          <p className="text-[#737373]">Bug not found</p>
          <button
            onClick={handleClose}
            className="px-6 py-2 bg-[#146C78] text-white rounded-lg hover:bg-[#0F4F58] transition"
          >
            Back to Bugbed
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white border-b border-[#D3D5D7]">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-medium text-[#737373]">
                  TC-023
                </span>
                <button
                  onClick={handleClose}
                  className="ml-auto text-[#D3D5D7] hover:text-[#737373]"
                >
                  <X size={20} />
                </button>
              </div>
              <h1 className="text-3xl font-medium text-[#262626]">
                {bug.title}
              </h1>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-7 h-7 rounded-full bg-[#E8F1F2] flex items-center justify-center text-xs font-medium text-[#105660]">
                  {bug.assignedToInitial}
                </div>
                <span className="text-sm text-[#A3A3A3]">{bug.assignedTo}</span>
                <span className="text-xs text-[#A3A3A3]">•</span>
                <span className="text-sm text-[#A3A3A3]">{bug.date}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Bug Info Grid */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#A3A3A3]">
                    Bug ID
                  </label>
                  <p className="text-lg font-semibold text-[#404040]">
                    {bug.bugId}
                  </p>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#A3A3A3]">
                    Environment
                  </label>
                  <p className="text-base font-medium text-[#737373]">
                    {bug.environment}
                  </p>
                </div>
              </div>

              {/* Severity and Status */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#A3A3A3]">
                    Severity
                  </label>
                  <div className="flex items-center gap-2">
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                      <path
                        d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59832 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5813C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
                        fill={getSeverityColor(bug.severity)}
                      />
                    </svg>
                    <span className="text-base font-medium text-[#EF4444]">
                      {bug.severity}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#A3A3A3]">
                    Status
                  </label>
                  <div className="flex items-center gap-2 w-fit px-2 py-1 bg-[#EAF7F2] rounded-base">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <g clipPath="url(#clip0)">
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
                    <span className="text-xs font-medium text-[#176549]">
                      {bug.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-[#404040]">
                  Description
                </h3>
                <p className="text-base text-[#737373] leading-relaxed">
                  {bug.description}
                </p>
              </div>

              {/* Test Steps */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-[#404040]">
                  Test Steps
                </h3>
                <ol className="space-y-2 text-base text-[#737373]">
                  {bug.testSteps.split("\n").map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Possible Solution */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                    <path
                      d="M6.40141 5.75003L7.10283 3.29666C7.36566 2.37833 8.66716 2.37833 8.93 3.29666L9.63062 5.75003C9.67498 5.90523 9.75815 6.04656 9.87229 6.1607C9.98643 6.27483 10.1278 6.35801 10.283 6.40237L12.7363 7.10299C13.6547 7.36582 13.6547 8.66732 12.7363 8.93016L10.283 9.63078C10.1278 9.67514 9.98643 9.75831 9.87229 9.87245C9.75815 9.98658 9.67498 10.1279 9.63062 10.2831L8.93 12.7365C8.66716 13.6548 7.36566 13.6548 7.10283 12.7365L6.40221 10.2831C6.35785 10.1279 6.27467 9.98658 6.16054 9.87245C6.0464 9.75831 5.90507 9.67514 5.74987 9.63078L3.2965 8.93016C2.37817 8.66732 2.37817 7.36582 3.2965 7.10299L5.74987 6.40237C5.90507 6.35801 6.0464 6.27483 6.16054 6.1607C6.27467 6.04656 6.35785 5.90523 6.40221 5.75003"
                      fill="#105660"
                    />
                  </svg>
                  <h3 className="text-lg font-semibold text-[#404040]">
                    Possible Solution
                  </h3>
                </div>
                <div className="p-6 bg-[#EAF7F2] rounded-lg border border-[#105660]">
                  <p className="text-base text-[#737373] leading-relaxed">
                    {bug.possibleSolution}
                  </p>
                </div>
              </div>

              {/* Expected vs Actual Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-base font-semibold text-[#404040]">
                    Expected Result
                  </h4>
                  <p className="text-sm text-[#737373] leading-relaxed">
                    {bug.expectedResult}
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-base font-semibold text-[#404040]">
                    Actual Result
                  </h4>
                  <p className="text-sm text-[#737373] leading-relaxed">
                    {bug.actualResult}
                  </p>
                </div>
              </div>

              {/* Additional Comments */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-[#404040]">
                  Additional Comments
                </h3>
                <div className="min-h-32 p-5 border border-[#D3D5D7] rounded-lg bg-white">
                  <p className="text-sm text-[#A3A3A3]">
                    {bug.additionalComments ||
                      "Add additional contexts or notes..."}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar - Bug Details Quick View */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6 p-6 bg-[#F9F9F9] rounded-lg">
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-[#262626]">
                    Quick Details
                  </h4>
                  <div className="space-y-4">
                    <div className="border-b border-[#D3D5D7] pb-4">
                      <p className="text-xs font-medium text-[#A3A3A3]">
                        Bug ID
                      </p>
                      <p className="text-sm font-semibold text-[#262626] mt-1">
                        {bug.bugId}
                      </p>
                    </div>
                    <div className="border-b border-[#D3D5D7] pb-4">
                      <p className="text-xs font-medium text-[#A3A3A3]">
                        Environment
                      </p>
                      <p className="text-sm font-medium text-[#737373] mt-1">
                        {bug.environment}
                      </p>
                    </div>
                    <div className="border-b border-[#D3D5D7] pb-4">
                      <p className="text-xs font-medium text-[#A3A3A3]">
                        Severity
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 17 17"
                          fill="none"
                        >
                          <path
                            d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59832 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5813C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
                            fill={getSeverityColor(bug.severity)}
                          />
                        </svg>
                        <span className="text-sm font-medium text-[#EF4444]">
                          {bug.severity}
                        </span>
                      </div>
                    </div>
                    <div className="border-b border-[#D3D5D7] pb-4">
                      <p className="text-xs font-medium text-[#A3A3A3]">
                        Status
                      </p>
                      <div className="flex items-center gap-1 mt-1 w-fit px-2 py-1 bg-[#EAF7F2] rounded">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 13 13"
                          fill="none"
                        >
                          <path
                            d="M6.5 11.9C7.21 11.9 7.92 11.78 8.57 11.5C9.23 11.23 9.83 10.83 10.33 10.33C10.83 9.83 11.23 9.23 11.5 8.57C11.78 7.92 11.92 7.21 11.92 6.5C11.92 5.79 11.78 5.08 11.5 4.43C11.23 3.77 10.83 3.17 10.33 2.67C9.83 2.17 9.23 1.77 8.57 1.49C7.92 1.22 7.21 1.08 6.5 1.08C5.79 1.08 5.08 1.22 4.43 1.49C3.77 1.77 3.17 2.17 2.67 2.67C2.17 3.17 1.77 3.77 1.49 4.43C1.22 5.08 1.08 5.79 1.08 6.5C1.08 7.21 1.22 7.92 1.49 8.57C1.77 9.23 2.17 9.83 2.67 10.33C3.17 10.83 3.77 11.23 4.43 11.5C5.08 11.78 5.79 11.92 6.5 11.92Z"
                            fill="#176549"
                          />
                          <path
                            d="M4.3 6.5L6 8.1L9.2 4.9"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-xs font-medium text-[#176549]">
                          {bug.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#A3A3A3]">
                        Assigned To
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-6 h-6 rounded-full bg-[#E8F1F2] flex items-center justify-center text-xs font-medium text-[#105660]">
                          {bug.assignedToInitial}
                        </div>
                        <span className="text-sm text-[#737373]">
                          {bug.assignedTo}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Button */}
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-2 border border-[#D3D5D7] rounded-lg text-sm font-medium text-[#404040] hover:bg-[#F1F2F3] transition"
                >
                  Back to Bugbed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
