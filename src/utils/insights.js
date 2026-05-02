import { getStatus, STATUS_RULES } from "./metrics";

export function generateInsights(metrics) {
  const insights = [];
  const add = (metric, status, title, text) =>
    insights.push({ metric, status, title, text });

  // Cycle Time
  const ctStatus = getStatus("cycleTime", metrics.cycleTime);
  if (ctStatus === "bad") {
    add(
      "cycleTime",
      "bad",
      "High Cycle Time",
      "Tasks are taking too long to complete. This could be due to large tasks, unclear requirements, or developer bottlenecks.",
    );
  } else if (ctStatus === "warn") {
    add(
      "cycleTime",
      "warn",
      "Elevated Cycle Time",
      "Cycle time is creeping up. Investigate if recent changes are causing delays in the development process.",
    );
  } else {
    add(
      "cycleTime",
      "good",
      "Low Cycle Time",
      "Great work! Tasks are being completed efficiently, indicating a smooth workflow and well-sized stories.",
    );
  }

  // Lead Time
  const ltStatus = getStatus("leadTime", metrics.leadTime);
  if (ltStatus === "bad") {
    add(
      "leadTime",
      "bad",
      "Slow PR Merges",
      "Pull requests are taking a long time to get merged. This often points to a slow code review process or complex integrations.",
    );
  } else if (ltStatus === "warn") {
    add(
      "leadTime",
      "warn",
      "Moderate PR Merge Time",
      "PRs are taking a bit longer than ideal to merge. Look for ways to streamline code reviews.",
    );
  }

  // Bug Rate
  const brStatus = getStatus("bugRate", metrics.bugRate);
  if (brStatus === "bad") {
    add(
      "bugRate",
      "bad",
      "High Bug Rate",
      "A high number of bugs are being introduced. This suggests potential issues with testing, code quality, or rushed development.",
    );
  } else if (brStatus === "warn") {
    add(
      "bugRate",
      "warn",
      "Increased Bug Rate",
      "The number of bugs is on the rise. It might be a good time to review testing practices and code review quality.",
    );
  }

  // Deploy Frequency
  const dfStatus = getStatus("deployFreq", metrics.deployFreq);
  if (dfStatus === "bad") {
    add(
      "deployFreq",
      "bad",
      "Infrequent Deploys",
      "Deployments are not happening often enough. This can lead to large, risky releases and slow feedback cycles.",
    );
  }

  return insights;
}
