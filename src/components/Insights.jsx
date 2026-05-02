import React from 'react';
import { generateInsights } from '../utils/insights';
import { computeMetrics } from '../utils/metrics';

const insightIcons = {
  good: '✅',
  warn: '⚠️',
  bad: '❌'
};

function Insights({ currentDev }) {
  const metrics = computeMetrics(currentDev);
  const insights = generateInsights(metrics);

  return (
    <section className="section">
      <div className="section-head">
        <div className="section-num">3</div>
        <div className="section-title">Why it looks this way</div>
      </div>
      <div className="section-sub">Root cause analysis for each flagged metric</div>
      <div id="insightsContainer">
        {insights.length > 0 ? insights.map((insight, i) => (
          <div key={i} className={`insight-card ${insight.status}`}>
            <div className={`ins-icon ${insight.status}`}>{insightIcons[insight.status]}</div>
            <div>
              <div className="ins-title">
                {insight.title}
                <span className="ins-chip">{insight.metric}</span>
              </div>
              <div className="ins-text">{insight.text}</div>
            </div>
          </div>
        )) : <div className="empty">No significant insights to display.</div>}
      </div>
    </section>
  );
}

export default Insights;
