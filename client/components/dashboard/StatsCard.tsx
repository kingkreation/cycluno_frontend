import { typography } from "../../lib/typography";

interface StatsCardProps {
  count: number;
  label: string;
  icon?: "products" | "pending" | "bugs" | "cases";
}

export default function StatsCard({ count, label }: StatsCardProps) {
  return (
    <div className="flex flex-col gap-3 p-5 bg-white rounded-lg border border-[#E8E8E8] flex-1 min-w-[200px]">
      <div className="w-8 h-8 rounded-full bg-[#E8F1F2] flex items-center justify-center">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="8" cy="8" r="6" stroke="#105660" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-[#262626] text-xl sm:text-2xl font-bold">
          {count}
        </span>
        <span className={typography.small}>{label}</span>
      </div>
    </div>
  );
}
