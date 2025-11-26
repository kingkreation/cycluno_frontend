/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Test case type used throughout the application
 */
export type TestCase = {
  id: string;
  scenario: string;
  priority: "High" | "Medium" | "Low";
  loggedBy: string;
  created: string;
  feature: string;
  description: string;
  testSteps: string[];
  testData: Record<string, string | number>;
  expectedResult: string;
};
