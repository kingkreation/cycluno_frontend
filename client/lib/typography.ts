/**
 * Global Typography Scale for Cycluno
 * Ensures consistent font sizing across all pages and components
 * Responsive sizes use Tailwind breakpoints (sm: = mobile to 640px)
 */

export const typography = {
  // Page headings (H1) - used for main page titles
  h1: "text-2xl sm:text-3xl font-bold text-[#262626]",

  // Section headings (H2) - used for subsection titles
  h2: "text-xl sm:text-2xl font-semibold text-[#262626]",

  // Subsection headings (H3) - used for card titles, list headers
  h3: "text-base sm:text-lg font-semibold text-[#262626]",

  // Page subtitle/supporting text below H1
  subtitle: "text-sm sm:text-base font-medium text-[#737373]",

  // Body text - default text content
  body: "text-sm sm:text-base font-normal text-[#262626]",

  // Secondary text - less prominent body text
  bodySecondary: "text-sm sm:text-base font-normal text-[#737373]",

  // Small text - labels, hints, captions
  small: "text-xs sm:text-sm font-normal text-[#737373]",

  // Extra small text - metadata, timestamps
  xsmall: "text-xs font-normal text-[#A8ABAF]",

  // Button text
  button: "text-base sm:text-lg font-semibold",

  // Input labels
  label: "text-sm sm:text-base font-medium text-[#262626]",

  // Placeholder text
  placeholder: "text-sm sm:text-base font-normal text-[#A8ABAF]",
};
