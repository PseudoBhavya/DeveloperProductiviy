import React, { useState, useEffect } from 'react';
import { generateActions } from '../utils/actions';
import { generateInsights } from '../utils/insights';
import { computeMetrics } from '../utils/metrics';

function Actions({ currentDev }) {
  const [actions, setActions] = useState([]);

  useEffect(() => {
    const metrics = computeMetrics(currentDev);
    const insights = generateInsights(metrics);
    const generatedActions = generateActions(insights);
    setActions(generatedActions);
  }, [currentDev]);

  const toggleDone = (id) => {
    setActions(actions.map(a => a.id === id ? { ...a, done: !a.done } : a));
  };

  return (
    <section className="section">
      <div className="section-head">
        <div className="section-num">4</div>
        <div className="section-title">What to do about it</div>
      </div>
      <div className="section-sub">Prioritised actions · click the circle to mark complete</div>
      <div id="actionsContainer">
        {actions.length > 0 ? actions.map(action => (
          <div key={action.id} className={`act-card ${action.done ? 'done' : ''}`}>
            <div className={`act-check ${action.done ? 'checked' : ''}`} onClick={() => toggleDone(action.id)}>
              {action.done ? '✔' : ''}
            </div>
            <div>
              <div className={`act-name ${action.done ? 'strikethrough' : ''}`}>
                {action.name}
                <span className={`pri-badge pri-${action.pri}`}>{action.pri}</span>
              </div>
              <div className="act-detail">{action.detail}</div>
              <div className="act-impact">Impact: {action.impact}</div>
            </div>
          </div>
        )) : <div className="empty">No actions recommended at this time.</div>}
      </div>
    </section>
  );
}

export default Actions;
