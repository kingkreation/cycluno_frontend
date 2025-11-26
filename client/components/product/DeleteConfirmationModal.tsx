interface DeleteConfirmationModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isDangerous?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmationModal({
  isOpen,
  title,
  description,
  confirmText = "Delete",
  cancelText = "Cancel",
  isDangerous = true,
  onConfirm,
  onCancel,
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[501px] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-7 py-8 border-b border-[#F1F2F3]">
            <div className="flex items-center justify-between">
              <h2 className="text-[32px] font-semibold text-[#262626] leading-[125%]">
                {title}
              </h2>
              <button
                onClick={onCancel}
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
          <div className="px-7 py-7">
            <p className="text-base text-[#737373] leading-[150%]">
              {description}
            </p>
          </div>

          {/* Footer */}
          <div className="px-7 py-5 border-t border-[#F1F2F3] flex items-center justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-5 py-3 text-[#146C78] font-medium rounded-lg border border-[#D3D5D7] hover:bg-[#F9F9F9] transition-colors"
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              className={`px-5 py-3 text-white font-medium rounded-lg transition-colors ${
                isDangerous
                  ? "bg-[#EF4444] hover:bg-[#DC2626]"
                  : "bg-[#146C78] hover:bg-[#105660]"
              }`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
