import { useState, useRef, KeyboardEvent, ClipboardEvent } from "react";
import { log } from "../lib/logger";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "a*******@g*****.com";

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newCode = [...code];

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newCode[i] = pastedData[i];
    }

    setCode(newCode);
    const nextEmptyIndex = newCode.findIndex((val) => !val);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const verificationCode = code.join("");

    if (verificationCode.length !== 6) {
      setErrorMessage("Please enter all 6 digits");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: verificationCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Invalid verification code. Please try again.");
        log("Verification error:", data.error);
        return;
      }

      setSuccessMessage("Email verified successfully! Redirecting to login...");
      log("Email verified, redirecting to login");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error: any) {
      setErrorMessage(error.message || "An error occurred. Please try again.");
      log("Verification error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Failed to resend code. Please try again.");
        log("Resend error:", data.error);
        return;
      }

      setSuccessMessage("Code resent! Check your email.");
      setCode(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      log("Code resent to:", email);
    } catch (error: any) {
      setErrorMessage(error.message || "An error occurred. Please try again.");
      log("Resend error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const rightPanelContent = (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-white font-semibold text-3xl leading-tight">
        Verify Your Email
      </h2>
      <p className="text-white font-light text-lg leading-relaxed max-w-xs">
        Check your inbox for the verification code
      </p>
    </div>
  );

  return (
    <AuthLayout rightPanelContent={rightPanelContent}>
      <div className="w-full flex flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 w-full">
          <h1 className="text-[#262626] font-bold text-2xl sm:text-3xl leading-tight">
            Check your email
          </h1>
          <p className="text-[#737373] font-medium text-sm sm:text-base leading-normal text-center">
            We sent you a verification code
            <br />
            to {email}
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="w-full px-4 py-3 bg-[#EAF7F2] border border-[#27A979] rounded-lg">
            <p className="text-sm font-medium text-[#176549]">{successMessage}</p>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="w-full px-4 py-3 bg-[#FEE2E2] border border-[#EF4444] rounded-lg">
            <p className="text-sm font-medium text-[#991B1B]">{errorMessage}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleVerify} className="w-full flex flex-col gap-6">
          {/* OTP Input Fields */}
          <div className="flex justify-center gap-3 w-full">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                disabled={isLoading}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 border-[#D5D7D9] text-center text-lg sm:text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-[#146C78] focus:border-transparent transition-all text-[#262626] disabled:bg-[#F5F5F5] disabled:cursor-not-allowed"
              />
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-3 bg-[#146C78] hover:bg-[#105660] disabled:bg-[#A8ABAF] text-white font-semibold text-base sm:text-lg rounded-lg transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
          >
            {isLoading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        {/* Resend Code Link */}
        <div className="text-center">
          <p className="text-[#737373] text-sm sm:text-base">
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={isLoading}
              className="text-[#146C78] font-semibold hover:underline disabled:text-[#A8ABAF] disabled:cursor-not-allowed"
            >
              Resend Code
            </button>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
