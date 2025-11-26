import { useState } from "react";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
}

export interface FilterOptions {
  priority: ("High" | "Medium" | "Low")[];
  loggedBy: string[];
}

export default function FilterModal({
  isOpen,
  onClose,
  onApplyFilters,
}: FilterModalProps) {
  const [selectedPriorities, setSelectedPriorities] = useState<
    ("High" | "Medium" | "Low")[]
  >([]);
  const [selectedLoggedBy, setSelectedLoggedBy] = useState<string[]>([]);

  const priorityOptions = ["High", "Medium", "Low"] as const;
  const loggedByOptions = ["Manual", "Automated", "AI-Generated"];

  const handleApplyFilters = () => {
    onApplyFilters({
      priority: selectedPriorities,
      loggedBy: selectedLoggedBy,
    });
    onClose();
  };

  const handleClearFilters = () => {
    setSelectedPriorities([]);
    setSelectedLoggedBy([]);
    onApplyFilters({
      priority: [],
      loggedBy: [],
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[501px] overflow-hidden flex flex-col max-h-[90vh]">
          {/* Header */}
          <div className="px-7 py-8 border-b border-[#F1F2F3]">
            <div className="flex items-center justify-between">
              <h2 className="text-[32px] font-semibold text-[#262626] leading-[125%]">
                Filter Test Cases
              </h2>
              <button
                onClick={onClose}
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

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-7 py-7">
            <div className="flex flex-col gap-8">
              {/* Priority Filter */}
              <div className="flex flex-col gap-4">
                <label className="text-xl font-semibold text-[#262626]">
                  Priority
                </label>
                <div className="flex flex-col gap-3">
                  {priorityOptions.map((priority) => (
                    <label
                      key={priority}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <div
                        className="w-5 h-5 rounded border border-[#D3D5D7] bg-white flex items-center justify-center cursor-pointer"
                        onClick={() => {
                          setSelectedPriorities((prev) =>
                            prev.includes(priority)
                              ? prev.filter((p) => p !== priority)
                              : [...prev, priority],
                          );
                        }}
                      >
                        {selectedPriorities.includes(priority) && (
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
                      <span className="text-base text-[#404040] font-medium">
                        {priority}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Logged By Filter */}
              <div className="flex flex-col gap-4">
                <label className="text-xl font-semibold text-[#262626]">
                  Logged By
                </label>
                <div className="flex flex-col gap-3">
                  {loggedByOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <div
                        className="w-5 h-5 rounded border border-[#D3D5D7] bg-white flex items-center justify-center cursor-pointer"
                        onClick={() => {
                          setSelectedLoggedBy((prev) =>
                            prev.includes(option)
                              ? prev.filter((o) => o !== option)
                              : [...prev, option],
                          );
                        }}
                      >
                        {selectedLoggedBy.includes(option) && (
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
                      <span className="text-base text-[#404040] font-medium">
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-7 py-5 border-t border-[#F1F2F3] flex items-center justify-between gap-3">
            <button
              onClick={handleClearFilters}
              className="px-5 py-3 text-[#146C78] font-medium rounded-lg hover:bg-[#F9F9F9] transition-colors"
            >
              Clear Filters
            </button>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-3 text-[#146C78] font-medium rounded-lg border border-[#D3D5D7] hover:bg-[#F9F9F9] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyFilters}
                className="px-5 py-3 bg-[#146C78] text-white font-medium rounded-lg hover:bg-[#105660] transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
