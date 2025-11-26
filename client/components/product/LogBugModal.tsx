import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

interface LogBugModalProps {
  isOpen: boolean;
  onClose: () => void;
  testCase?: {
    id: string;
    scenario: string;
    feature: string;
  };
  isAIGenerated?: boolean;
  productId?: number;
}

type ModalState = "form" | "success";

interface FileData {
  file: File;
  name: string;
  size: string;
}

export default function LogBugModal({
  isOpen,
  onClose,
  testCase,
  isAIGenerated = true,
  productId,
}: LogBugModalProps) {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [modalState, setModalState] = useState<ModalState>("form");
  const [formData, setFormData] = useState({
    bugId: "",
    environment: "",
    description: "",
    severity: "",
    priority: "",
    steps: "",
    evidence: null as FileData | null,
    solution: "",
    tags: [] as string[],
    additionalComments: "",
  });
  const [tagInput, setTagInput] = useState("");
  const [loggedBugId, setLoggedBugId] = useState("");

  if (!isOpen) return null;

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      const validTypes = ["image/png", "image/jpeg", "video/mp4", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload PNG, JPG, MP4, or GIF files only");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      setFormData((prev) => ({
        ...prev,
        evidence: {
          file,
          name: file.name,
          size: `${sizeInMB}MB`,
        },
      }));
    }
  };

  const handleRemoveFile = () => {
    setFormData((prev) => ({
      ...prev,
      evidence: null,
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAddTag = (tag?: string) => {
    const tagToAdd = (tag || tagInput).trim();
    if (tagToAdd && !formData.tags.includes(tagToAdd)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagToAdd],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = () => {
    const bugId = `BUG-${String(Math.floor(Math.random() * 1000000)).padStart(6, "0")}`;
    const bugData = {
      ...formData,
      bugId: formData.bugId || bugId,
      createdAt: new Date().toISOString(),
      testCaseId: testCase?.id,
    };

    const existingBugs = JSON.parse(localStorage.getItem("bugs") || "[]");
    existingBugs.push(bugData);
    localStorage.setItem("bugs", JSON.stringify(existingBugs));

    console.log("Bug submitted:", bugData);
    setLoggedBugId(bugData.bugId);
    setModalState("success");
  };

  const canSubmit =
    formData.description && formData.severity && formData.priority;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-2 sm:p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col">
          {modalState === "form" ? (
            <>
              {/* Header */}
              <div className="px-4 sm:px-8 py-6 border-b border-[#D3D5D7] flex items-start justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#262626]">
                    Log a new Bug
                  </h2>
                  {isAIGenerated && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-[#E8F1F2] rounded-2xl">
                      <AIIcon />
                      <span className="text-sm font-medium text-[#0C4148]">
                        AI Generated
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="text-[#D3D5D7] hover:text-[#737373] transition"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 5L5 15M15 15L5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6">
                {/* Test Case Info */}
                {testCase && (
                  <div className="p-6 bg-[#146C78] rounded-xl text-white space-y-4">
                    <div className="space-y-2">
                      <div className="text-sm font-medium opacity-90">
                        Test Case Id
                      </div>
                      <div className="text-xl font-medium">{testCase.id}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium opacity-90">
                        Feature
                      </div>
                      <div className="text-xl font-medium">
                        {testCase.feature}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium opacity-90">
                        Test Scenario
                      </div>
                      <div className="text-xl font-medium">
                        {testCase.scenario}
                      </div>
                    </div>
                  </div>
                )}

                {/* Bug ID and Environment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-lg font-medium text-[#404040]">
                      Bug ID
                    </label>
                    <input
                      type="text"
                      name="bugId"
                      value={formData.bugId}
                      onChange={handleInputChange}
                      placeholder="Bug 204"
                      className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-[#F9F9F9] text-[#404040] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-lg font-medium text-[#404040]">
                      Environment <span className="text-[#EF4444]">*</span>
                    </label>
                    <select
                      name="environment"
                      value={formData.environment}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                    >
                      <option value="">Select Environment</option>
                      <option value="qa">QA Testing</option>
                      <option value="staging">Staging</option>
                      <option value="production">Production</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-lg font-medium text-[#404040]">
                    Description
                    <AIIcon small />
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Login button does not respond when valid credentials are entered. User remains on login screen without any error message or redirection to dashboard."
                    rows={3}
                    className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                  />
                </div>

                {/* Severity and Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-lg font-medium text-[#404040]">
                      Severity
                      <span className="text-[#EF4444]">*</span>
                      <AIIcon small />
                    </label>
                    <select
                      name="severity"
                      value={formData.severity}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                    >
                      <option value="">Select Severity</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-lg font-medium text-[#404040]">
                      Priority <span className="text-[#EF4444]">*</span>
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                    >
                      <option value="">Select Priority</option>
                      <option value="critical">Critical</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-lg font-medium text-[#404040]">
                    Steps
                    <AIIcon small />
                  </label>
                  <textarea
                    name="steps"
                    value={formData.steps}
                    onChange={handleInputChange}
                    placeholder="1. Navigate to login page&#10;2. Enter valid email&#10;3. Enter valid password&#10;4. Click Sign In button..."
                    rows={4}
                    className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                  />
                </div>

                {/* Evidence */}
                <div className="space-y-3">
                  <label className="block text-lg font-medium text-[#404040]">
                    Evidence <span className="text-[#EF4444]">*</span>
                  </label>
                  {formData.evidence ? (
                    <div className="p-4 bg-[#E8F1F2] border border-[#146C78] rounded-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                              stroke="#146C78"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M14 2v6h6"
                              stroke="#146C78"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-[#262626]">
                              {formData.evidence.name}
                            </p>
                            <p className="text-xs text-[#737373]">
                              {formData.evidence.size}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={handleRemoveFile}
                          className="text-[#EF4444] hover:text-[#DC2626] font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#737373] rounded-xl p-8 text-center bg-[#F9F9F9] cursor-pointer hover:border-[#146C78] hover:bg-[#E8F1F2] transition"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,.gif,.mp4"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center gap-3">
                        <svg
                          width="56"
                          height="56"
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M49.3101 29.6902V19.3231C49.3101 16.268 48.0965 13.3381 45.9362 11.1778C43.776 9.01757 40.8461 7.80396 37.791 7.80396H18.2085C15.1535 7.80396 12.2236 9.01757 10.0633 11.1778C7.90307 13.3381 6.68945 16.268 6.68945 19.3231V35.4498C6.68945 36.9625 6.9874 38.4604 7.56629 39.858C8.14518 41.2555 8.99367 42.5254 10.0633 43.595C12.2236 45.7553 15.1535 46.9689 18.2085 46.9689H32.6305"
                            stroke="#9EA0A1"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.28833 38.9056L13.6008 31.5333C14.4298 30.71 15.5178 30.1983 16.6807 30.085C17.8436 29.9716 19.01 30.2635 19.9824 30.9113C20.9548 31.5591 22.1211 31.851 23.284 31.7376C24.4469 31.6243 25.5349 31.1126 26.3639 30.2893L31.7318 24.9214C33.2742 23.3738 35.3164 22.4245 37.4938 22.2431C39.6712 22.0616 41.8423 22.6597 43.6196 23.9307L49.31 28.331M18.8074 23.1705C19.3096 23.1675 19.8063 23.0655 20.2692 22.8706C20.732 22.6756 21.1519 22.3913 21.5049 22.0341C21.8579 21.6768 22.137 21.2535 22.3264 20.7884C22.5158 20.3232 22.6117 19.8253 22.6087 19.3231C22.6057 18.8209 22.5038 18.3242 22.3088 17.8613C22.1138 17.3985 21.8296 16.9786 21.4723 16.6256C21.115 16.2726 20.6918 15.9935 20.2266 15.8041C19.7615 15.6147 19.2636 15.5188 18.7613 15.5218C17.7471 15.5279 16.7768 15.9367 16.0639 16.6582C15.351 17.3797 14.9539 18.3549 14.96 19.3692C14.9662 20.3835 15.3749 21.3538 16.0965 22.0666C16.818 22.7795 17.7931 23.1766 18.8074 23.1705Z"
                            stroke="#9EA0A1"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M43.4514 34.2979V45.8169"
                            stroke="#9EA0A1"
                            strokeWidth="2"
                            strokeMiterlimit="10"
                            strokeLinecap="round"
                          />
                          <path
                            d="M48.7343 39.1474L44.2026 34.6158C44.1042 34.5169 43.9871 34.4384 43.8583 34.3848C43.7294 34.3313 43.5912 34.3037 43.4516 34.3037C43.312 34.3037 43.1738 34.3313 43.0449 34.3848C42.9161 34.4384 42.799 34.5169 42.7006 34.6158L38.1689 39.1474"
                            stroke="#9EA0A1"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div className="text-sm text-[#A3A3A3] font-medium">
                          Click to upload screenshot or video
                          <br />
                          <span className="text-xs">
                            PNG, JPG, MP4, or GIF (max 10MB)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Possible Solution */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-lg font-medium text-[#404040]">
                    <AIIcon small />
                    Possible Solution
                  </label>
                  <div className="p-6 bg-[#EAF7F2] rounded-xl border border-[#105660]">
                    <p className="text-sm text-[#737373] font-medium leading-relaxed">
                      Based on the error pattern, this appears to be a
                      JavaScript event listener issue. The login button's
                      onClick handler may not be properly bound. Recommended
                      actions: 1. Check if login button event listener is
                      attached correctly 2. Verify API endpoint is reachable
                      (/api/auth/login) 3. Review browser console for JavaScript
                      errors 4. Test with different browsers to isolate
                      environment-specific issues
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-3">
                  <label className="block text-lg font-medium text-[#404040]">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center gap-2 px-3 py-2 bg-[#E8F1F2] rounded-lg text-sm font-medium text-[#404040]"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="text-[#404040] hover:text-[#737373] font-bold"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add tags (press Enter)"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKeyDown}
                      className="flex-1 px-3 py-2 border border-[#D3D5D7] rounded-lg text-sm text-[#404040] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddTag()}
                      className="px-4 py-2 bg-[#146C78] text-white rounded-lg text-sm font-medium hover:bg-[#0F4F58] transition"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Additional Comments */}
                <div className="space-y-3">
                  <label className="block text-lg font-medium text-[#404040]">
                    Additional Comments
                  </label>
                  <textarea
                    name="additionalComments"
                    value={formData.additionalComments}
                    onChange={handleInputChange}
                    placeholder="Add additional contexts or notes..."
                    rows={4}
                    className="w-full px-4 py-3 border border-[#D3D5D7] rounded-xl bg-white text-[#404040] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#146C78]"
                  />
                </div>

                {/* Timestamp */}
                <div className="flex items-center gap-2 text-sm text-[#737373]">
                  <svg
                    width="15"
                    height="17"
                    viewBox="0 0 15 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.19165 1.17163V4.00496M9.85832 1.17163V4.00496"
                      stroke="#737373"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.9832 2.83325H2.06657C1.28417 2.83325 0.649902 3.46752 0.649902 4.24992V14.1666C0.649902 14.949 1.28417 15.5833 2.06657 15.5833H11.9832C12.7656 15.5833 13.3999 14.949 13.3999 14.1666V4.24992C13.3999 3.46752 12.7656 2.83325 11.9832 2.83325Z"
                      stroke="#737373"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M0.649902 6.2334H13.3999M5.60824 10.9084H8.44157"
                      stroke="#737373"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Bug will be logged at: Nov 19, 2025 • 2:45 PM</span>
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 sm:px-8 py-4 border-t border-[#D3D5D7] flex flex-col-reverse sm:flex-row justify-end gap-3">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 border border-[#D3D5D7] rounded-lg bg-[#D3D5D7] text-[#404040] font-medium hover:bg-[#C1C3C5] transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#146C78] text-white font-medium hover:bg-[#0F4F58] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save to Bugbed
                </button>
              </div>
            </>
          ) : (
            /* Success State */
            <div className="flex flex-col items-center justify-center min-h-[500px] p-8 text-center space-y-8">
              <div className="space-y-4">
                <div className="flex justify-center mb-6">
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="31"
                      stroke="#27A979"
                      strokeWidth="2"
                    />
                    <path
                      d="M24 32L30 38L42 24"
                      stroke="#27A979"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#262626]">
                  Bug Successfully Logged!
                </h3>
                <p className="text-[#737373] text-base">
                  Your bug has been saved and assigned BUG ID:{" "}
                  <span className="font-semibold text-[#262626]">
                    {loggedBugId}
                  </span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm mx-auto">
                <button
                  onClick={() => {
                    onClose();
                    setModalState("form");
                    if (productId) {
                      navigate(`/products/${productId}`);
                    }
                  }}
                  className="flex-1 px-6 py-3 rounded-lg bg-[#F1F2F3] text-[#404040] font-medium hover:bg-[#E3E5E7] transition"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    setModalState("form");
                    navigate(`/bugbed/${loggedBugId}`);
                  }}
                  className="flex-1 px-6 py-3 rounded-lg bg-[#146C78] text-white font-medium hover:bg-[#0F4F58] transition"
                >
                  View Bug Details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function AIIcon({ small = false }) {
  if (small) {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 19 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.88506 7.23343L8.58647 4.78006C8.84931 3.86172 10.1508 3.86172 10.4136 4.78006L11.1143 7.23343C11.1586 7.38863 11.2418 7.52996 11.3559 7.6441C11.4701 7.75823 11.6114 7.8414 11.7666 7.88576L14.22 8.58639C15.1383 8.84922 15.1383 10.1507 14.22 10.4136L11.7666 11.1142C11.6114 11.1585 11.4701 11.2417 11.3559 11.3558C11.2418 11.47 11.1586 11.6113 11.1143 11.7665L10.4136 14.2199C10.1508 15.1382 8.84931 15.1382 8.58647 14.2199L7.88585 11.7665C7.84149 11.6113 7.75832 11.47 7.64418 11.3558C7.53005 11.2417 7.38871 11.1585 7.23352 11.1142L4.78014 10.4136C3.86181 10.1507 3.86181 8.84922 4.78014 8.58639L7.23352 7.88576C7.38871 7.8414 7.53005 7.75823 7.64418 7.6441C7.75832 7.52996 7.84149 7.38863 7.88585 7.23343"
          fill="#105660"
        />
      </svg>
    );
  }
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.88506 7.23343L8.58647 4.78006C8.84931 3.86172 10.1508 3.86172 10.4136 4.78006L11.1143 7.23343C11.1586 7.38863 11.2418 7.52996 11.3559 7.6441C11.4701 7.75823 11.6114 7.8414 11.7666 7.88576L14.22 8.58639C15.1383 8.84922 15.1383 10.1507 14.22 10.4136L11.7666 11.1142C11.6114 11.1585 11.4701 11.2417 11.3559 11.3558C11.2418 11.47 11.1586 11.6113 11.1143 11.7665L10.4136 14.2199C10.1508 15.1382 8.84931 15.1382 8.58647 14.2199L7.88585 11.7665C7.84149 11.6113 7.75832 11.47 7.64418 11.3558C7.53005 11.2417 7.38871 11.1585 7.23352 11.1142L4.78014 10.4136C3.86181 10.1507 3.86181 8.84922 4.78014 8.58639L7.23352 7.88576C7.38871 7.8414 7.53005 7.75823 7.64418 7.6441C7.75832 7.52996 7.84149 7.38863 7.88585 7.23343M14.3324 13.068C14.5612 12.4006 15.5231 12.3998 15.7511 13.068L15.7716 13.1369L16.006 14.0774L16.9465 14.3125C17.7065 14.5025 17.7065 15.5808 16.9465 15.7708L16.006 16.0059L15.7716 16.9464C15.5816 17.7056 14.5026 17.7056 14.3126 16.9464L14.0775 16.0059L13.137 15.7708C12.377 15.5808 12.377 14.5017 13.137 14.3125L14.0775 14.0774L14.3126 13.1369L14.3324 13.068ZM15.0417 14.8809C14.9962 14.942 14.942 14.9961 14.881 15.0416C14.942 15.0872 14.9962 15.1413 15.0417 15.2023C15.0873 15.1413 15.1414 15.0872 15.2024 15.0416C15.1414 14.9958 15.0872 14.9414 15.0417 14.8801M3.24906 1.98389C3.48498 1.29435 4.50385 1.31731 4.68831 2.05277L4.92264 2.99327L5.86314 3.22839C6.62314 3.41839 6.62314 4.49664 5.86314 4.68664L4.92264 4.92176L4.68831 5.86227C4.49831 6.62147 3.41927 6.62147 3.22927 5.86227L2.99414 4.92176L2.05364 4.68664C1.29364 4.49664 1.29364 3.4176 2.05364 3.22839L2.99414 2.99327L3.22927 2.05277L3.24906 1.98389ZM3.95839 3.7976C3.91277 3.85834 3.85865 3.9122 3.79768 3.95752C3.85876 4.00332 3.91289 4.05771 3.95839 4.11902C4.00389 4.05771 4.05802 4.00332 4.1191 3.95752C4.05808 3.91195 4.00395 3.85862 3.95839 3.7976Z"
        fill="#105660"
      />
    </svg>
  );
}
