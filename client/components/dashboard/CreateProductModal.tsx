import { useState, useRef, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { log } from "../../lib/logger";
import { typography } from "../../lib/typography";

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductCreated?: (product: any) => void;
}

type FeatureMethod = "select" | "prd" | "manual" | null;

export default function CreateProductModal({
  isOpen,
  onClose,
  onProductCreated,
}: CreateProductModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [featureMethod, setFeatureMethod] = useState<FeatureMethod>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    industry: "",
    platform: "",
    features: "",
    prdFile: null as File | null,
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      // Handle product creation
      log("Creating product:", formData);
      const newProduct = {
        id: 1,
        name: formData.productName,
        description: formData.description,
        industry: formData.industry,
        platform: formData.platform,
        createdDate: new Date().toLocaleDateString(),
      };
      if (onProductCreated) {
        onProductCreated(newProduct);
      }
      handleClose();
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
      setFeatureMethod(null);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFeatureMethod(null);
    setFormData({
      productName: "",
      description: "",
      industry: "",
      platform: "",
      features: "",
      prdFile: null,
    });
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedExt = [".pdf", ".doc", ".docx"];
    const name = file.name || "";
    const ext = name.slice(name.lastIndexOf(".")).toLowerCase();

    if (!allowedExt.includes(ext)) {
      log("Invalid file type selected:", name);
      alert("Please select a .pdf, .doc, or .docx file");
      e.currentTarget.value = "";
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      log("File too large:", name, file.size);
      alert("File is too large. Maximum allowed size is 10MB.");
      e.currentTarget.value = "";
      return;
    }

    setFormData((prev) => ({ ...prev, prdFile: file }));
  };

  const handleRemoveFile = () => {
    setFormData((prev) => ({ ...prev, prdFile: null }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const canProceedStep1 =
    formData.productName &&
    formData.description &&
    formData.industry &&
    formData.platform;

  // require file if PRD upload selected, otherwise require features text
  const canProceedStep2 =
    featureMethod === "prd" ? !!formData.prdFile : !!formData.features.trim();

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-[496px] max-h-[90vh] overflow-y-auto">
          <div className="p-7 sm:p-8">
            {/* Header */}
            <div className="flex flex-col gap-3 mb-4">
              <div className="flex justify-between items-start px-0.5">
                <h2 className={`${typography.h2} text-2xl sm:text-2xl`}>
                  Create New Product
                </h2>
                <button
                  onClick={handleClose}
                  className="text-[#A3A3A3] hover:text-[#262626] transition-colors"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.758 17.243L12.001 12L17.244 17.243M17.244 6.75696L12 12L6.758 6.75696"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <p className={`${typography.subtitle} px-0.5`}>
                Set up your product and let AI generate comprehensive test cases
              </p>
            </div>

            {/* Form */}
            {step === 1 ? (
              <div className="flex flex-col gap-8 mt-4">
                <div className="flex flex-col gap-6">
                  {/* Product Name */}
                  <div className="flex flex-col gap-2">
                    <div className="px-0.5 py-0.5">
                      <label className={typography.label}>Product Name</label>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g., Moniepoint Mobile App"
                      value={formData.productName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          productName: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-3 border-[0.7px] border-[#BEC0C2] rounded-lg ${typography.body} placeholder:text-[#A8ABAF] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]`}
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-2">
                    <div className="px-0.5 py-0.5">
                      <label className={typography.label}>Description</label>
                    </div>
                    <input
                      type="text"
                      placeholder="Briefly describe what this product does"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-3 border-[0.7px] border-[#BEC0C2] rounded-xl ${typography.body} placeholder:text-[#A8ABAF] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]`}
                    />
                  </div>

                  {/* Industry */}
                  <div className="flex flex-col gap-2">
                    <div className="px-0.5 py-0.5">
                      <label className={typography.label}>Industry</label>
                    </div>
                    <div className="relative">
                      <select
                        value={formData.industry}
                        onChange={(e) =>
                          setFormData({ ...formData, industry: e.target.value })
                        }
                        className={`w-full px-4 py-3 border-[0.7px] border-[#BEC0C2] rounded-xl ${typography.body} text-[#BEC0C2] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78] appearance-none bg-white cursor-pointer`}
                      >
                        <option value="">Fintech</option>
                        <option value="fintech">Fintech</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="ecommerce">E-commerce</option>
                        <option value="education">Education</option>
                        <option value="other">Other</option>
                      </select>
                      <svg
                        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.5 6.75L9 11.25L4.5 6.75"
                          stroke="#737373"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Platform */}
                  <div className="flex flex-col gap-2">
                    <div className="px-0.5 py-0.5">
                      <label className={typography.label}>Platform</label>
                    </div>
                    <div className="relative">
                      <select
                        value={formData.platform}
                        onChange={(e) =>
                          setFormData({ ...formData, platform: e.target.value })
                        }
                        className={`w-full px-4 py-3 border-[0.7px] border-[#BEC0C2] rounded-xl ${typography.body} text-[#BEC0C2] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78] appearance-none bg-white cursor-pointer`}
                      >
                        <option value="">QA Tester</option>
                        <option value="web">Web</option>
                        <option value="mobile">Mobile</option>
                        <option value="desktop">Desktop</option>
                        <option value="api">API</option>
                      </select>
                      <svg
                        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.5 6.75L9 11.25L4.5 6.75"
                          stroke="#737373"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    disabled={!canProceedStep1}
                    className={`px-6 py-3 rounded-xl ${typography.button} transition-colors border-[0.8px] border-white ${
                      canProceedStep1
                        ? "bg-[#146C78] text-white hover:bg-[#105660]"
                        : "bg-[#A8ABAF] text-white cursor-not-allowed"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-8 mt-5">
                <div className="flex flex-col gap-5">
                  {/* Add Features Using */}
                  <div className="flex flex-col gap-2 relative">
                    <div className="px-0.5 py-0.5">
                      <label className={typography.label}>
                        Add Features Using
                      </label>
                    </div>
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="w-full px-4 py-3 border-[0.7px] border-[#BEC0C2] rounded-xl text-base font-medium text-[#A3A3A3] outline-none hover:border-[#146C78] flex items-center justify-between bg-white"
                    >
                      <span>
                        {featureMethod === "prd"
                          ? "Upload PRD (AI Recommended)"
                          : featureMethod === "manual"
                            ? "Enter Features Manually"
                            : "Select an option"}
                      </span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.5 6.75L9 11.25L4.5 6.75"
                          stroke="#737373"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {/* Dropdown */}
                    {showDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-0 bg-white rounded-b-xl shadow-[0_2px_1px_0_rgba(0,0,0,0.05)] border-0 z-10 py-5 px-3">
                        <button
                          onClick={() => {
                            setFeatureMethod("prd");
                            setShowDropdown(false);
                          }}
                          className="w-full px-0 py-0 pb-5 text-left text-[#A3A3A3] text-base font-medium hover:opacity-70 transition-opacity"
                        >
                          Upload PRD (AI Recommended)
                        </button>
                        <button
                          onClick={() => {
                            setFeatureMethod("manual");
                            setShowDropdown(false);
                          }}
                          className="w-full px-0 py-0 text-left text-[#A3A3A3] text-base font-medium hover:opacity-70 transition-opacity"
                        >
                          Enter Features Manually
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Upload PRD */}
                  {featureMethod === "prd" && (
                    <div className="flex flex-col gap-3">
                      <div className="px-0.5 py-0.5">
                        <label className={typography.label}>
                          Upload your PRD
                        </label>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          handleFileChange(e as any)
                        }
                      />

                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-[0.6px] border-dashed border-[#737373] rounded-xl bg-[#F9F9F9] py-8 px-11 flex flex-col items-center gap-3 cursor-pointer hover:bg-[#F5F5F5] transition-colors"
                      >
                        {formData.prdFile ? (
                          <div className="flex items-center gap-3">
                            <div className="flex flex-col text-left">
                              <span className="text-sm font-medium text-[#262626]">
                                {formData.prdFile.name}
                              </span>
                              <span className="text-xs text-[#737373]">
                                {(formData.prdFile.size / 1024 / 1024).toFixed(
                                  2,
                                )}{" "}
                                MB
                              </span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveFile();
                              }}
                              className="ml-4 text-[#A3A3A3] hover:text-[#262626]"
                              aria-label="Remove file"
                            >
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M6 6L14 14M14 6L6 14"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>
                        ) : (
                          <>
                            <svg
                              width="35"
                              height="43"
                              viewBox="0 0 35 43"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M20.1625 2.82507V10.8376C20.1625 12.2201 21.28 13.2826 22.6625 13.3226C26.1325 13.4226 31.24 14.3601 31.24 20.5976"
                                stroke="#9EA0A1"
                                strokeWidth="1.71429"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M31.2275 22.9078C31.4964 18.605 31.3015 19.1955 31.2275 14.885C31.2122 12.9348 30.5638 11.0424 29.38 9.49251C27.57 7.16251 25.925 5.51751 23.4425 3.60001C22.6467 2.99069 21.677 2.65169 20.675 2.63251C19.6168 2.61009 18.5584 2.59926 17.5 2.60001C14.1075 2.60001 11.37 2.70001 8.53999 2.89751C7.37542 2.9743 6.27871 3.47276 5.45506 4.29963C4.6314 5.12651 4.13723 6.22515 4.06499 7.39001C3.85302 10.7892 3.74797 14.1942 3.74999 17.6C3.74999 21.1 3.54248 28.89 3.74998 32.185C3.89998 34.595 5.81498 36.5125 8.22498 36.6775C11.2071 36.8838 18.441 36.6855 21.4303 36.6775M28.6349 27.81V32.185M28.6349 32.185V36.56M28.6349 32.185H33.0099M28.6349 32.185H24.2599"
                                stroke="#9EA0A1"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M22.4941 20.5976C17.2561 20.5976 14.0858 20.5977 9.3441 20.5977"
                                stroke="#9EA0A1"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                              <path
                                d="M22.4941 25.5977C17.2561 25.5977 14.0857 25.5978 9.34406 25.5978"
                                stroke="#9EA0A1"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                            <p className="text-sm leading-[160%] px-0.5">
                              <span className="text-[#A3A3A3] font-light">
                                Click or drag to upload your PRD
                              </span>{" "}
                              <span className="text-[#105660] font-medium">
                                (.pdf or .docx)
                              </span>
                            </p>
                          </>
                        )}
                      </div>
                      <p className="text-[#A3A3A3] text-sm font-light leading-[160%]">
                        AI will scan your document and automatically extract all
                        features
                      </p>
                    </div>
                  )}

                  {/* Manual Features */}
                  {featureMethod === "manual" && (
                    <div className="flex flex-col gap-2">
                      <label className={typography.label}>
                        Add your features
                      </label>
                      <textarea
                        placeholder="List your product features here."
                        value={formData.features}
                        onChange={(e) =>
                          setFormData({ ...formData, features: e.target.value })
                        }
                        rows={8}
                        className="w-full px-5 py-4 border border-[#D3D5D7] rounded-2xl text-base font-light placeholder:text-[#A3A3A3] placeholder:font-light outline-none focus:border-[#146C78] resize-none text-[#262626]"
                      />
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-5 px-0.5">
                  <button
                    onClick={handleBack}
                    className="px-5 py-3 rounded-xl bg-[#F8F9F9] text-[#737373] font-medium text-base leading-[150%] hover:bg-[#E8E8E8] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceedStep2}
                    className={`px-5 py-3 rounded-xl font-medium text-base leading-[150%] transition-colors border-[0.8px] border-white ${
                      canProceedStep2
                        ? "bg-[#146C78] text-white hover:bg-[#105660]"
                        : "bg-[#9EA0A1] text-white cursor-not-allowed"
                    }`}
                  >
                    Create product
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
