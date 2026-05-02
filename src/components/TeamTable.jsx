import React from 'react';
import { DATA } from '../data/data';
import { computeMetrics, getStatus } from '../utils/metrics';

function TeamTable({ onDevChange }) {
  const developers = DATA.developers.filter(d => d.id !== 'all');

  const tableData = developers.map(dev => {
    const metrics = computeMetrics(dev.id);
    const statuses = Object.keys(metrics).map(key => getStatus(key, metrics[key]));
    const overallStatus = statuses.includes('bad') ? 'bad' : (statuses.includes('warn') ? 'warn' : 'good');
    const statusMap = {
      good: 'Good',
      warn: 'Warning',
      bad: 'Critical'
    };

    return {
      ...dev,
      metrics,
      overallStatus,
      statusText: statusMap[overallStatus]
    };
  });

  return (
    <section className="section team-section">
      <div className="section-head">
        <div className="section-num">5</div>
        <div className="section-title">Team comparison</div>
      </div>
      <div className="section-sub">All developers side-by-side · click a row to filter the dashboard</div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Developer</th>
              <th className="right">Cycle Time</th>
              <th className="right">Lead Time</th>
              <th className="right">Bug Rate</th>
              <th className="right">Deploys</th>
              <th className="right">PRs Merged</th>
              <th className="right">Status</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map(dev => (
              <tr key={dev.id} onClick={() => onDevChange({ target: { value: dev.id } })}>
                <td>
                  <div className="dev-avatar">{dev.initials}</div>
                  {dev.name}
                </td>
                <td className="right">{dev.metrics.cycleTime}d</td>
                <td className="right">{dev.metrics.leadTime}d</td>
                <td className="right">{dev.metrics.bugRate * 100}%</td>
                <td className="right">{dev.metrics.deployFreq}</td>
                <td className="right">{dev.metrics.prThroughput}</td>
                <td className="right">
                  <span className={`cell-badge badge-${dev.overallStatus}`}>{dev.statusText}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TeamTable;
