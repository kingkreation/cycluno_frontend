import { useNavigate } from "react-router-dom";

// Mock execution data
const mockExecutions = [
  {
    id: "exec-1",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    status: "failed" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-2",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    status: "pending" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-3",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    status: "passed" as const,
    date: "2024-10-11 12:56",
  },
  {
    id: "exec-4",
    name: "Verify successful login with valid credentials",
    total: 20,
    passed: 20,
    failed: 20,
    status: "passed" as const,
    date: "2024-10-11 12:56",
  },
];

interface ExecutionHistoryProps {
  productId: string;
  onNewExecution?: () => void;
}

export default function ExecutionHistory({
  productId,
  onNewExecution,
}: ExecutionHistoryProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-[#262626]">
          Execution History
        </h2>
        <button
          onClick={onNewExecution}
          className="flex items-center gap-2 px-3 py-2 bg-[#146C78] text-white rounded-lg hover:bg-[#105660] transition-colors"
        >
          <svg
            width="10"
            height="11"
            viewBox="0 0 10 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0.246097 0.805646C0.26288 0.664538 0.31235 0.529291 0.390574 0.410657C0.468798 0.292023 0.573619 0.193273 0.696704 0.122258C0.819789 0.0512428 0.957743 0.00992056 1.0996 0.00157641C1.24146 -0.00676775 1.38331 0.0180963 1.51387 0.0741917C2.17385 0.356333 3.65292 1.02688 5.52971 2.11008C7.40713 3.1939 8.72773 4.14038 9.30133 4.5698C9.79104 4.93709 9.79228 5.66543 9.30195 6.03396C8.73394 6.4609 7.42951 7.39494 5.52971 8.49243C3.62806 9.58993 2.1664 10.2524 1.51262 10.5308C0.949585 10.7713 0.319429 10.4065 0.246097 9.79936C0.160336 9.08965 0 7.47822 0 5.30188C0 3.12678 0.159714 1.51597 0.246097 0.805646Z"
              fill="white"
            />
          </svg>
          <span className="text-sm font-light">New Execution</span>
        </button>
      </div>

      {/* Table */}
      <div className="flex flex-col border-[0.6px] border-[#D3D5D7] rounded-xl bg-white overflow-hidden">
        {/* Table Header */}
        <div className="flex justify-between items-center px-4 py-5 bg-[#F9F9F9] border-b-[0.6px] border-[#D3D5D7]">
          <div className="w-[250px] px-3">
            <span className="text-sm font-medium text-[#737373]">
              Execution Name
            </span>
          </div>
          <div className="w-[50px]">
            <span className="text-sm font-medium text-[#737373]">Total</span>
          </div>
          <div className="w-[50px]">
            <span className="text-sm font-medium text-[#737373]">Passed</span>
          </div>
          <div className="w-[50px]">
            <span className="text-sm font-medium text-[#737373]">Failed</span>
          </div>
          <div className="w-[80px] flex justify-center">
            <span className="text-sm font-medium text-[#737373]">Status</span>
          </div>
          <div className="w-[117px]">
            <span className="text-sm font-medium text-[#737373]">Date</span>
          </div>
          <div className="w-[101px]">
            <span className="text-sm font-medium text-[#737373]">Actions</span>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-[#F1F2F3]">
          {mockExecutions.map((execution, index) => (
            <div
              key={execution.id}
              className={`flex justify-between items-center px-4 py-5 hover:bg-[#F9F9F9] transition-colors ${
                index === 0 ? "bg-[#E8F1F2]" : ""
              }`}
            >
              <div className="w-[250px] px-3">
                <span className="text-base font-medium text-[#404040] line-clamp-2">
                  {execution.name}
                </span>
              </div>
              <div className="w-[50px]">
                <span className="text-sm font-medium text-[#404040]">
                  {execution.total}
                </span>
              </div>
              <div className="w-[50px]">
                <span className="text-sm font-medium text-[#404040]">
                  {execution.passed}
                </span>
              </div>
              <div className="w-[50px]">
                <span className="text-sm font-medium text-[#404040]">
                  {execution.failed}
                </span>
              </div>
              <div className="w-[101px]">
                {execution.status === "failed" && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#FEEDED] rounded-2xl">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.5 7.25837L8.07083 8.82921C8.17013 8.92851 8.29652 8.97817 8.45 8.97817C8.60347 8.97817 8.72986 8.92851 8.82916 8.82921C8.92847 8.7299 8.97812 8.60351 8.97812 8.45004C8.97812 8.29657 8.92847 8.17018 8.82916 8.07087L7.25833 6.50004L8.82916 4.92921C8.92847 4.8299 8.97812 4.70351 8.97812 4.55004C8.97812 4.39657 8.92847 4.27018 8.82916 4.17087C8.72986 4.07157 8.60347 4.02192 8.45 4.02192C8.29652 4.02192 8.17013 4.07157 8.07083 4.17087L6.5 5.74171L4.92916 4.17087C4.82986 4.07157 4.70347 4.02192 4.55 4.02192C4.39652 4.02192 4.27013 4.07157 4.17083 4.17087C4.07152 4.27018 4.02187 4.39657 4.02187 4.55004C4.02187 4.70351 4.07152 4.8299 4.17083 4.92921L5.74166 6.50004L4.17083 8.07087C4.07152 8.17018 4.02187 8.29657 4.02187 8.45004C4.02187 8.60351 4.07152 8.7299 4.17083 8.82921C4.27013 8.92851 4.39652 8.97817 4.55 8.97817C4.70347 8.97817 4.82986 8.92851 4.92916 8.82921L6.5 7.25837ZM6.5 11.9167C5.75069 11.9167 5.04652 11.7744 4.3875 11.4899C3.72847 11.2053 3.1552 10.8195 2.6677 10.3323C2.1802 9.84519 1.79436 9.27193 1.51016 8.61254C1.22597 7.95315 1.08369 7.24899 1.08333 6.50004C1.08297 5.7511 1.22525 5.04693 1.51016 4.38754C1.79508 3.72815 2.18093 3.15489 2.6677 2.66775C3.15448 2.18061 3.72775 1.79476 4.3875 1.51021C5.04725 1.22565 5.75141 1.08337 6.5 1.08337C7.24858 1.08337 7.95275 1.22565 8.6125 1.51021C9.27225 1.79476 9.84551 2.18061 10.3323 2.66775C10.8191 3.15489 11.2051 3.72815 11.4904 4.38754C11.7756 5.04693 11.9177 5.7511 11.9167 6.50004C11.9156 7.24899 11.7733 7.95315 11.4898 8.61254C11.2064 9.27193 10.8205 9.84519 10.3323 10.3323C9.84407 10.8195 9.2708 11.2055 8.6125 11.4904C7.95419 11.7753 7.25002 11.9174 6.5 11.9167Z"
                        fill="#8F2929"
                      />
                    </svg>
                    <span className="text-sm font-medium text-[#8F2929]">
                      Failed
                    </span>
                  </div>
                )}
                {execution.status === "pending" && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#FEF6E7] rounded-2xl">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.25 1.08337V4.33337L5.41667 6.50004L3.25 8.66671V11.9167H9.75V8.66671L7.58333 6.50004L9.75 4.33337V1.08337H3.25Z"
                        fill="#935F07"
                      />
                    </svg>
                    <span className="text-sm font-medium text-[#935F07]">
                      Pending
                    </span>
                  </div>
                )}
                {execution.status === "passed" && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7F2] rounded-2xl">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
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
                      <defs>
                        <clipPath id="clip0">
                          <rect width="13" height="13" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                    <span className="text-sm font-medium text-[#176549]">
                      Passed
                    </span>
                  </div>
                )}
              </div>
              <div className="w-[117px]">
                <span className="text-sm font-medium text-[#404040]">
                  {execution.date}
                </span>
              </div>
              <div className="w-[101px] flex items-center gap-3">
                <button
                  onClick={() =>
                    navigate(
                      `/products/${productId}/executions/${execution.id}`,
                    )
                  }
                  className="px-2 py-2 bg-[#146C78] text-white text-sm font-medium rounded-lg hover:bg-[#105660] transition-colors"
                >
                  Report
                </button>
                <button className="text-[#404040] hover:text-[#146C78]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_246_3407)">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M7.32 0.0289756C8.70071 -0.0888534 10.0884 0.153982 11.347 0.733693C12.6056 1.31341 13.6921 2.21011 14.5 3.33598V1.74998C14.5 1.55106 14.579 1.3603 14.7197 1.21965C14.8603 1.07899 15.0511 0.999976 15.25 0.999976C15.4489 0.999976 15.6397 1.07899 15.7803 1.21965C15.921 1.3603 16 1.55106 16 1.74998V5.99998H11.75C11.5511 5.99998 11.3603 5.92096 11.2197 5.78031C11.079 5.63965 11 5.44889 11 5.24998C11 5.05106 11.079 4.8603 11.2197 4.71965C11.3603 4.57899 11.5511 4.49998 11.75 4.49998H13.477C12.7931 3.42988 11.8107 2.58356 10.6512 2.06556C9.4917 1.54757 8.20584 1.38058 6.95248 1.58524C5.69912 1.7899 4.53316 2.35723 3.59864 3.21715C2.66412 4.07708 2.00198 5.19192 1.694 6.42398C1.67128 6.52076 1.62955 6.61206 1.57123 6.69257C1.51291 6.77308 1.43917 6.84119 1.35429 6.89294C1.26942 6.9447 1.1751 6.97906 1.07682 6.99403C0.97854 7.00901 0.878265 7.0043 0.781825 6.98017C0.685385 6.95604 0.594703 6.91298 0.515053 6.8535C0.435404 6.79401 0.368375 6.71928 0.317865 6.63366C0.267355 6.54803 0.234371 6.45322 0.220832 6.35473C0.207293 6.25625 0.213469 6.15605 0.239 6.05998C0.643544 4.4424 1.5434 2.99166 2.81279 1.91052C4.08218 0.82939 5.65766 0.171906 7.319 0.0299756L7.32 0.0289756ZM3.92 14.881C4.99199 15.5164 6.19758 15.8925 7.44068 15.9795C8.68378 16.0665 9.93001 15.8618 11.08 15.3819C12.23 14.902 13.252 14.1601 14.0646 13.2153C14.8771 12.2704 15.4577 11.1489 15.76 9.93997C15.805 9.74817 15.7728 9.54635 15.6702 9.37814C15.5676 9.20993 15.403 9.08883 15.2119 9.04101C15.0207 8.9932 14.8185 9.02251 14.6488 9.12261C14.4791 9.22271 14.3556 9.38557 14.305 9.57598C13.9969 10.8078 13.3347 11.9223 12.4002 12.782C11.4658 13.6417 10.3 14.2089 9.04688 14.4136C7.79373 14.6182 6.50809 14.4513 5.34871 13.9336C4.18933 13.4158 3.20699 12.5698 2.523 11.5H4.25C4.44891 11.5 4.63968 11.421 4.78033 11.2803C4.92098 11.1397 5 10.9489 5 10.75C5 10.5511 4.92098 10.3603 4.78033 10.2196C4.63968 10.079 4.44891 9.99998 4.25 9.99998H0V14.25C0 14.4489 0.0790176 14.6397 0.21967 14.7803C0.360322 14.921 0.551088 15 0.75 15C0.948912 15 1.13968 14.921 1.28033 14.7803C1.42098 14.6397 1.5 14.4489 1.5 14.25V12.664C2.14478 13.5623 2.96879 14.3172 3.92 14.881Z"
                        fill="#404040"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_246_3407">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
