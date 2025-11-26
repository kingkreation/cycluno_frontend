import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import LogBugModal from "../components/product/LogBugModal";

// Mock execution data
const mockExecutionDetail = {
  id: "exec-1",
  name: "Sprint 3 Regression",
  url: "https://staging.moniepoint.com",
  executedDate: "Nov 15, 2025  2:30 PM",
  environment: "QA Environment",
  status: "completed" as const,
  stats: {
    totalTests: 20,
    passed: 20,
    failed: 20,
    pending: 20,
    duration: 20,
  },
  testResults: [
    {
      testId: "TC-001",
      testCase: "Verify successful login with valid credentials",
      feature: "User Authentication",
      priority: "High" as const,
      status: "passed" as const,
      duration: "1m 45s",
    },
    {
      testId: "TC-001",
      testCase: "Verify password reset functionality",
      feature: "User Authentication",
      priority: "Low" as const,
      status: "pending" as const,
      duration: "1m 45s",
    },
    {
      testId: "TC-001",
      testCase: "Verify password reset functionality",
      feature: "User Authentication",
      priority: "Medium" as const,
      status: "pending" as const,
      duration: "1m 45s",
    },
    {
      testId: "TC-001",
      testCase: "Verify account lockout after multiple failed attempts",
      feature: "User Authentication",
      priority: "Low" as const,
      status: "failed" as const,
      duration: "1m 45s",
    },
    {
      testId: "TC-001",
      testCase: "Verify product filter by category",
      feature: "User Authentication",
      priority: "Medium" as const,
      status: "pending" as const,
      duration: "1m 45s",
    },
    {
      testId: "TC-001",
      testCase: "Verify product search with valid keywords",
      feature: "User Authentication",
      priority: "Low" as const,
      status: "failed" as const,
      duration: "1m 45s",
    },
  ],
  timeline: [
    {
      time: "14:23 PM",
      title: "Execution Started",
      description: "Sprint 12 - Login & Catalog Testing • QA Environment",
      status: "started" as const,
    },
    {
      time: "14:23 PM",
      title: "TC-001 Passed",
      description: "Verify successful login with valid credentials",
      status: "passed" as const,
    },
    {
      time: "14:27 PM",
      title: "TC-002 Failed • Bug Logged",
      description: "Verify login failure with invalid credentials • BUG-042",
      status: "failed" as const,
    },
    {
      time: "14:30 PM",
      title: "TC-003 Passed",
      description: "Verify password reset functionality",
      status: "passed" as const,
    },
    {
      time: "14:51 PM",
      title: "Execution Completed",
      description: "10 Passed • 2 Failed • 0 Pending • 28m total duration",
      status: "completed" as const,
    },
  ],
};

