import { useState } from "react";

interface TestResult {
  testId: string;
  testCase: string;
  feature: string;
  priority: "High" | "Medium" | "Low";
  status: "passed" | "pending" | "failed";
  duration: string;
}

const mockTestResults: TestResult[] = [
  {
    testId: "TC-001",
    testCase: "Verify successful login with valid credentials",
    feature: "User Authentication",
    priority: "High",
    status: "passed",
    duration: "1m 45s",
  },
  {
    testId: "TC-001",
    testCase: "Verify password reset functionality",
    feature: "User Authentication",
    priority: "Low",
    status: "pending",
    duration: "1m 45s",
  },
  {
    testId: "TC-001",
    testCase: "Verify password reset functionality",
    feature: "User Authentication",
    priority: "Medium",
    status: "pending",
    duration: "1m 45s",
  },
  {
    testId: "TC-001",
    testCase: "Verify account lockout after multiple failed attempts",
    feature: "User Authentication",
    priority: "Low",
    status: "failed",
    duration: "1m 45s",
  },
  {
    testId: "TC-001",
    testCase: "Verify product filter by category",
    feature: "User Authentication",
    priority: "Medium",
    status: "pending",
    duration: "1m 45s",
  },
  {
    testId: "TC-001",
    testCase: "Verify product search with valid keywords",
    feature: "User Authentication",
    priority: "Low",
    status: "failed",
    duration: "1m 45s",
  },
];

