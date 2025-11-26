import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { error } from "../lib/logger";
import { typography } from "../lib/typography";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F9F9] p-4">
      <div className="text-center max-w-md">
        <h1 className={`${typography.h1} text-4xl sm:text-5xl mb-3`}>404</h1>
        <p className={`${typography.subtitle} mb-6`}>Oops! Page not found</p>
        <a
          href="/"
          className="text-[#146C78] hover:text-[#105660] font-semibold underline hover:no-underline transition-colors"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
