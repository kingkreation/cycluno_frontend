import { typography } from "../../lib/typography";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  features: number;
  testCases: number;
  bugs: number;
  onClick?: () => void;
}

export default function ProductCard({
  id,
  name,
  description,
  features,
  testCases,
  bugs,
  onClick,
}: ProductCardProps) {
  return (
    <div className="flex flex-col gap-4 p-5 bg-white rounded-xl border border-[#E8E8E8] hover:shadow-md transition-shadow cursor-pointer" onClick={onClick}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`${typography.h3} text-base sm:text-lg`}>{name}</h3>
          <p className={`${typography.small} mt-1`}>{description}</p>
        </div>
        <button className="text-[#737373] hover:text-[#262626] transition-colors p-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="6" r="1.5" fill="currentColor" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            <circle cx="12" cy="18" r="1.5" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Stats */}
      <div className={`flex items-center gap-3 ${typography.small} flex-wrap`}>
        <span className="text-[#737373]">
          <span className="font-semibold text-[#262626]">{features}</span>{" "}
          Features
        </span>
        <span className="text-[#D3D5D7]">•</span>
        <span className="text-[#737373]">
          <span className="font-semibold text-[#262626]">{testCases}</span> Test
          Cases
        </span>
        <span className="text-[#D3D5D7]">•</span>
        <span className="text-[#737373]">
          <span className="font-semibold text-[#262626]">{bugs}</span> Bugs
        </span>
      </div>
    </div>
  );
}
