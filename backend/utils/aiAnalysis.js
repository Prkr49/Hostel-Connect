const AI_CATEGORIES = [
  "plumbing",
  "electrical",
  "cleaning",
  "internet",
  "maintenance",
  "furniture",
  "other"
];

const AI_PRIORITIES = ["critical", "high", "medium", "low"];

const COMPLAINT_CATEGORIES = [
  ...AI_CATEGORIES,
  "cleanliness",
  "food",
  "security",
  "harassment",
  "ragging",
  "noise",
  "accommodation"
];

const COMPLAINT_PRIORITIES = ["low", "medium", "high", "critical"];

const validateAiAnalysis = (analysis) => {
  if (
    !analysis ||
    typeof analysis !== "object" ||
    Array.isArray(analysis)
  ) {
    throw new Error("Gemini response is not an object");
  }

  const {
    category,
    priority,
    summary,
    priorityReason,
    suggestedAction
  } = analysis;

  if (
    typeof category !== "string" ||
    !AI_CATEGORIES.includes(category.trim().toLowerCase())
  ) {
    throw new Error("Gemini returned an invalid category");
  }

  if (
    typeof priority !== "string" ||
    !AI_PRIORITIES.includes(priority.trim().toLowerCase())
  ) {
    throw new Error("Gemini returned an invalid priority");
  }

  const textFields = {
    summary,
    priorityReason,
    suggestedAction
  };

  for (const [field, value] of Object.entries(textFields)) {
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.trim().length > 500
    ) {
      throw new Error(`Gemini returned an invalid ${field}`);
    }
  }

  return {
    category: category.trim().toLowerCase(),
    priority: priority.trim().toLowerCase(),
    summary: summary.trim(),
    priorityReason: priorityReason.trim(),
    suggestedAction: suggestedAction.trim()
  };
};

const validateOverride = ({ category, priority }) => {
  if (
    typeof category !== "string" ||
    !COMPLAINT_CATEGORIES.includes(category)
  ) {
    throw new Error("Invalid category");
  }

  if (
    typeof priority !== "string" ||
    !COMPLAINT_PRIORITIES.includes(priority)
  ) {
    throw new Error("Invalid priority");
  }

  return { category, priority };
};

module.exports = {
  AI_CATEGORIES,
  AI_PRIORITIES,
  COMPLAINT_CATEGORIES,
  COMPLAINT_PRIORITIES,
  validateAiAnalysis,
  validateOverride
};