export default function ExecutionDetail() {
  const { id, executionId } = useParams<{ id: string; executionId: string }>();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<
    "all" | "passed" | "pending" | "failed"
  >("all");
  const [logBugModalOpen, setLogBugModalOpen] = useState(false);
  const [selectedTestCase, setSelectedTestCase] = useState<any>(null);

  console.log("Product ID:", id, "Execution ID:", executionId);

  const filteredResults = mockExecutionDetail.testResults.filter((result) => {
    if (activeFilter === "all") return true;
    return result.status === activeFilter;
  });

  const getPriorityColor = (priority: string) => {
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
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "passed":
        return (
          <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7F2] rounded-2xl">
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
          <div className="flex items-center gap-2 px-3 py-2 bg-[#FEF6E7] rounded-2xl">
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
          <div className="flex items-center gap-2 px-3 py-2 bg-[#FEEDED] rounded-2xl">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M6.5 7.25837L8.07083 8.82921C8.17013 8.92851 8.29652 8.97817 8.45 8.97817C8.60347 8.97817 8.72986 8.92851 8.82916 8.82921C8.92847 8.7299 8.97812 8.60351 8.97812 8.45004C8.97812 8.29657 8.92847 8.17018 8.82916 8.07087L7.25833 6.50004L8.82916 4.92921C8.92847 4.8299 8.97812 4.70351 8.97812 4.55004C8.97812 4.39657 8.92847 4.27018 8.82916 4.17087C8.72986 4.07157 8.60347 4.02192 8.45 4.02192C8.29652 4.02192 8.17013 4.07157 8.07083 4.17087L6.5 5.74171L4.92916 4.17087C4.82986 4.07157 4.70347 4.02192 4.55 4.02192C4.39652 4.02192 4.27013 4.07157 4.17083 4.17087C4.07152 4.27018 4.02187 4.39657 4.02187 4.55004C4.02187 4.70351 4.07152 4.8299 4.17083 4.92921L5.74166 6.50004L4.17083 8.07087C4.07152 8.17018 4.02187 8.29657 4.02187 8.45004C4.02187 8.60351 4.07152 8.7299 4.17083 8.82921C4.27013 8.92851 4.39652 8.97817 4.55 8.97817C4.70347 8.97817 4.82986 8.92851 4.92916 8.82921L6.5 7.25837ZM6.5 11.9167C5.75069 11.9167 5.04652 11.7744 4.3875 11.4899C3.72847 11.2053 3.1552 10.8195 2.6677 10.3323C2.1802 9.84519 1.79436 9.27193 1.51016 8.61254C1.22597 7.95315 1.08369 7.24899 1.08333 6.50004C1.08297 5.7511 1.22525 5.04693 1.51016 4.38754C1.79508 3.72815 2.18093 3.15489 2.6677 2.66775C3.15448 2.18061 3.72775 1.79476 4.3875 1.51021C5.04725 1.22565 5.75141 1.08337 6.5 1.08337C7.24858 1.08337 7.95275 1.22565 8.6125 1.51021C9.27225 1.79476 9.84551 2.18061 10.3323 2.66775C10.8191 3.15489 11.2051 3.72815 11.4904 4.38754C11.7756 5.04693 11.9177 5.7511 11.9167 6.50004C11.9156 7.24899 11.7733 7.95315 11.4898 8.61254C11.2064 9.27193 10.8205 9.84519 10.3323 10.3323C9.84407 10.8195 9.2708 11.2055 8.6125 11.4904C7.95419 11.7753 7.25002 11.9174 6.5 11.9167Z"
                fill="#8F2929"
              />
            </svg>
            <span className="text-sm font-medium text-[#8F2929]">Failed</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppLayout>
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 px-7 py-4 border-b-[0.6px] border-[#D3D5D7] bg-white">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M2.68332 9.90002C2.50554 9.76668 2.41954 9.59179 2.42532 9.37535C2.4311 9.15891 2.52266 8.98379 2.69999 8.85002C2.82221 8.76113 2.95554 8.71668 3.09999 8.71668C3.24443 8.71668 3.37777 8.76113 3.49999 8.85002L7.99999 12.3334L12.5 8.85002C12.6222 8.76113 12.7555 8.71668 12.9 8.71668C13.0444 8.71668 13.1778 8.76113 13.3 8.85002C13.4778 8.98335 13.5695 9.15824 13.5753 9.37468C13.5811 9.59113 13.4949 9.76624 13.3167 9.90002L8.81666 13.4C8.57221 13.5889 8.29999 13.6833 7.99999 13.6833C7.69999 13.6833 7.42777 13.5889 7.18332 13.4L2.68332 9.90002ZM7.18332 10.0333L3.34999 7.05002C3.00554 6.78335 2.83332 6.43335 2.83332 6.00002C2.83332 5.56668 3.00554 5.21668 3.34999 4.95002L7.18332 1.96668C7.42777 1.77779 7.69999 1.68335 7.99999 1.68335C8.29999 1.68335 8.57221 1.77779 8.81666 1.96668L12.65 4.95002C12.9944 5.21668 13.1667 5.56668 13.1667 6.00002C13.1667 6.43335 12.9944 6.78335 12.65 7.05002L8.81666 10.0333C8.57221 10.2222 8.29999 10.3167 7.99999 10.3167C7.69999 10.3167 7.42777 10.2222 7.18332 10.0333ZM7.99999 8.96668L11.8333 6.00002L7.99999 3.03335L4.16665 6.00002L7.99999 8.96668Z"
            fill="#737373"
          />
        </svg>
        <span className="text-base font-medium text-[#737373]">Products</span>
        <span className="text-base font-light text-[#737373]">/</span>
        <span className="text-base font-medium text-[#737373]">
          Moniepoint App
        </span>
        <span className="text-base font-light text-[#737373]">/</span>
        <span className="text-base font-medium text-[#737373]">Execute</span>
        <span className="text-base font-light text-[#737373]">/</span>
        <span className="text-base font-medium text-[#737373]">
          Sprint 3 Regression
        </span>
      </div>

      {/* Content */}
      <div className="bg-white min-h-screen">
        <div className="p-7 space-y-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    if (id) {
                      navigate(`/products/${id}`, {
                        state: { activeTab: "execute" },
                      });
                    } else {
                      navigate(-1);
                    }
                  }}
                  className="flex items-center gap-3 text-[#72A7AE] hover:text-[#146C78] transition-colors w-fit"
                >
                  <svg width="13" height="8" viewBox="0 0 13 8" fill="none">
                    <path
                      d="M0.146447 3.32845C-0.0488155 3.52372 -0.0488155 3.8403 0.146447 4.03556L3.32843 7.21754C3.52369 7.4128 3.84027 7.4128 4.03553 7.21754C4.2308 7.02228 4.2308 6.7057 4.03553 6.51043L1.20711 3.68201L4.03553 0.85358C4.2308 0.658318 4.2308 0.341735 4.03553 0.146473C3.84027 -0.0487893 3.52369 -0.0487893 3.32843 0.146473L0.146447 3.32845ZM12.5 4.18201C12.7761 4.18201 13 3.95815 13 3.68201C13 3.40586 12.7761 3.18201 12.5 3.18201V3.68201V4.18201ZM0.5 3.68201V4.18201H12.5V3.68201V3.18201H0.5V3.68201Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <h1 className="text-xl sm:text-2xl font-bold text-[#262626]">
                    Execution Report: {mockExecutionDetail.name}
                  </h1>
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7F2] rounded-2xl w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#176549]"></div>
                    <span className="text-xs sm:text-sm font-medium text-[#176549]">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-base text-[#A3A3A3] font-medium break-all">
                  {mockExecutionDetail.url}
                </span>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-[#A3A3A3]"></div>
                <span className="text-xs sm:text-sm text-[#A3A3A3] font-medium">
                  Executed on {mockExecutionDetail.executedDate}
                </span>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-[#A3A3A3]"></div>
                <span className="text-xs sm:text-sm text-[#A3A3A3] font-medium">
                  {mockExecutionDetail.environment}
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <button className="flex items-center justify-center sm:justify-start gap-2 px-3 py-3 bg-[#146C78] text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-[#105660] transition-colors">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <g clipPath="url(#clip0)">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M5.0325 0.0199207C5.98174 -0.0610867 6.93574 0.105862 7.80106 0.504414C8.66638 0.902966 9.41333 1.51945 9.96875 2.29348V1.20311C9.96875 1.06636 10.0231 0.935205 10.1198 0.838506C10.2165 0.741808 10.3476 0.687483 10.4844 0.687483C10.6211 0.687483 10.7523 0.741808 10.849 0.838506C10.9457 0.935205 11 1.06636 11 1.20311V4.12498H8.07812C7.94137 4.12498 7.81022 4.07066 7.71352 3.97396C7.61683 3.87726 7.5625 3.74611 7.5625 3.60936C7.5625 3.47261 7.61683 3.34145 7.71352 3.24476C7.81022 3.14806 7.94137 3.09373 8.07812 3.09373H9.26544C8.79527 2.35804 8.11988 1.7762 7.32271 1.42008C6.52555 1.06395 5.64152 0.949151 4.77983 1.08985C3.91815 1.23055 3.11655 1.62059 2.47407 2.21179C1.83158 2.80299 1.37636 3.56945 1.16463 4.41648C1.14901 4.48302 1.12032 4.54579 1.08022 4.60114C1.04013 4.65649 0.989431 4.70332 0.931077 4.7389C0.872723 4.77448 0.807878 4.7981 0.740312 4.8084C0.672746 4.81869 0.603807 4.81545 0.537505 4.79887C0.471202 4.78228 0.408858 4.75268 0.354099 4.71178C0.29934 4.67088 0.253258 4.61951 0.218532 4.56064C0.183806 4.50177 0.16113 4.43659 0.151822 4.36888C0.142514 4.30117 0.14676 4.23229 0.164312 4.16623C0.442436 3.05415 1.06109 2.05676 1.93379 1.31348C2.8065 0.570205 3.88964 0.118185 5.03181 0.0206082L5.0325 0.0199207ZM2.695 10.2307C3.43199 10.6675 4.26084 10.9261 5.11547 10.9859C5.9701 11.0457 6.82688 10.905 7.61752 10.5751C8.40816 10.2451 9.11078 9.73505 9.66939 9.08549C10.228 8.43593 10.6271 7.66486 10.835 6.83373C10.866 6.70187 10.8438 6.56312 10.7733 6.44747C10.7027 6.33183 10.5896 6.24857 10.4582 6.2157C10.3268 6.18282 10.1877 6.20298 10.071 6.2718C9.95437 6.34062 9.86947 6.45258 9.83469 6.58348C9.62284 7.43034 9.16759 8.1966 8.52517 8.78765C7.88274 9.3787 7.08127 9.76864 6.21973 9.90933C5.35819 10.05 4.47431 9.93529 3.67724 9.57932C2.88016 9.22334 2.20481 8.6417 1.73456 7.90623H2.92188C3.05863 7.90623 3.18978 7.85191 3.28648 7.75521C3.38318 7.65851 3.4375 7.52736 3.4375 7.39061C3.4375 7.25386 3.38318 7.1227 3.28648 7.02601C3.18978 6.92931 3.05863 6.87498 2.92188 6.87498H0V9.79686C0 9.93361 0.0543246 10.0648 0.151023 10.1615C0.247722 10.2582 0.378873 10.3125 0.515625 10.3125C0.652377 10.3125 0.783528 10.2582 0.880227 10.1615C0.976925 10.0648 1.03125 9.93361 1.03125 9.79686V8.70648C1.47454 9.32407 2.04104 9.84305 2.695 10.2307Z"
                      fill="white"
                    />
                  </g>
                </svg>
                Rerun
              </button>
              <button className="flex items-center gap-2 px-3 py-3 bg-[#D0E2E4] text-[#105660] text-sm font-medium rounded-lg hover:bg-[#BED5D8] transition-colors">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <path
                    d="M14.1666 11.6667V16.6667M11.6666 14.1667H16.6666M4.99998 8.33331H6.66665C7.58712 8.33331 8.33331 7.58712 8.33331 6.66665V4.99998C8.33331 4.07951 7.58712 3.33331 6.66665 3.33331H4.99998C4.07951 3.33331 3.33331 4.07951 3.33331 4.99998V6.66665C3.33331 7.58712 4.07951 8.33331 4.99998 8.33331ZM13.3333 8.33331H15C15.9205 8.33331 16.6666 7.58712 16.6666 6.66665V4.99998C16.6666 4.07951 15.9205 3.33331 15 3.33331H13.3333C12.4128 3.33331 11.6666 4.07951 11.6666 4.99998V6.66665C11.6666 7.58712 12.4128 8.33331 13.3333 8.33331ZM4.99998 16.6666H6.66665C7.58712 16.6666 8.33331 15.9205 8.33331 15V13.3333C8.33331 12.4128 7.58712 11.6666 6.66665 11.6666H4.99998C4.07951 11.6666 3.33331 12.4128 3.33331 13.3333V15C3.33331 15.9205 4.07951 16.6666 4.99998 16.6666Z"
                    stroke="#105660"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Export
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            <StatCard
              icon={<LayersIcon />}
              count={mockExecutionDetail.stats.totalTests}
              label="Total Tests"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockExecutionDetail.stats.passed}
              label="Passed"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockExecutionDetail.stats.failed}
              label="Failed"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockExecutionDetail.stats.pending}
              label="Pending"
            />
            <StatCard
              icon={<LayersIcon />}
              count={mockExecutionDetail.stats.duration}
              label="Duration"
            />
          </div>

          {/* Test Results Section */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#262626]">
                Test Results ({filteredResults.length})
              </h3>
              <div className="flex items-center gap-1 p-1 border-[0.7px] border-[#D3D5D7] rounded-xl bg-white overflow-x-auto">
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === "all"
                      ? "bg-[#146C78] text-white"
                      : "text-[#737373]"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter("passed")}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === "passed"
                      ? "bg-[#146C78] text-white"
                      : "text-[#737373]"
                  }`}
                >
                  Passed
                </button>
                <button
                  onClick={() => setActiveFilter("pending")}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === "pending"
                      ? "bg-[#146C78] text-white"
                      : "text-[#737373]"
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setActiveFilter("failed")}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === "failed"
                      ? "bg-[#146C78] text-white"
                      : "text-[#737373]"
                  }`}
                >
                  Failed
                </button>
              </div>
            </div>

            {/* Results Table */}
            <div className="flex flex-col border-[0.6px] border-[#D3D5D7] rounded-xl overflow-hidden bg-white">
              {/* Table Header */}
              <div className="flex justify-between items-center px-4 sm:px-5 py-4 sm:py-5 bg-[#F9F9F9] border-b-[0.6px] border-[#D3D5D7] overflow-x-auto">
                <div className="min-w-[80px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Test ID
                  </span>
                </div>
                <div className="min-w-[200px] sm:w-[300px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Test Case
                  </span>
                </div>
                <div className="min-w-[100px] sm:w-[160px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Feature
                  </span>
                </div>
                <div className="min-w-[60px] sm:w-[76px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Priority
                  </span>
                </div>
                <div className="min-w-[80px] sm:w-[101px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Status
                  </span>
                </div>
                <div className="min-w-[60px]">
                  <span className="text-xs sm:text-sm font-medium text-[#737373]">
                    Duration
                  </span>
                </div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-[#D3D5D7] overflow-x-auto">
                {filteredResults.map((result, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center px-4 sm:px-5 py-3 sm:py-4 min-w-full"
                  >
                    <div className="min-w-[80px]">
                      <span className="text-xs sm:text-base font-semibold text-[#146C78]">
                        {result.testId}
                      </span>
                    </div>
                    <div className="min-w-[200px] sm:w-[300px]">
                      <span className="text-xs sm:text-base font-medium text-[#404040]">
                        {result.testCase}
                      </span>
                    </div>
                    <div className="min-w-[100px] sm:w-[160px]">
                      <span className="text-xs sm:text-base font-medium text-[#404040]">
                        {result.feature}
                      </span>
                    </div>
                    <div className="min-w-[60px] sm:w-[76px] flex items-center gap-1">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 17 17"
                        fill="none"
                        className="hidden sm:block"
                      >
                        <path
                          d="M2.83301 3.54159C2.83302 3.44739 2.85182 3.35415 2.88831 3.2673C2.9248 3.18046 2.97824 3.10177 3.04551 3.03584C3.81748 2.27908 4.84882 1.84494 5.9296 1.82178C7.01038 1.79862 8.05937 2.18818 8.86305 2.91117L9.11167 3.1435C9.62835 3.5962 10.2919 3.84576 10.9788 3.84576C11.6658 3.84576 12.3293 3.5962 12.846 3.1435L13.0224 2.98271C13.4545 2.64059 14.104 2.914 14.1628 3.46154L14.1663 3.54159V9.91659C14.1663 10.0108 14.1475 10.104 14.111 10.1909C14.0746 10.2777 14.0211 10.3564 13.9538 10.4223C13.1819 11.1791 12.1505 11.6132 11.0698 11.6364C9.98897 11.6596 8.93998 11.27 8.1363 10.547L7.88767 10.3147C7.38726 9.87621 6.74851 9.62784 6.08335 9.61308C5.41819 9.59832 4.76905 9.8181 4.24967 10.2339V14.8749C4.24947 15.0555 4.18034 15.2291 4.05641 15.3604C3.93247 15.4917 3.76308 15.5707 3.58285 15.5813C3.40262 15.5918 3.22516 15.5332 3.08671 15.4173C2.94826 15.3014 2.85929 15.1371 2.83797 14.9578L2.83301 14.8749V3.54159Z"
                          fill={getPriorityColor(result.priority)}
                        />
                      </svg>
                      <span className="text-xs sm:text-sm font-medium text-[#404040]">
                        {result.priority}
                      </span>
                    </div>
                    <div className="min-w-[80px] sm:w-[101px]">
                      {getStatusBadge(result.status)}
                    </div>
                    <div className="min-w-[60px]">
                      <span className="text-xs sm:text-sm font-medium text-[#404040]">
                        {result.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Execution Timeline */}
          <div className="flex flex-col gap-6 sm:gap-8">
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#262626]">
              Execution Timeline
            </h3>

            <div className="flex gap-4 sm:gap-9">
              {/* Timeline Dots and Lines */}
              <div className="relative flex flex-col items-center w-[18px]">
                {mockExecutionDetail.timeline.map((item, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div
                      className={`w-[18px] h-[18px] rounded-full border-2 ${
                        item.status === "started" || item.status === "completed"
                          ? "border-[#146C78]"
                          : item.status === "passed"
                            ? "border-[#27A979]"
                            : "border-[#EF4444]"
                      }`}
                    ></div>
                    {index < mockExecutionDetail.timeline.length - 1 && (
                      <div className="w-[2px] h-[76px] bg-[#E5E5E5]"></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Timeline Content */}
              <div className="flex-1 flex flex-col gap-8">
                {mockExecutionDetail.timeline.map((item, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    <span className="text-base font-light text-[#737373]">
                      {item.time}
                    </span>
                    <h4 className="text-base font-medium text-[#262626]">
                      {item.title}
                    </h4>
                    <p className="text-base font-light text-[#404040]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <LogBugModal
        isOpen={logBugModalOpen}
        onClose={() => setLogBugModalOpen(false)}
        testCase={selectedTestCase}
        productId={Number(id)}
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
    <div className="flex items-center gap-3 p-3 border-[0.6px] border-[#D3D5D7] rounded-xl bg-white">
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
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M3.35415 12.375C3.13193 12.2084 3.02443 11.9897 3.03165 11.7192C3.03887 11.4486 3.15332 11.2297 3.37499 11.0625C3.52776 10.9514 3.69443 10.8959 3.87499 10.8959C4.05554 10.8959 4.22221 10.9514 4.37499 11.0625L9.99999 15.4167L15.625 11.0625C15.7778 10.9514 15.9444 10.8959 16.125 10.8959C16.3055 10.8959 16.4722 10.9514 16.625 11.0625C16.8472 11.2292 16.9619 11.4478 16.9692 11.7184C16.9764 11.9889 16.8686 12.2078 16.6458 12.375L11.0208 16.75C10.7153 16.9861 10.375 17.1042 9.99999 17.1042C9.62499 17.1042 9.28471 16.9861 8.97915 16.75L3.35415 12.375ZM8.97915 12.5417L4.18749 8.81252C3.75693 8.47919 3.54165 8.04169 3.54165 7.50002C3.54165 6.95835 3.75693 6.52085 4.18749 6.18752L8.97915 2.45835C9.28471 2.22224 9.62499 2.10419 9.99999 2.10419C10.375 2.10419 10.7153 2.22224 11.0208 2.45835L15.8125 6.18752C16.243 6.52085 16.4583 6.95835 16.4583 7.50002C16.4583 8.04169 16.243 8.47919 15.8125 8.81252L11.0208 12.5417C10.7153 12.7778 10.375 12.8959 9.99999 12.8959C9.62499 12.8959 9.28471 12.7778 8.97915 12.5417ZM9.99999 11.2084L14.7917 7.50002L9.99999 3.79169L5.20832 7.50002L9.99999 11.2084Z"
        fill="#27A979"
      />
    </svg>
  );
}
