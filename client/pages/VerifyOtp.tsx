import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import OtpInput from "../components/OtpInput";

export default function VerifyOtp() {
  const location = useLocation();
  const email = location.state?.email || "a*******@g*****.com";
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleVerify = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Verify failed");
      navigate("/dashboard");
    } catch (err: any) {
      setMessage(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/resend", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Resend failed");
      setMessage("Code resent — check your inbox");
    } catch (err: any) {
      setMessage(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  const rightPanelContent = (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-white font-semibold text-3xl leading-tight">
        Verify Your OTP
      </h2>
      <p className="text-white font-light text-lg leading-relaxed max-w-xs">
        Enter the one-time password sent to your email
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
            We sent you a one-time password
            <br />
            to {email}
          </p>
        </div>

        {/* OTP Input */}
        <div className="w-full flex flex-col gap-6">
          <OtpInput value={code} onChange={setCode} />

          {/* Submit Button */}
          <button
            onClick={handleVerify}
            disabled={loading}
            className="w-full px-4 py-3 bg-[#146C78] hover:bg-[#105660] disabled:bg-[#A8ABAF] text-white font-semibold text-base sm:text-lg rounded-lg transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>

        {/* Resend Code Link */}
        <div className="text-center">
          <p className="text-[#737373] text-sm sm:text-base">
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={loading}
              className="text-[#146C78] font-semibold hover:underline disabled:text-[#A8ABAF] disabled:cursor-not-allowed"
            >
              Resend Code
            </button>
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`text-center text-sm sm:text-base font-medium ${
              message.includes("resent") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
