import React from 'react';
import { Database, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

const DashboardOverview = ({ metrics }) => {
  return (
    <div className="metric-grid">
      <div className="card" style={{ animationDelay: '0.1s' }}>
        <div className="card-title">
          <Database size={18} />
          Total Messages Analyzed
        </div>
        <div className="metric-value metric-cyan">
          {metrics.totalMessages.toLocaleString()}
        </div>
      </div>

      <div className="card" style={{ animationDelay: '0.2s' }}>
        <div className="card-title">
          <ShieldAlert size={18} color="var(--danger-red)" />
          URL-Based Threats
        </div>
        <div className="metric-value metric-red">
          {metrics.urlThreats.toLocaleString()}
        </div>
      </div>

      <div className="card" style={{ animationDelay: '0.3s' }}>
        <div className="card-title">
          <ShieldAlert size={18} color="var(--warning-yellow)" />
          Non-URL Threats
        </div>
        <div className="metric-value metric-yellow">
          {metrics.nonUrlThreats.toLocaleString()}
        </div>
      </div>

      <div className="card" style={{ animationDelay: '0.4s' }}>
        <div className="card-title">
          <Activity size={18} color="var(--neon-green)" />
          Threat Percentage
        </div>
        <div className="metric-value metric-green">
          {metrics.threatPercentage}%
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
