import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MetricsGrid from './components/MetricsGrid';
import Trends from './components/Trends';
import Insights from './components/Insights';
import Actions from './components/Actions';
import TeamTable from './components/TeamTable';
import { computeMetrics, getStatus } from './utils/metrics';

function App() {
  const [currentDev, setCurrentDev] = useState("all");
  const [critPill, setCritPill] = useState('');
  const [warnPill, setWarnPill] = useState('');

  const handleDevChange = (e) => {
    setCurrentDev(e.target.value);
  };

  useEffect(() => {
    const metrics = computeMetrics(currentDev);
    const statuses = Object.keys(metrics).map(key => getStatus(key, metrics[key]));
    const critCount = statuses.filter(s => s === 'bad').length;
    const warnCount = statuses.filter(s => s === 'warn').length;

    setCritPill(critCount > 0 ? `${critCount} Critical` : '');
    setWarnPill(warnCount > 0 ? `${warnCount} Warnings` : '');
  }, [currentDev]);

  return (
    <div className="app">
      <Header 
        currentDev={currentDev} 
        onDevChange={handleDevChange}
        critPill={critPill}
        warnPill={warnPill}
      />
      <main className="body">
        <div className="problem-statement">
          Metrics alone don’t explain problems. This dashboard interprets them and suggests actions.
        </div>
        <MetricsGrid currentDev={currentDev} />
        <Trends />
        <div className="two-col">
          <Insights currentDev={currentDev} />
          <Actions currentDev={currentDev} />
        </div>
        <TeamTable onDevChange={handleDevChange} />
        <div className="footer">
          <div className="footer-text">HealHub Developer Productivity Dashboard · Powered by local telemetry · March 2025</div>
          <div className="legend">
            <div className="legend-item"><div className="legend-dot good"></div>Good</div>
            <div className="legend-item"><div className="legend-dot warn"></div>Warning</div>
            <div className="legend-item"><div className="legend-dot bad"></div>Critical</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
