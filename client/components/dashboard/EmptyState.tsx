import { typography } from "../../lib/typography";

interface EmptyStateProps {
  onCreateProduct: () => void;
}

export default function EmptyState({ onCreateProduct }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-32">
      {/* Illustration */}
      <div className="relative flex items-center justify-center">
        {/* Placeholder square with circles */}
        <div className="w-[120px] h-[120px] border-2 border-dashed border-[#BEC0C2] rounded-lg flex items-center justify-center relative">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="24" cy="24" r="3" fill="#BEC0C2" />
            <circle cx="24" cy="12" r="2" fill="#BEC0C2" />
            <circle cx="24" cy="36" r="2" fill="#BEC0C2" />
          </svg>
        </div>

        {/* Plus icon in teal circle */}
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#146C78] rounded-full flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 4V16M4 10H16"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col items-center gap-3 max-w-lg text-center px-4">
        <p className={`${typography.h3} text-base sm:text-lg`}>
          Looks like you haven't created any products yet.
        </p>
        <p className={`${typography.bodySecondary} leading-relaxed`}>
          Ready to design, execute, and report? Start by creating your first
          product and let Cycluno's AI transform your QA workflow.
        </p>
      </div>

      {/* CTA Button */}
      <button
        onClick={onCreateProduct}
        className={`px-6 py-3 bg-[#146C78] text-white font-semibold rounded-xl hover:bg-[#105660] transition-colors ${typography.button}`}
      >
        Create product
      </button>
    </div>
  );
}
