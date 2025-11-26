import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import { log } from "../lib/logger";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.error || "Invalid email or password. Please try again.",
        );
        log("Login error:", data.error);
        return;
      }

      if (data.token) {
        localStorage.setItem("auth_token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      log("Login success, redirecting to dashboard");
      navigate("/dashboard");
    } catch (error: any) {
      setErrorMessage(error.message || "An error occurred. Please try again.");
      log("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const rightPanelContent = (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-white font-semibold text-3xl leading-tight">
        AI turns your PRD into structured, actionable test cases.
      </h2>
      <p className="text-white font-light text-lg leading-relaxed max-w-xs">
        Welcome back to your testing hub
      </p>
    </div>
  );

  return (
    <AuthLayout rightPanelContent={rightPanelContent}>
      <div className="w-full flex flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col items-center gap-1 w-full">
          <h1 className="text-[#262626] font-bold text-2xl sm:text-3xl leading-tight">
            Welcome Back
          </h1>
          <p className="text-[#737373] font-medium text-sm sm:text-base leading-normal text-center">
            Enter your details to access your account
          </p>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="w-full px-4 py-3 bg-[#FEE2E2] border border-[#EF4444] rounded-lg">
            <p className="text-sm font-medium text-[#991B1B]">{errorMessage}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-2 w-full">
            <label className="text-[#262626] font-medium text-sm sm:text-base">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`w-full px-4 py-3 rounded-lg border text-sm sm:text-base font-medium placeholder:text-[#A8ABAF] focus:outline-none focus:ring-2 focus:border-transparent transition-all text-[#262626] ${
                errors.email
                  ? "border-[#EF4444] focus:ring-[#EF4444]"
                  : "border-[#D5D7D9] focus:ring-[#146C78]"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-[#EF4444]">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2 w-full">
            <div className="flex items-center justify-between">
              <label className="text-[#262626] font-medium text-sm sm:text-base">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[#146C78] font-medium text-xs sm:text-sm hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className={`w-full px-4 py-3 rounded-lg border text-sm sm:text-base font-medium placeholder:text-[#A8ABAF] focus:outline-none focus:ring-2 focus:border-transparent transition-all text-[#262626] ${
                errors.password
                  ? "border-[#EF4444] focus:ring-[#EF4444]"
                  : "border-[#D5D7D9] focus:ring-[#146C78]"
              }`}
            />
            {errors.password && (
              <p className="text-sm text-[#EF4444]">{errors.password}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="rememberMe"
              checked={formData.rememberMe}
              onChange={(e) =>
                setFormData({ ...formData, rememberMe: e.target.checked })
              }
              className="w-4 h-4 rounded border border-[#D5D7D9] accent-[#146C78] cursor-pointer"
            />
            <label
              htmlFor="rememberMe"
              className="text-[#737373] font-medium text-xs sm:text-base cursor-pointer"
            >
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 px-4 py-3 bg-[#146C78] hover:bg-[#105660] disabled:bg-[#A8ABAF] text-white font-semibold text-base sm:text-lg rounded-lg transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-px bg-[#D5D7D9]"></div>
          <span className="text-[#737373] font-medium text-xs sm:text-sm">
            or continue with
          </span>
          <div className="flex-1 h-px bg-[#D5D7D9]"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            type="button"
            className="flex items-center justify-center gap-2 px-4 py-3 border border-[#D5D7D9] rounded-lg hover:bg-[#F5F5F5] transition-all text-[#262626] font-medium text-sm sm:text-base"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>Google</span>
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 px-4 py-3 border border-[#D5D7D9] rounded-lg hover:bg-[#F5F5F5] transition-all text-[#262626] font-medium text-sm sm:text-base"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M14.2 6.6C14.15 6.63 12.8 7.45 12.82 9.05C12.84 10.85 14.55 11.5 14.57 11.51C14.55 11.55 14.35 12.35 13.8 13.25C13.3 14 12.75 14.75 11.9 14.75C11.1 14.75 10.8 14.25 9.9 14.25C8.95 14.25 8.65 14.75 7.9 14.75C7.1 14.75 6.5 14.05 5.95 13.25C4.9 11.7 4.1 9.2 5.2 7.55C5.7 6.75 6.7 6.15 7.75 6.15C8.55 6.15 9.25 6.6 9.75 6.6C10.2 6.6 11 6.1 11.9 6.1C12.65 6.1 13.8 6.35 14.45 7.35V6.6H14.2Z"
                fill="#1D1D1F"
              />
              <path
                d="M11.2 4.05C11.55 3.6 11.8 3 11.72 2.4C11.15 2.42 10.4 2.8 10.05 3.25C9.7 3.65 9.35 4.35 9.45 5.05C10.1 5.1 10.85 4.5 11.2 4.05Z"
                fill="#1D1D1F"
              />
            </svg>
            <span>Apple</span>
          </button>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-[#737373] text-sm sm:text-base">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-[#146C78] font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
