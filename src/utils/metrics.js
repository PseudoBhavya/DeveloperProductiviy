import { DATA } from "../data/data";

function daysBetween(a, b) {
  return Math.round(Math.abs(new Date(b) - new Date(a)) / 86400000);
}

export function computeMetrics(devId) {
  const f = (arr) =>
    devId === "all" ? arr : arr.filter((x) => x.devId === devId);
  const issues = f(DATA.issues);
  const prs = f(DATA.prs);
  const bugs = f(DATA.bugs);
  const deps = DATA.deployments;

  const completed = issues.filter((i) => i.start && i.end);
  const cycleTime = completed.length
    ? +(
        completed.reduce((s, i) => s + daysBetween(i.start, i.end), 0) /
        completed.length
      ).toFixed(1)
    : 0;

  const mergedPrs = prs.filter((p) => p.created && p.merged);
  const leadTime = mergedPrs.length
    ? +(
        mergedPrs.reduce((s, p) => s + daysBetween(p.created, p.merged), 0) /
        mergedPrs.length
      ).toFixed(1)
    : 0;

  const deployFreq = deps.filter((d) => d.status === "success").length;
  const bugRate = completed.length
    ? +(bugs.length / completed.length).toFixed(2)
    : 0;
  const prThroughput = mergedPrs.length;

  return { cycleTime, leadTime, deployFreq, bugRate, prThroughput };
}

export const STATUS_RULES = {
  cycleTime: { good: 5, warn: 8 },
  leadTime: { good: 7, warn: 10 },
  bugRate: { good: 0.1, warn: 0.2 },
  deployFreq: { good: 4, warn: 2 },
  prThroughput: { good: 5, warn: 2 },
};

export function getStatus(metric, value) {
  const rule = STATUS_RULES[metric];
  if (metric === "bugRate" || metric === "cycleTime" || metric === "leadTime") {
    if (value <= rule.good) return "good";
    if (value <= rule.warn) return "warn";
    return "bad";
  } else {
    if (value >= rule.good) return "good";
    if (value >= rule.warn) return "warn";
    return "bad";
  }
}
