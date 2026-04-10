import React from 'react';
import { Lightbulb, AlertTriangle, Link2, ShieldAlert } from 'lucide-react';

const Insights = ({ data, metrics }) => {
  if (!data || data.length === 0) return null;

  // Calculate insights
  const urlThreatMsgs = data.filter(d => d.hasUrlProcessed && d.threat_type && d.threat_type.toLowerCase() !== 'safe');
  const nonUrlThreatMsgs = data.filter(d => !d.hasUrlProcessed && d.threat_type && d.threat_type.toLowerCase() !== 'safe');
  
  const avgRiskUrl = urlThreatMsgs.length > 0 ? (urlThreatMsgs.reduce((acc, curr) => acc + curr.risk_score, 0) / urlThreatMsgs.length).toFixed(1) : 0;
  const avgRiskNonUrl = nonUrlThreatMsgs.length > 0 ? (nonUrlThreatMsgs.reduce((acc, curr) => acc + curr.risk_score, 0) / nonUrlThreatMsgs.length).toFixed(1) : 0;

  const totalThreats = metrics.totalThreats;
  const urlPercentage = totalThreats > 0 ? ((metrics.urlThreats / totalThreats) * 100).toFixed(1) : 0;
  
  // Find top risk message
  const maxRiskMsg = [...data].sort((a,b) => b.risk_score - a.risk_score)[0];

  return (
    <div className="card insights-card" style={{ gridColumn: '1 / -1' }}>
      <div className="card-title">
        <Lightbulb size={20} color="var(--primary-color)" />
        Key Deliverable: AI-Derived Insights
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '16px' }}>
        
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-muted)' }}>
             <Link2 size={16} /> URL-Based Threat Ratio
          </div>
          <div style={{ fontSize: '18px', fontWeight: '500' }}>
            <span style={{ color: 'var(--primary-color)', fontSize: '24px', fontWeight: 'bold' }}>{urlPercentage}%</span> of detected threats contain a URL payload.
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--danger-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-muted)' }}>
             <ShieldAlert size={16} /> Average Risk Impact
          </div>
          <div style={{ fontSize: '16px', fontWeight: '500' }}>
             URL Threats average a risk score of <span style={{ color: 'var(--danger-color)' }}>{avgRiskUrl}</span> compared to <span style={{ color: 'var(--warning-color)' }}>{avgRiskNonUrl}</span> for non-URL threats.
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--warning-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-muted)' }}>
             <AlertTriangle size={16} /> Highest Risk Indicator
          </div>
          <div style={{ fontSize: '14px', fontWeight: '500', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
             Highest recorded risk score ({maxRiskMsg?.risk_score || 0}/100) came from {maxRiskMsg?.source || 'unknown'} regarding: <br/>
             <span style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '13px' }}>"{maxRiskMsg?.message_text || 'N/A'}"</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Insights;
