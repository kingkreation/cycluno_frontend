interface ExecuteEmptyStateProps {
  onStartExecuting: () => void;
}

export default function ExecuteEmptyState({
  onStartExecuting,
}: ExecuteEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-8">
      <div className="flex flex-col items-center gap-6 max-w-md">
        {/* Heading */}
        <h2 className="text-2xl font-semibold text-[#262626] text-center leading-[130%]">
          Ready to Execute Your Tests?
        </h2>

        {/* Description */}
        <p className="text-sm font-medium text-[#737373] text-center leading-[160%]">
          You have 28 test cases designed across 5 features. Start your first
          execution with Cycluno's AI powered plugin
        </p>

        {/* Start Executing Button */}
        <button
          onClick={onStartExecuting}
          className="flex items-center gap-2.5 px-5 py-4 bg-[#146C78] hover:bg-[#105660] text-white rounded-xl border border-white transition-colors"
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
              d="M4.25159 3.56994C4.27184 3.39965 4.33155 3.23643 4.42595 3.09325C4.52036 2.95008 4.64686 2.83091 4.7954 2.7452C4.94395 2.6595 5.11044 2.60963 5.28164 2.59956C5.45283 2.58949 5.62402 2.6195 5.78159 2.68719C6.57809 3.02769 8.36309 3.83694 10.6281 5.14419C12.8938 6.45219 14.4876 7.59444 15.1798 8.11269C15.7708 8.55594 15.7723 9.43494 15.1806 9.87969C14.4951 10.3949 12.9208 11.5222 10.6281 12.8467C8.33309 14.1712 6.56909 14.9707 5.78009 15.3067C5.10059 15.5969 4.34009 15.1567 4.25159 14.4239C4.14809 13.5674 3.95459 11.6227 3.95459 8.99619C3.95459 6.37119 4.14734 4.42719 4.25159 3.56994Z"
              fill="white"
            />
          </svg>
          <span className="text-base font-medium leading-[150%]">
            Start Executing
          </span>
        </button>
      </div>
    </div>
  );
}
