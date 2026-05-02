import React from 'react';
import MetricCard from './MetricCard';
import { computeMetrics, getStatus } from '../utils/metrics';
import { DATA } from '../data/data';

const METRIC_CONFIG = {
  cycleTime:    { label: "Cycle Time",   icon: "🔄", unit: "days", description: "Time from first commit to production release." },
  leadTime:     { label: "Lead Time",    icon: "⏱️", unit: "days", description: "Time from PR creation to PR merge." },
  deployFreq:   { label: "Deploy Freq",  icon: "🚀", unit: "deploys", description: "Number of successful deployments this month." },
  bugRate:      { label: "Bug Rate",     icon: "🐞", unit: "%", description: "Bugs found per issue completed." },
  prThroughput: { label: "PRs Merged",   icon: "🔀", unit: "PRs", description: "Total pull requests merged this month." }
};

function MetricsGrid({ currentDev }) {
  const metrics = computeMetrics(currentDev);
  const devName = DATA.developers.find(d => d.id === currentDev)?.name;

  const metricsData = Object.keys(METRIC_CONFIG).map(key => {
    const value = metrics[key];
    const status = getStatus(key, value);
    const statusMap = {
      good: 'Healthy',
      warn: 'Needs Attention',
      bad: 'At Risk'
    };
    return {
      ...METRIC_CONFIG[key],
      value: key === 'bugRate' ? value * 100 : value,
      status,
      statusText: statusMap[status]
    };
  });

  return (
    <section className="section">
      <div className="section-head">
        <div className="section-num">1</div>
        <div className="section-title">What is happening</div>
      </div>
      <div className="section-sub">{`5 key DORA-aligned metrics for ${devName} · March 2025`}</div>
      <div className="metrics-grid">
        {metricsData.map(metric => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </section>
  );
}

export default MetricsGrid;
