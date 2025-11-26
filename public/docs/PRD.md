# Product Requirements Document (PRD) – Cycluno

**Product Name:** Cycluno  
**Tagline:** Design, Execute, and Report  
**Prepared by:** Grace Odah (Team VictoryStack)  
**Date:** November 2025

## 1. Product Overview

Cycluno is an AI-powered testing platform that helps teams design, execute, and report test cases seamlessly.

It enables users to:

- Automatically design test cases from uploaded PRDs or manually entered features
- Execute tests with clear pass/fail/pending tracking and evidence logging
- Generate reports with real-time insights and success rates
- Manage issues (Bugbed) similar to Jira/Trello

**Goal:** Deliver an MVP version enabling a full testing workflow from creation to reporting and issue tracking.

## 2. Objectives

| Objective                   | Key Result                                                                |
| --------------------------- | ------------------------------------------------------------------------- |
| Simplify test design        | Users can upload PRD or list features manually to autogenerate test cases |
| Enable smart test execution | Users can run, update, and track each test case with evidence             |
| Improve visibility          | Users can view reports filtered by features, assignees, and priority      |
| Streamline bug management   | AI-assisted issue logging and tracking board                              |

## 3. Target Users

### QA Engineers

- Reduce time spent writing repetitive test cases
- Automatically generate test cases from PRDs
- Execute tests quickly with fewer manual steps
- Log bugs with complete information effortlessly
- Track which tests passed/failed on each iteration

### Product Managers

- Get a clear picture of product quality at any time
- Understand which features are risky
- See testing progress instantly
- Get well-documented bugs for prioritization
- Ensure QA processes are standardized across teams

### Developers

- See all bugs assigned to them in one place
- Understand the environment, steps, evidence, and expected results
- Track the status of bugs they are fixing
- Quickly retest fixes through QA feedback loops

## 4. Core Features

### A. User Authentication

**Description:** Sign up, verify your email, and log in.

**Inputs:**

- Email
- Company Name
- Job Title
- Team Size
- Password

**Requirements:**

- R1: User registration and validation
- R2: Email verification workflow
- R3: Password reset & session management

### B. Dashboard

**Description:** Post-login screen showing created products and a "Create Product" button.

**Features:**

- Product card includes: name, description, number of features, cases, and bugs

**Requirements:**

- R4: View all products
- R5: Create new product
- R6: Display product cards dynamically

### C. Product Creation

**Description:** Create a new product with basic information.

**Inputs:**

- Product Name
- Description
- Industry
- Platform (API, Web App, Mobile, etc.)
- Options: Manual feature input or PRD upload

**Requirements:**

- R7: Manual feature entry
- R8: AI parses PRD to extract feature list
- R9: Save product + summary display

### D. Design Phase

**Description:** AI generates test cases per feature.

**Test Case Components:**
Each test case includes:

- Feature
- Test Case ID
- Scenario
- Description
- Steps
- Test Data
- Expected Result
- Priority
- Logged By
- Timestamp

**Requirements:**

- R10: Generate all test cases automatically
- R11: Edit/update/Delete test cases manually

### E. Execute Phase

Execution is performed through Cycluno's testing interface + plugin.

#### 1. Standard Execution Flow

- View list of features → select test cases
- Create an execution name
- Click "Execute" to begin

**Statuses:**

- **Passed** – Expected matches actual (AI comparison)
- **Failed** – Expected does not match actual
- **Pending** – Missing step, incomplete data, or blocked execution

#### 2. Plugin-Driven Execution (Enhanced Requirement)

The plugin allows:

- Input of Product URL
- Select Test Case Driven Execution
- Dropdown of all test cases
- Select Counter (iteration/step count)
- Start execution

**During Execution:**

- AI compares expected vs. actual results on the application
- Auto-pass if results match
- Auto-fail if not, capturing:
  - Screenshot
  - Actual results
  - Timestamp

**Requirements:**

- R12: Execution logic for pass/fail/pending
- R13: Conditional data requirements for each status
- R14: Plugin workflow with:
  - Test case dropdown
  - URL input
  - Counter selection
  - Auto-screenshot capture

### F. GenAI Bug Logging

**Description:** Triggered when a test fails; prefilled AI-generated issue form; manually add evidence.

**Fields:**

1. Bug-ID
2. Environment (QA/Staging/Production)
3. Description
4. Severity
5. Steps to Reproduce
6. Expected Result
7. Actual Result
8. Evidence
9. Possible Solution
10. Logged By
11. Assigned To
12. Comments
13. Priority
14. Tags
15. Timestamp

**Requirements:**

- R15: Prefill bug form automatically via AI
- R16: Manually add evidence
- R17: Prioritize automatically via AI, but also allow the user to prioritize manually
- R18: Save bug into Bugbed

### G. Report Phase

**Description:** Analytics dashboard with testing metrics and insights.

**Features:**

- Analytics dashboard displaying:
  - Total test cases
  - Total executed
  - Passed, Failed, Pending counts
  - Average execution time
  - Success rate %
- Filters: By feature, person, priority

**Requirements:**

- R19: Metrics & calculations
- R20: Filters and visual charts

### H. Bugbed (Issue Management Board)

**Description:** Jira/Trello-style table view for bug tracking and management.

**Fields:**

- Bug ID
- Environment
- Feature
- Description
- Severity
- Steps
- Expected/Actual Results
- Evidence
- Logged By
- Assigned To
- Status
- Comments
- Date

**Status Flow:**
Open → Dev Refixing → Ready for Retest → Retesting → Open for Next Cycle → Fixed

**Requirements:**

- R21: View/Edit bugs
- R22: Filter by product, feature, severity, logged by, assigned to, status

## 5. User Flow Summary

1. Register → Verify Email → Login
2. Dashboard → Create Product
3. Upload PRD or add features manually
4. Design → AI generates test cases
5. Execute (Plugin + App)
6. Fail Case → Auto AI Bug Logging → Bugbed
7. Report → Analyze execution insights

## 6. Acceptance Criteria

- Users can register, verify their email, and log in
- Products can be created with PRD upload or manual features
- AI generates test cases accurately from features
- Execution plugin works with URL, test case dropdown, and counter
- Pass/Fail/Pending logic functions correctly
- Failed cases trigger an AI bug form with a screenshot and details
- The reporting dashboard calculates and displays metrics accurately
- Bugbed supports updating, filtering, and workflow transitions
