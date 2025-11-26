import { useState, useEffect } from "react";
import type { TestCase } from "@shared/api";

interface CreateTestCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTestCase: (testCase: TestCase) => void;
  onUpdateTestCase?: (testCase: TestCase) => void;
  existingTestCases: TestCase[];
  editingTestCase?: TestCase | null;
}

export default function CreateTestCaseModal({
  isOpen,
  onClose,
  onCreateTestCase,
  onUpdateTestCase,
  existingTestCases,
  editingTestCase,
}: CreateTestCaseModalProps) {
  const [formData, setFormData] = useState({
    scenario: "",
    feature: "",
    priority: "Medium" as "High" | "Medium" | "Low",
    description: "",
    expectedResult: "",
  });

  const [testSteps, setTestSteps] = useState<string[]>(["", "", ""]);
  const [testDataKeys, setTestDataKeys] = useState<string[]>(["", ""]);
  const [testDataValues, setTestDataValues] = useState<string[]>(["", ""]);

  const isEditMode = !!editingTestCase;

  useEffect(() => {
    if (isOpen && isEditMode && editingTestCase) {
      setFormData({
        scenario: editingTestCase.scenario,
        feature: editingTestCase.feature,
        priority: editingTestCase.priority,
        description: editingTestCase.description,
        expectedResult: editingTestCase.expectedResult,
      });
      setTestSteps(
        editingTestCase.testSteps.length > 0
          ? editingTestCase.testSteps
          : ["", "", ""],
      );
      const keys = Object.keys(editingTestCase.testData);
      const values = Object.values(editingTestCase.testData).map(String);
      setTestDataKeys(keys.length > 0 ? keys : ["", ""]);
      setTestDataValues(values.length > 0 ? values : ["", ""]);
    }
  }, [isOpen, isEditMode, editingTestCase]);

  useEffect(() => {
    if (!isOpen && !isEditMode) {
      setFormData({
        scenario: "",
        feature: "",
        priority: "Medium",
        description: "",
        expectedResult: "",
      });
      setTestSteps(["", "", ""]);
      setTestDataKeys(["", ""]);
      setTestDataValues(["", ""]);
    }
  }, [isOpen, isEditMode]);

  if (!isOpen) return null;

  const generateTestCaseId = () => {
    const highestId = existingTestCases.reduce((max, tc) => {
      const num = parseInt(tc.id.replace("TC-", ""));
      return num > max ? num : max;
    }, 0);
    return `TC-${String(highestId + 1).padStart(3, "0")}`;
  };

  const getCurrentDate = () => {
    const today = new Date();
    return `${String(today.getDate()).padStart(2, "0")}/${String(today.getMonth() + 1).padStart(2, "0")}/${today.getFullYear()}`;
  };

  const handleCreateTestCase = () => {
    if (!formData.scenario.trim() || !formData.feature.trim()) {
      alert("Please fill in Scenario and Feature fields");
      return;
    }

    const testData: Record<string, string> = {};
    testDataKeys.forEach((key, index) => {
      if (key.trim()) {
        testData[key] = testDataValues[index] || "";
      }
    });

    const filteredTestSteps = testSteps.filter((step) => step.trim());

    if (isEditMode && editingTestCase && onUpdateTestCase) {
      const updatedTestCase: TestCase = {
        ...editingTestCase,
        scenario: formData.scenario,
        feature: formData.feature,
        priority: formData.priority,
        description: formData.description,
        expectedResult: formData.expectedResult,
        testSteps: filteredTestSteps,
        testData,
      };
      onUpdateTestCase(updatedTestCase);
    } else {
      const newTestCase: TestCase = {
        id: generateTestCaseId(),
        scenario: formData.scenario,
        feature: formData.feature,
        priority: formData.priority,
        description: formData.description,
        expectedResult: formData.expectedResult,
        loggedBy: "Manual",
        created: getCurrentDate(),
        testSteps: filteredTestSteps,
        testData,
      };
      onCreateTestCase(newTestCase);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      scenario: "",
      feature: "",
      priority: "Medium",
      description: "",
      expectedResult: "",
    });
    setTestSteps(["", "", ""]);
    setTestDataKeys(["", ""]);
    setTestDataValues(["", ""]);
    onClose();
  };

  const handleAddTestStep = () => {
    setTestSteps([...testSteps, ""]);
  };

  const handleRemoveTestStep = (index: number) => {
    setTestSteps(testSteps.filter((_, i) => i !== index));
  };

  const handleAddTestData = () => {
    setTestDataKeys([...testDataKeys, ""]);
    setTestDataValues([...testDataValues, ""]);
  };

  const handleRemoveTestData = (index: number) => {
    setTestDataKeys(testDataKeys.filter((_, i) => i !== index));
    setTestDataValues(testDataValues.filter((_, i) => i !== index));
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-5 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[601px] max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-7 py-8 border-b border-[#F1F2F3]">
            <div className="flex items-center justify-between">
              <h2 className="text-[32px] font-semibold text-[#262626] leading-[125%]">
                {isEditMode ? "Edit Test Case" : "Add Test Case"}
              </h2>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-10 h-10 text-[#737373] hover:text-[#262626] transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 5L5 15M5 5L15 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-7 py-7">
            <div className="flex flex-col gap-5">
              {/* Test Scenario */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Test Scenario <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="eg, Verify successful login with valid credentials"
                  value={formData.scenario}
                  onChange={(e) =>
                    setFormData({ ...formData, scenario: e.target.value })
                  }
                  className="w-full px-4 py-5 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20"
                />
              </div>

              {/* Feature */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Feature <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="eg, User Authentication"
                  value={formData.feature}
                  onChange={(e) =>
                    setFormData({ ...formData, feature: e.target.value })
                  }
                  className="w-full px-4 py-5 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20"
                />
              </div>

              {/* Priority */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Priority
                </label>
                <div className="relative">
                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        priority: e.target.value as "High" | "Medium" | "Low",
                      })
                    }
                    className="w-full px-4 py-5 border border-[#D3D5D7] rounded-xl text-base font-medium text-[#404040] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20 appearance-none bg-white cursor-pointer"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    width="16"
                    height="11"
                    viewBox="0 0 16 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13 2.94641L8 8.05355L3 2.94641"
                      stroke="#737373"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Description
                </label>
                <textarea
                  placeholder="Describe what this test case validates"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20 resize-none"
                />
              </div>

              {/* Test Steps */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Test Steps
                </label>
                <div className="flex flex-col gap-2">
                  {testSteps.map((step, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#737373] min-w-[24px]">
                        {index + 1}.
                      </span>
                      <input
                        type="text"
                        placeholder={`Step ${index + 1}`}
                        value={step}
                        onChange={(e) => {
                          const newSteps = [...testSteps];
                          newSteps[index] = e.target.value;
                          setTestSteps(newSteps);
                        }}
                        className="flex-1 px-3 py-2 border-[0.7px] border-[#D3D5D7] rounded-lg text-sm font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-1 focus:ring-[#146C78]/20"
                      />
                      {testSteps.length > 1 && (
                        <button
                          onClick={() => handleRemoveTestStep(index)}
                          className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={handleAddTestStep}
                    className="text-sm font-medium text-[#146C78] hover:text-[#105660] transition-colors py-2 flex items-center gap-1"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 1V13M1 7H13"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Add Step
                  </button>
                </div>
              </div>

              {/* Test Data */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Test Data
                </label>
                <div className="flex flex-col gap-2">
                  {testDataKeys.map((key, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Key"
                        value={key}
                        onChange={(e) => {
                          const newKeys = [...testDataKeys];
                          newKeys[index] = e.target.value;
                          setTestDataKeys(newKeys);
                        }}
                        className="flex-1 px-3 py-2 border-[0.7px] border-[#D3D5D7] rounded-lg text-sm font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-1 focus:ring-[#146C78]/20"
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={testDataValues[index]}
                        onChange={(e) => {
                          const newValues = [...testDataValues];
                          newValues[index] = e.target.value;
                          setTestDataValues(newValues);
                        }}
                        className="flex-1 px-3 py-2 border-[0.7px] border-[#D3D5D7] rounded-lg text-sm font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-1 focus:ring-[#146C78]/20"
                      />
                      {testDataKeys.length > 1 && (
                        <button
                          onClick={() => handleRemoveTestData(index)}
                          className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={handleAddTestData}
                    className="text-sm font-medium text-[#146C78] hover:text-[#105660] transition-colors py-2 flex items-center gap-1"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 1V13M1 7H13"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Add Data
                  </button>
                </div>
              </div>

              {/* Expected Result */}
              <div className="flex flex-col gap-3">
                <label className="text-xl font-medium text-[#404040] leading-[140%]">
                  Expected Result
                </label>
                <textarea
                  placeholder="Describe the expected outcome of this test"
                  value={formData.expectedResult}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      expectedResult: e.target.value,
                    })
                  }
                  rows={2}
                  className="w-full px-4 py-3 border-[0.7px] border-[#737373] rounded-xl text-base font-light text-[#262626] placeholder:text-[#A3A3A3] outline-none focus:border-[#146C78] focus:ring-2 focus:ring-[#146C78]/20 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-7 py-5 border-t border-[#F1F2F3] flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-3 text-[#146C78] font-medium rounded-lg border border-[#D3D5D7] hover:bg-[#F9F9F9] transition-colors"
            >
              {isEditMode ? "Discard" : "Cancel"}
            </button>
            <button
              onClick={handleCreateTestCase}
              className="px-5 py-3 bg-[#146C78] text-white font-medium rounded-lg hover:bg-[#105660] transition-colors"
            >
              {isEditMode ? "Save" : "Create Test Case"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
