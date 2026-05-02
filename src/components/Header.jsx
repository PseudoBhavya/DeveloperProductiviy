import React from 'react';
import { DATA } from '../data/data';

function Header({ currentDev, onDevChange, critPill, warnPill }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo">⚙️</div>
          <div>
            <div className="header-title">Developer Productivity</div>
            <div className="header-sub">HealHub Engineering · March 2025</div>
          </div>
        </div>
        <div className="header-right">
          <div className="status-pill crit" style={{ display: critPill ? 'block' : 'none' }}>{critPill}</div>
          <div className="status-pill warn" style={{ display: warnPill ? 'block' : 'none' }}>{warnPill}</div>
          <div className="dev-selector-wrap">
            <div className="dev-selector-label">Developer</div>
            <select className="dev-selector" value={currentDev} onChange={onDevChange}>
              {DATA.developers.map(dev => (
                <option key={dev.id} value={dev.id}>{dev.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="period-bar">
        <div className="period-inner">
          <div className="period-tab active" data-period="march">March 2025</div>
          <div className="period-tab" data-period="feb">February 2025</div>
          <div className="period-tab" data-period="jan">January 2025</div>
        </div>
      </div>
    </header>
  );
}

export default Header;
