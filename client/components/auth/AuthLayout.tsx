import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
  rightPanelContent?: React.ReactNode;
}

export default function AuthLayout({
  children,
  rightPanelContent,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f5f5] to-[#e8e8e8] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[1000px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Panel - Form */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 md:p-10">
            {children}
          </div>

          {/* Right Panel - Branding (Hidden on Mobile) */}
          <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#146C78] to-[#0f5258] relative overflow-hidden items-center justify-center p-8">
            {/* Background Pattern */}
            <svg
              className="absolute -right-20 top-0 opacity-10"
              width="872"
              height="921"
              viewBox="0 0 872 921"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0)">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M422.314 896.784C456.087 930.747 517.725 920.88 559.371 913.155C659.001 894.678 715.685 748.846 717.573 594.191C792.821 482.437 834.496 344.301 814.88 200.85C789.43 268.676 747.686 347.115 696.034 422.994C673.732 343.909 633.727 275.448 574.087 236.976C549.172 220.905 483.654 221.909 449.707 221.909C528.699 292.125 591.021 411.892 614.262 530.514C481.959 686.005 316.347 797.556 186.625 722.448C-124.992 542.016 183.597 87.6731 393.755 7.87752C6.41238 -83.62 -235.724 672.811 125.64 838.949C276.379 908.251 470.556 846.304 615.207 713.193C593.962 804.917 535.668 880.57 422.312 896.784H422.314Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="0.288"
                  strokeMiterlimit="2.61313"
                />
              </g>
              <defs>
                <clipPath id="clip0">
                  <rect
                    width="872"
                    height="921"
                    fill="white"
                    transform="translate(-52)"
                  />
                </clipPath>
              </defs>
            </svg>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              {rightPanelContent}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
