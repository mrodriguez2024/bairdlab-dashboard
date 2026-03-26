import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, CheckCircle2, Clock, Circle,
} from 'lucide-react';
import api from '../api';

const TrackDetail: React.FC = () => {
  const { id } = useParams();
  const [track, setTrack] = useState<any>(null);

  useEffect(() => {
    // In a real app we'd have a specific endpoint for this
    api.get('/lab/state').then((res) => {
      const found = res.data.tracks.find((t: any) => t.id === id);
      setTrack(found);
    });
  }, [id]);

  if (!track) return <div className="page-shell">Loading...</div>;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="teal" size={18} />;
      case 'In Progress': return <Clock className="cyan" size={18} />;
      default: return <Circle className="muted" size={18} />;
    }
  };

  return (
    <div className="section">
      <div className="section-header">
        <Link to="/" className="btn btn-ghost">
          <ArrowLeft size={18} />
          {' '}
          Back
        </Link>
      </div>
      <div className="Hero panel track-overview">
        <div className="hero-copy">
          <span className="eyebrow">Track Name</span>
          <h2>{track.name}</h2>
          <p>{track.purpose}</p>
        </div>
        <div className="track-meta">
          <div className="metric-card">
            <span>Milestone</span>
            <strong>{track.current_milestone}</strong>
          </div>
        </div>
      </div>

      <div className="track-columns">
        {['Not Started', 'In Progress', 'Completed'].map((status) => (
          <div key={status} className="task-column panel">
            <h3>{status}</h3>
            <div className="task-list">
              {track.tasks
                .filter((t: any) => t.status === status)
                .map((task: any) => (
                  <div key={task.id} className="task-card card">
                    <div className="task-header">
                      <strong>{task.title}</strong>
                      {getStatusIcon(task.status)}
                    </div>
                    <p className="small muted">{task.description}</p>
                    <div className="small muted">{task.owner}</div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackDetail;
