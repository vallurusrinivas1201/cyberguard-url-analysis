import React, { useMemo } from 'react';
import { AlertOctagon } from 'lucide-react';
import { extractUrls } from '../utils/urlDetector';

const TopThreatsList = ({ data }) => {
  const topUrls = useMemo(() => {
    const urlCounts = {};
    data.forEach(item => {
      const isThreat = item.threat_type && item.threat_type.toLowerCase() !== 'safe';
      if (isThreat) {
        const urls = extractUrls(item.message_text);
        urls.forEach(u => {
          urlCounts[u] = (urlCounts[u] || 0) + 1;
        });
      }
    });

    return Object.entries(urlCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5); // Top 5
  }, [data]);

  return (
    <div className="card top-threats-card">
      <div className="card-title">
        <AlertOctagon size={18} color="var(--danger-red)" />
        Top Suspicious URLs
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
        {topUrls.length > 0 ? (
          topUrls.map(([url, count], idx) => (
            <div key={idx} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '12px',
                background: 'rgba(255, 51, 102, 0.05)',
                border: '1px solid rgba(255, 51, 102, 0.2)',
                borderRadius: '8px'
            }}>
              <span className="url-highlight url-highlight-danger" style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={url}>
                {url}
              </span>
              <span className="badge badge-danger" style={{ fontSize: '10px' }}>
                {count} {count === 1 ? 'HIT' : 'HITS'}
              </span>
            </div>
          ))
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            No malicious URLs detected.
          </div>
        )}
      </div>
    </div>
  );
};

export default TopThreatsList;
