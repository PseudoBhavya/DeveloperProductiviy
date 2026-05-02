import React from 'react';
import { DATA } from '../data/data';

const trendConfig = {
  cycleTime:    { label: "Cycle Time Trend", higherIsBad: true },
  leadTime:     { label: "Lead Time Trend", higherIsBad: true },
  bugRate:      { label: "Bug Rate Trend", higherIsBad: true },
  deployFreq:   { label: "Deploy Freq Trend", higherIsBad: false },
  prThroughput: { label: "PR Throughput Trend", higherIsBad: false }
};

function TrendCard({ trendKey, data }) {
  const config = trendConfig[trendKey];
  const weeks = Object.keys(data);
  const values = Object.values(data);
  const max = Math.max(...values);
  const currentVal = values[values.length - 1];
  const prevVal = values[values.length - 2];
  const delta = currentVal - prevVal;
  
  let deltaClass = 'delta-neutral';
  if (delta > 0) {
    deltaClass = config.higherIsBad ? 'delta-up-bad' : 'delta-up-good';
  } else if (delta < 0) {
    deltaClass = config.higherIsBad ? 'delta-dn-good' : 'delta-dn-bad';
  }

  return (
    <div className="trend-card">
      <div className="trend-head">{config.label}</div>
      <div className="spark">
        {values.map((val, i) => (
          <div key={i} className="spark-bar" style={{ height: `${(val / max) * 100}%`, background: `var(--teal-${500 - i*100})` }}></div>
        ))}
      </div>
      <div className="spark-labels">
        {weeks.map((w, i) => <div key={i} className="spark-label">{`W${i+1}`}</div>)}
      </div>
      <div className="trend-foot">
        <div className="trend-val">{currentVal}{trendKey === 'bugRate' ? '%' : ''}</div>
        <div className={`trend-delta ${deltaClass}`}>
          {delta > 0 ? '▲' : (delta < 0 ? '▼' : '–')} {Math.abs(delta).toFixed(1)}
        </div>
      </div>
    </div>
  );
}


function Trends() {
  const trends = DATA.trends;
  // We only want to show 3 trends
  const trendKeys = ['cycleTime', 'bugRate', 'deployFreq'];

  return (
    <section className="section trend-section">
      <div className="section-head">
        <div className="section-num">2</div>
        <div className="section-title">How metrics are trending</div>
      </div>
      <div className="section-sub">Week-over-week movement this month</div>
      <div className="trend-grid">
        {trendKeys.map(key => (
          <TrendCard key={key} trendKey={key} data={trends[key]} />
        ))}
      </div>
    </section>
  );
}

export default Trends;
