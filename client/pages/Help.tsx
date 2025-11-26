import AppLayout from "../components/AppLayout";
import { typography } from "../lib/typography";

export default function Help() {
  return (
    <AppLayout>
      <div className="p-7 bg-white min-h-full flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className={typography.h1}>Help & Support</h1>
          <p className={`mt-3 ${typography.bodySecondary}`}>
            This is the Help & Support page (placeholder).
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
