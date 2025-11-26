import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import { log } from "../lib/logger";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = () => {
    if (!email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!validateEmail()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to send reset code. Please try again.");
        log("Password reset error:", data.error);
        return;
      }

      setSuccessMessage("Check your email for the password reset code!");
      log("Password reset email sent to", email);

      setTimeout(() => {
        navigate("/verify-otp", { state: { email } });
      }, 1500);
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
      log("Password reset error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const rightPanelContent = (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-white font-semibold text-3xl leading-tight">
        Reset Your Password
      </h2>
      <p className="text-white font-light text-lg leading-relaxed max-w-xs">
        We'll help you regain access to your account securely
      </p>
    </div>
  );

  return (
    <AuthLayout rightPanelContent={rightPanelContent}>
      <div className="w-full flex flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col items-center gap-1 w-full">
          <h1 className="text-[#262626] font-bold text-2xl sm:text-3xl leading-tight">
            Forgot Password?
          </h1>
          <p className="text-[#737373] font-medium text-sm sm:text-base leading-normal text-center">
            Enter the email associated with your account and we'll send you a
            verification code.
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="w-full px-4 py-3 bg-[#EAF7F2] border border-[#27A979] rounded-lg">
            <p className="text-sm font-medium text-[#176549]">{successMessage}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="w-full px-4 py-3 bg-[#FEE2E2] border border-[#EF4444] rounded-lg">
            <p className="text-sm font-medium text-[#991B1B]">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-2 w-full">
            <label className="text-[#262626] font-medium text-sm sm:text-base">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className={`w-full px-4 py-3 rounded-lg border text-sm sm:text-base font-medium placeholder:text-[#A8ABAF] focus:outline-none focus:ring-2 focus:border-transparent transition-all text-[#262626] ${
                error
                  ? "border-[#EF4444] focus:ring-[#EF4444]"
                  : "border-[#D5D7D9] focus:ring-[#146C78]"
              }`}
            />
            {error && (
              <p className="text-sm text-[#EF4444]">{error}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 px-4 py-3 bg-[#146C78] hover:bg-[#105660] disabled:bg-[#A8ABAF] text-white font-semibold text-base sm:text-lg rounded-lg transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
          >
            {isLoading ? "Sending Code..." : "Send Verification Code"}
          </button>
        </form>

        {/* Back to Sign In Link */}
        <div className="flex justify-center">
          <Link
            to="/login"
            className="text-[#146C78] font-medium text-sm sm:text-base hover:underline"
          >
            ← Back to sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
