import React, { useState } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { extractUrls } from '../utils/urlDetector';

const DataTable = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All'); // All, Threats, Safe

  const exportCSV = () => {
      if (!data || data.length === 0) return;
      
      const headers = ['Message Text', 'Source', 'Has URL', 'Threat Type', 'Risk Score'];
      const rows = data.map(item => [
          `"${item.message_text.replace(/"/g, '""')}"`, // escape quotes
          `"${item.source}"`,
          item.hasUrlProcessed ? 'Yes' : 'No',
          item.threat_type,
          item.risk_score
      ]);
      
      const csvContent = "data:text/csv;charset=utf-8," 
          + headers.join(',') + "\n" 
          + rows.map(r => r.join(',')).join("\n");
          
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "processed_dataset.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const highlightUrls = (text) => {
    const urls = extractUrls(text);
    if (!urls || urls.length === 0) return text;

    let parts = [text];
    urls.forEach(url => {
        let newParts = [];
        parts.forEach(part => {
             if (typeof part === 'string') {
                 const split = part.split(url);
                 for (let i=0; i<split.length; i++) {
                     newParts.push(split[i]);
                     if (i < split.length - 1) {
                         newParts.push(<span key={`${url}-${i}`} className="url-highlight">{url}</span>);
                     }
                 }
             } else {
                 newParts.push(part);
             }
        });
        parts = newParts;
    });
    return parts;
  };

  const filteredData = data.filter(item => {
    const matchesSearch = item.message_text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (item.threat_type && item.threat_type.toLowerCase().includes(searchTerm.toLowerCase()));
    
    let matchesFilter = true;
    if (filter === 'Threats') {
      matchesFilter = item.threat_type && item.threat_type.toLowerCase() !== 'safe';
    } else if (filter === 'Safe') {
      matchesFilter = item.threat_type && item.threat_type.toLowerCase() === 'safe';
    } else if (filter === 'URL Threats') {
      matchesFilter = item.threat_type && item.threat_type.toLowerCase() !== 'safe' && item.hasUrlProcessed;
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="card table-card">
      <div className="card-title" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={18} />
            Message Log
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
            <button 
                onClick={exportCSV}
                style={{
                   background: 'var(--primary-color)',
                   color: '#fff',
                   border: 'none',
                   borderRadius: '6px',
                   padding: '6px 12px',
                   fontSize: '12px',
                   cursor: 'pointer',
                   display: 'flex',
                   alignItems: 'center',
                   gap: '6px',
                   fontWeight: 500
                }}
            >
                <Download size={14} />
                Export Processed CSV
            </button>
            <div style={{ position: 'relative' }}>
                <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', top: '8px', left: '10px' }}/>
                <input 
                    type="text" 
                    placeholder="Search messages..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        color: 'var(--text-primary)',
                        padding: '6px 10px 6px 32px',
                        fontSize: '14px',
                        outline: 'none'
                    }}
                />
            </div>
            <select
               value={filter}
               onChange={(e) => setFilter(e.target.value)}
               style={{
                   background: 'rgba(0,0,0,0.2)',
                   border: '1px solid var(--border-color)',
                   borderRadius: '6px',
                   color: 'var(--text-primary)',
                   padding: '6px 12px',
                   fontSize: '14px',
                   outline: 'none',
                   cursor: 'pointer'
               }}
            >
                <option value="All">Filter: All</option>
                <option value="Threats">Only Threats</option>
                <option value="URL Threats">URL Threats</option>
                <option value="Safe">Safe Only</option>
            </select>
        </div>
      </div>
      
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Message Content</th>
              <th>Source</th>
              <th>Risk Score</th>
              <th>Has URL?</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? filteredData.map((item, idx) => {
              const isSafe = item.threat_type && item.threat_type.toLowerCase() === 'safe';
              
              // Determine risk badge color
              let riskColor = 'var(--success-color)';
              if (item.risk_score > 30) riskColor = 'var(--warning-color)';
              if (item.risk_score > 70) riskColor = 'var(--danger-color)';

              return (
                <tr key={idx}>
                  <td style={{ maxWidth: '400px', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                     {highlightUrls(item.message_text)}
                  </td>
                  <td>{item.source || 'Unknown'}</td>
                  <td>
                    <span style={{ 
                        background: 'rgba(0,0,0,0.3)', 
                        padding: '4px 8px', 
                        borderRadius: '4px', 
                        color: riskColor,
                        fontWeight: 'bold'
                    }}>
                        {item.risk_score}/100
                    </span>
                  </td>
                  <td>{item.hasUrlProcessed ? 'Yes' : 'No'}</td>
                  <td>
                    <span className={`badge ${isSafe ? 'badge-safe' : 'badge-danger'}`}>
                      {item.threat_type || 'Unknown'}
                    </span>
                  </td>
                </tr>
              )
            }) : (
                <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                        No records found matching criteria.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Local icon since we forgot to import database above properly
import { Database } from 'lucide-react';

export default DataTable;
