import React from 'react';

function MetricCard({ metric }) {
  return (
    <div className={`m-card ${metric.status}`}>
      <div className="m-top">
        <div className="m-label">{metric.label}</div>
        <div className="m-icon">{metric.icon}</div>
      </div>
      <div>
        <div className="m-value-row">
          <div className="m-value">{metric.value}</div>
          <div className="m-unit">{metric.unit}</div>
        </div>
      </div>
      <div>
        <div className={`m-badge badge-${metric.status}`}>
          <div className="m-dot"></div>
          <div>{metric.statusText}</div>
        </div>
      </div>
      <div className="m-desc">{metric.description}</div>
    </div>
  );
}

export default MetricCard;
