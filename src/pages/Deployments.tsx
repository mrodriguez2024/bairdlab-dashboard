import React, { useEffect, useState } from 'react';
import api from '../api';

const Deployments: React.FC = () => {
  const [deployments, setDeployments] = useState([]);

  useEffect(() => {
    api.get('/lab/state').then((res) => setDeployments(res.data.deployments));
  }, []);

  return (
    <div className="section">
      <div className="section-header">
        <div>
          <span className="eyebrow">Hosted Internal Models</span>
          <h2>AI Deployments</h2>
        </div>
      </div>
      <div className="deployment-grid grid-two">
        {deployments.map((d: any) => (
          <div key={d.id} className="deployment-card">
            <div className="deployment-header">
              <h3>{d.title}</h3>
              <span className="track-pill">{d.category}</span>
            </div>
            <p className="small">{d.summary}</p>
            <div className="deployment-meta">
              <span className="status-pill status-backlog">{d.status}</span>
              <span className="small muted mono">{d.endpoint}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Deployments;
