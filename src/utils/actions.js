export function generateActions(insights) {
  const actions = [];
  const add = (id, pri, name, detail, impact) =>
    actions.push({ id, pri, name, detail, impact, done: false });

  if (insights.some((i) => i.metric === "cycleTime" && i.status === "bad")) {
    add(
      "a1",
      "high",
      "Break Down Large Tasks",
      "Review the backlog for epics or large stories and split them into smaller, more manageable tasks that can be completed in a single sprint.",
      "Reduces complexity and improves flow",
    );
  }
  if (insights.some((i) => i.metric === "leadTime" && i.status === "bad")) {
    add(
      "a2",
      "high",
      "Streamline Code Review Process",
      "Set a team-wide goal to review open PRs within 24 hours. Assign primary and secondary reviewers to avoid bottlenecks.",
      "Faster feedback and quicker merges",
    );
  }
  if (insights.some((i) => i.metric === "bugRate" && i.status === "bad")) {
    add(
      "a3",
      "high",
      "Enhance Testing Coverage",
      "Dedicate time to increase unit and integration test coverage for critical parts of the application. Consider adding automated regression tests.",
      "Improves code quality and reduces rework",
    );
  }
  if (insights.some((i) => i.metric === "deployFreq" && i.status === "bad")) {
    add(
      "a4",
      "medium",
      "Automate Deployment Pipeline",
      "Investigate and automate manual steps in the deployment process to make it easier and faster to release changes.",
      "Enables smaller, more frequent releases",
    );
  }
  if (insights.some((i) => i.metric === "cycleTime" && i.status === "warn")) {
    add(
      "a5",
      "medium",
      "Clarify Requirements Upfront",
      "Ensure user stories have clear acceptance criteria before development begins. Hold a brief pre-development huddle to confirm understanding.",
      "Prevents rework and reduces ambiguity",
    );
  }
  if (insights.some((i) => i.metric === "bugRate" && i.status === "warn")) {
    add(
      "a6",
      "low",
      "Conduct a Bug Bash",
      "Schedule a 1-hour session where the entire team focuses on finding and logging bugs in a specific feature area.",
      "Proactively finds and fixes issues",
    );
  }

  return actions.sort((a, b) => {
    const priOrder = { high: 1, medium: 2, low: 3 };
    return priOrder[a.pri] - priOrder[b.pri];
  });
}