export default function ReportView() {
  const [selectedFeature, setSelectedFeature] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [selectedPerson, setSelectedPerson] = useState("all");
  const [selectedDays, setSelectedDays] = useState("10");

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Dropdowns */}
      <div className="flex items-center gap-3 flex-wrap">
        <FilterDropdown
          icon={<ShapeIcon />}
          label="Features"
          value={selectedFeature}
          onChange={setSelectedFeature}
          options={[
            { value: "all", label: "All Features" },
            { value: "auth", label: "User Authentication" },
            { value: "payment", label: "Payment" },
            { value: "catalog", label: "Product Catalog" },
          ]}
        />

        <FilterDropdown
          icon={<FlagIcon />}
          label="Priority"
          value={selectedPriority}
          onChange={setSelectedPriority}
          options={[
            { value: "all", label: "All Priorities" },
            { value: "high", label: "High" },
            { value: "medium", label: "Medium" },
            { value: "low", label: "Low" },
          ]}
        />

        <FilterDropdown
          icon={<UserIcon />}
          label="Person"
          value={selectedPerson}
          onChange={setSelectedPerson}
          options={[
            { value: "all", label: "All People" },
            { value: "john", label: "John Doe" },
            { value: "jane", label: "Jane Smith" },
          ]}
        />

        <FilterDropdown
          icon={<CalendarIcon />}
          label="Last 10 days"
          value={selectedDays}
          onChange={setSelectedDays}
          options={[
            { value: "7", label: "Last 7 days" },
            { value: "10", label: "Last 10 days" },
            { value: "30", label: "Last 30 days" },
            { value: "90", label: "Last 90 days" },
          ]}
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
        <StatCard count={20} label="Avg Execution Time" />
        <StatCard count={20} label="Total Features" />
        <StatCard count={20} label="Total Features" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {/* Status Distribution (Donut Chart) */}
        <div className="bg-white border border-[#E1E7EC] rounded-xl p-7 flex flex-col gap-10">
          <h3 className="text-xl font-semibold text-[#404040]">Status Distribution</h3>
          
          <div className="flex flex-col items-center gap-6">
            {/* Donut Chart */}
            <div className="relative w-[180px] h-[180px]">
              <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
                {/* Failed - Red (10%) */}
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="20"
                  strokeDasharray="44 440"
                  strokeDashoffset="0"
                />
                {/* Pending - Yellow (10%) */}
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="20"
                  strokeDasharray="44 440"
                  strokeDashoffset="-44"
                />
                {/* Passed - Green (80%) */}
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="#27A979"
                  strokeWidth="20"
                  strokeDasharray="352 440"
                  strokeDashoffset="-88"
                />
              </svg>
              
              {/* Center Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-[#222529]">80%</div>
                <div className="text-base font-light text-[#A3A3A3] opacity-85">Success</div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 flex-wrap justify-center">
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#27A979]"></div>
                  <span className="text-sm font-medium text-[#A3A3A3]">Passed</span>
                </div>
                <span className="text-base font-semibold text-[#262626]">8</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
                  <span className="text-sm font-medium text-[#A3A3A3]">Pending</span>
                </div>
                <span className="text-base font-semibold text-[#262626]">2</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#EF4444]"></div>
                  <span className="text-sm font-medium text-[#A3A3A3]">Failed</span>
                </div>
                <span className="text-base font-semibold text-[#262626]">2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Test Execution Trend (Line Chart) */}
        <div className="lg:col-span-2 bg-white border border-[#E1E7EC] rounded-xl p-7 flex flex-col gap-10">
          <h3 className="text-xl font-semibold text-[#404040]">Test Execution Trend</h3>
          
          <div className="flex flex-col gap-6">
            {/* Chart Area - placeholder */}
            <div className="h-[230px] flex items-end justify-between gap-2 px-4">
              {/* This would be replaced with an actual chart library like Recharts */}
              <div className="flex-1 h-full relative border-l border-b border-[#E1E7EC]">
                <div className="absolute inset-0 flex items-center justify-center text-[#A3A3A3] text-sm">
                  Chart visualization
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#27A979]"></div>
                <span className="text-sm text-[#737373]">Passed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
                <span className="text-sm text-[#737373]">Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
                <span className="text-sm text-[#737373]">Failed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Results Table */}
      <div className="flex flex-col gap-6">
        <h3 className="text-2xl font-semibold text-[#262626]">
          Test Results ({mockTestResults.length})
        </h3>

        <div className="border-[0.6px] border-[#D3D5D7] rounded-xl overflow-hidden bg-white">
          {/* Table Header */}
          <div className="flex items-center px-5 py-5 bg-[#F9F9F9] border-b-[0.6px] border-[#D3D5D7]">
            <div className="w-20">
              <span className="text-sm font-medium text-[#737373]">Test ID</span>
            </div>
            <div className="flex-1 min-w-[200px]">
              <span className="text-sm font-medium text-[#737373]">Test Case</span>
            </div>
            <div className="w-40">
              <span className="text-sm font-medium text-[#737373]">Feature</span>
            </div>
            <div className="w-24">
              <span className="text-sm font-medium text-[#737373]">Priority</span>
            </div>
            <div className="w-28">
              <span className="text-sm font-medium text-[#737373]">Status</span>
            </div>
            <div className="w-24">
              <span className="text-sm font-medium text-[#737373]">Duration</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[#D3D5D7]">
            {mockTestResults.map((result, index) => (
              <div key={index} className="flex items-center px-5 py-4">
                <div className="w-20">
                  <span className="text-base font-semibold text-[#146C78]">
                    {result.testId}
                  </span>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <span className="text-base font-medium text-[#404040]">
                    {result.testCase}
                  </span>
                </div>
                <div className="w-40">
                  <span className="text-base font-medium text-[#404040]">
                    {result.feature}
                  </span>
                </div>
                <div className="w-24">
                  <div className="flex items-center gap-1">
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                      <path
                        d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59832 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5813C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
                        fill={getPriorityColor(result.priority)}
                      />
                    </svg>
                    <span className="text-sm font-medium" style={{ color: getPriorityColor(result.priority) }}>
                      {result.priority}
                    </span>
                  </div>
                </div>
                <div className="w-28">{getStatusBadge(result.status)}</div>
                <div className="w-24">
                  <span className="text-sm font-medium text-[#404040]">
                    {result.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterDropdown({
  icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none flex items-center gap-3 h-9 px-2 pr-8 border border-[#D3D5D7] rounded-lg text-sm font-medium text-[#737373] bg-white cursor-pointer hover:bg-[#F9F9F9] transition-colors"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">
        {icon}
      </div>
      <svg
        className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
        width="16"
        height="11"
        viewBox="0 0 16 11"
        fill="none"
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
  );
}

function StatCard({ count, label }: { count: number; label: string }) {
  return (
    <div className="flex items-center gap-4 p-3 border-[0.6px] border-[#D3D5D7] rounded-xl bg-white">
      <div className="p-1.5 bg-[#F6F9FA] rounded-lg">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M3.35421 12.375C3.13199 12.2084 3.02449 11.9897 3.03171 11.7192C3.03894 11.4486 3.15338 11.2297 3.37505 11.0625C3.52782 10.9514 3.69449 10.8959 3.87505 10.8959C4.0556 10.8959 4.22227 10.9514 4.37505 11.0625L10 15.4167L15.625 11.0625C15.7778 10.9514 15.9445 10.8959 16.125 10.8959C16.3056 10.8959 16.4723 10.9514 16.625 11.0625C16.8473 11.2292 16.962 11.4478 16.9692 11.7184C16.9764 11.9889 16.8687 12.2078 16.6459 12.375L11.0209 16.75C10.7153 16.9861 10.375 17.1042 10 17.1042C9.62505 17.1042 9.28477 16.9861 8.97921 16.75L3.35421 12.375ZM8.97921 12.5417L4.18755 8.81252C3.75699 8.47919 3.54171 8.04169 3.54171 7.50002C3.54171 6.95835 3.75699 6.52085 4.18755 6.18752L8.97921 2.45835C9.28477 2.22224 9.62505 2.10419 10 2.10419C10.375 2.10419 10.7153 2.22224 11.0209 2.45835L15.8125 6.18752C16.2431 6.52085 16.4584 6.95835 16.4584 7.50002C16.4584 8.04169 16.2431 8.47919 15.8125 8.81252L11.0209 12.5417C10.7153 12.7778 10.375 12.8959 10 12.8959C9.62505 12.8959 9.28477 12.7778 8.97921 12.5417ZM10 11.2084L14.7917 7.50002L10 3.79169L5.20838 7.50002L10 11.2084Z"
            fill="#27A979"
          />
        </svg>
      </div>
      <div className="flex flex-col gap-4">
        <div className="text-xl font-bold text-[#262626]">{count}</div>
        <div className="text-sm text-[#A3A3A3] font-medium">{label}</div>
      </div>
    </div>
  );
}

function ShapeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path
        d="M7.79167 9.56246V15.2291H2.125V9.56246H7.79167ZM6.375 10.9791H3.54167V13.8125H6.375V10.9791ZM8.5 1.41663L12.3958 7.79163H4.60417L8.5 1.41663ZM8.5 4.15079L7.14 6.37496H9.86L8.5 4.15079ZM12.3958 9.20829C14.1667 9.20829 15.5833 10.625 15.5833 12.3958C15.5833 14.1666 14.1667 15.5833 12.3958 15.5833C10.625 15.5833 9.20833 14.1666 9.20833 12.3958C9.20833 10.625 10.625 9.20829 12.3958 9.20829ZM12.3958 10.625C11.9262 10.625 11.4758 10.8115 11.1437 11.1436C10.8116 11.4757 10.625 11.9261 10.625 12.3958C10.625 12.8654 10.8116 13.3159 11.1437 13.648C11.4758 13.9801 11.9262 14.1666 12.3958 14.1666C12.8655 14.1666 13.3159 13.9801 13.648 13.648C13.9801 13.3159 14.1667 12.8654 14.1667 12.3958C14.1667 11.9261 13.9801 11.4757 13.648 11.1436C13.3159 10.8115 12.8655 10.625 12.3958 10.625Z"
        fill="#737373"
      />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path
        d="M8.75496 4.25004L9.03829 5.66671H12.75V9.91671H10.37L10.0866 8.50004H4.95829V4.25004H8.75496ZM9.91663 2.83337H3.54163V14.875H4.95829V9.91671H8.92496L9.20829 11.3334H14.1666V4.25004H10.2"
        fill="#737373"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <path
        d="M8.49992 9.20833C10.4559 9.20833 12.0416 7.62268 12.0416 5.66667C12.0416 3.71066 10.4559 2.125 8.49992 2.125C6.54391 2.125 4.95825 3.71066 4.95825 5.66667C4.95825 7.62268 6.54391 9.20833 8.49992 9.20833Z"
        stroke="#737373"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.1666 14.875C14.1666 13.3721 13.5696 11.9308 12.5069 10.8681C11.4442 9.8054 10.0028 9.20837 8.49992 9.20837C6.99703 9.20837 5.55569 9.8054 4.49298 10.8681C3.43027 11.9308 2.83325 13.3721 2.83325 14.875"
        stroke="#737373"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="15" height="17" viewBox="0 0 15 17" fill="none">
      <path
        d="M4.19165 1.17163V4.00496M9.85832 1.17163V4.00496"
        stroke="#737373"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.9832 2.83337H2.06657C1.28417 2.83337 0.649902 3.46764 0.649902 4.25004V14.1667C0.649902 14.9491 1.28417 15.5834 2.06657 15.5834H11.9832C12.7656 15.5834 13.3999 14.9491 13.3999 14.1667V4.25004C13.3999 3.46764 12.7656 2.83337 11.9832 2.83337Z"
        stroke="#737373"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0.649902 6.23328H13.3999M5.60824 10.9083H8.44157"
        stroke="#737373"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case "High":
      return "#EF4444";
    case "Medium":
      return "#F59E0B";
    case "Low":
      return "#146C78";
    default:
      return "#737373";
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "passed":
      return (
        <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7F2] rounded-2xl w-fit">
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
                  d="M6.5 11.9167C7.21145 11.9176 7.91607 11.7779 8.57337 11.5056C9.23066 11.2333 9.82768 10.8339 10.3301 10.3302C10.8338 9.82773 11.2333 9.23071 11.5056 8.57341C11.7778 7.91612 11.9175 7.2115 11.9167 6.50004C11.9175 5.78859 11.7778 5.08397 11.5056 4.42668C11.2333 3.76938 10.8338 3.17236 10.3301 2.66992C9.82768 2.16621 9.23066 1.76675 8.57337 1.49448C7.91607 1.22221 7.21145 1.0825 6.5 1.08338C5.78854 1.0825 5.08393 1.22221 4.42663 1.49448C3.76934 1.76675 3.17232 2.16621 2.66987 2.66992C2.16617 3.17236 1.7667 3.76938 1.49443 4.42668C1.22216 5.08397 1.08246 5.78859 1.08333 6.50004C1.08246 7.2115 1.22216 7.91612 1.49443 8.57341C1.7667 9.23071 2.16617 9.82773 2.66987 10.3302C3.17232 10.8339 3.76934 11.2333 4.42663 11.5056C5.08393 11.7779 5.78854 11.9176 6.5 11.9167Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.33333 6.5L5.95833 8.125L9.20833 4.875"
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
          </svg>
          <span className="text-sm font-medium text-[#176549]">Passed</span>
        </div>
      );
    case "pending":
      return (
        <div className="flex items-center gap-2 px-3 py-2 bg-[#FEF6E7] rounded-2xl w-fit">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M3.25 1.08337V4.33337L5.41667 6.50004L3.25 8.66671V11.9167H9.75V8.66671L7.58333 6.50004L9.75 4.33337V1.08337H3.25Z"
              fill="#935F07"
            />
          </svg>
          <span className="text-sm font-medium text-[#935F07]">Pending</span>
        </div>
      );
    case "failed":
      return (
        <div className="flex items-center gap-2 px-3 py-2 bg-[#FEEDED] rounded-2xl w-fit">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M6.5 7.25837L8.07083 8.82921C8.17013 8.92851 8.29652 8.97817 8.45 8.97817C8.60347 8.97817 8.72986 8.92851 8.82916 8.82921C8.92847 8.7299 8.97812 8.60351 8.97812 8.45004C8.97812 8.29657 8.92847 8.17018 8.82916 8.07087L7.25833 6.50004L8.82916 4.92921C8.92847 4.8299 8.97812 4.70351 8.97812 4.55004C8.97812 4.39657 8.92847 4.27018 8.82916 4.17087C8.72986 4.07157 8.60347 4.02192 8.45 4.02192C8.29652 4.02192 8.17013 4.07157 8.07083 4.17087L6.5 5.74171L4.92916 4.17087C4.82986 4.07157 4.70347 4.02192 4.55 4.02192C4.39652 4.02192 4.27013 4.07157 4.17083 4.17087C4.07152 4.27018 4.02187 4.39657 4.02187 4.55004C4.02187 4.70351 4.07152 4.8299 4.17083 4.92921L5.74166 6.50004L4.17083 8.07087C4.07152 8.17018 4.02187 8.29657 4.02187 8.45004C4.02187 8.60351 4.07152 8.7299 4.17083 8.82921C4.27013 8.92851 4.39652 8.97817 4.55 8.97817C4.70347 8.97817 4.82986 8.92851 4.92916 8.82921L6.5 7.25837ZM6.5 11.9167C5.75069 11.9167 5.04652 11.7744 4.3875 11.4899C3.72847 11.2053 3.1552 10.8195 2.6677 10.3323C2.1802 9.84519 1.79436 9.27193 1.51016 8.61254C1.22597 7.95315 1.08369 7.24899 1.08333 6.50004C1.08297 5.7511 1.22525 5.04693 1.51016 4.38754C1.79508 3.72815 2.18093 3.15489 2.6677 2.66775C3.15448 2.18061 3.72775 1.79476 4.3875 1.51021C5.04725 1.22565 5.75141 1.08337 6.5 1.08337C7.24858 1.08337 7.95275 1.22565 8.6125 1.51021C9.27225 1.79476 9.84551 2.18061 10.3323 2.66775C10.8191 3.15489 11.2051 3.72815 11.4904 4.38754C11.7756 5.04693 11.9177 5.7511 11.9167 6.50004C11.9156 7.24899 11.7733 7.95315 11.4898 8.61254C11.2063 9.27193 10.8204 9.84519 10.3323 10.3323C9.84399 10.8195 9.27073 11.2055 8.6125 11.4904C7.95411 11.7753 7.24995 11.9174 6.5 11.9167Z"
              fill="#8F2929"
            />
          </svg>
          <span className="text-sm font-medium text-[#8F2929]">Failed</span>
        </div>
      );
    default:
      return null;
  }
}
