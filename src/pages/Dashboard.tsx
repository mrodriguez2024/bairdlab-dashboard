import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

interface LabState {
  phase: any;
  tracks: any[];
  models: any[];
  workProducts: any[];
  summary: any;
  announcements: any[];
}

const Dashboard: React.FC = () => {
  const [state, setState] = useState<LabState | null>(null);

  useEffect(() => {
    api.get('/lab/state').then((res) => setState(res.data));
  }, []);

  if (!state) return <div className="page-shell">Loading...</div>;

  return (
    <div className="layout-grid dashboard-grid">
      <div className="hero panel">
        <div className="hero-copy">
          <span className="eyebrow">
            Level:
            {state.phase.code}
          </span>
          <h2>{state.phase.name}</h2>
          <p>{state.phase.objective}</p>
          <div className="hero-actions">
            {state.announcements.map((ann) => (
              <div key={ann.id} className="stat-pill">
                <strong>
                  {ann.label}
                  :
                </strong>
                {' '}
                {ann.detail}
              </div>
            ))}
          </div>
        </div>
        <div className="hero-viz">
          <div className="progress-ring" style={{ '--progress': state.phase.overallProgress } as any}>
            <div className="progress-ring-content">
              <span className="progress-ring-value">
                {state.phase.overallProgress}
                %
              </span>
              <span className="eyebrow">Readiness</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h3>Operational Tracks</h3>
          <span className="small muted">Phase 1 focus</span>
        </div>
        <div className="track-grid">
          {state.tracks.map((track) => (
            <Link key={track.id} to={`/track/${track.id}`} className="card">
              <div className="card-header">
                <h3>{track.name}</h3>
                <span className={`track-pill color-${track.accent}`}>
                  {track.progress}
                  %
                </span>
              </div>
              <p className="small">{track.purpose}</p>
              <div className="progress-line">
                <span style={{ width: `${track.progress}%` }} />
              </div>
              <div className="count-row">
                <span className="small muted">
                  {track.counts.Completed}
                  {' '}
                  Done
                </span>
                <span className="small muted">
                  {track.counts['In Progress']}
                  {' '}
                  Active
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h3>Core Model Status</h3>
        </div>
        <div className="model-grid">
          {state.models.map((model) => (
            <div key={model.id} className="model-card">
              <div className="model-header">
                <div>
                  <h3>{model.name}</h3>
                  <span className="small muted">{model.subtitle}</span>
                </div>
                <span className={`status-pill status-${model.status.toLowerCase().replace(/ /g, '-')}`}>
                  {model.status}
                </span>
              </div>
              <div className="model-meta">
                <div className="label-stack">
                  <span>Next Gate</span>
                  <p className="small">{model.next_gate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section list-panel panel">
        <div className="section-header">
          <h3>Work Products</h3>
        </div>
        <div className="link-list">
          {state.workProducts.map((wp) => (
            <a key={wp.id} href={wp.href} className="link-item">
              <div>
                <strong>{wp.title}</strong>
                <p className="small muted">{wp.summary}</p>
              </div>
              <span className="small muted">{wp.type}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
