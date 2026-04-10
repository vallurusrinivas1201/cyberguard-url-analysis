import React, { useState, useEffect, useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { Shield, Upload, Download } from 'lucide-react';

import './App.css';
import { sampleData } from './data/sampleDataset';
import { processData } from './utils/dataProcessor';

import DashboardOverview from './components/DashboardOverview';
import ThreatPieChart from './components/Charts/ThreatPieChart';
import ThreatBarChart from './components/Charts/ThreatBarChart';
import ThreatDonutChart from './components/Charts/ThreatDonutChart';

// New Charts
import ThreatTrendLineChart from './components/Charts/ThreatTrendLineChart';
import ThreatSourceRadarChart from './components/Charts/ThreatSourceRadarChart';
import SourceDistributionChart from './components/Charts/SourceDistributionChart';
import UrlBySourceChart from './components/Charts/UrlBySourceChart';

import DataTable from './components/DataTable';
import TopThreatsList from './components/TopThreatsList';
import FileUpload from './components/FileUpload';
import Insights from './components/Insights';

function App() {
  const [data, setData] = useState([]);
  const [processedMetrics, setProcessedMetrics] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    // Load sample data on initial render
    handleDataLoaded(sampleData);
  }, []);

  const handleDataLoaded = (newData) => {
    const results = processData(newData);
    setData(results.processedData);
    setProcessedMetrics(results);
  };

  const handleDownloadPDF = () => {
    const element = dashboardRef.current;
    const opt = {
      margin:       10,
      filename:     'cyberguard_threat_report.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'a3', orientation: 'landscape' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="app-container">
      {showUpload && (
        <FileUpload 
           onDataLoaded={handleDataLoaded} 
           onClose={() => setShowUpload(false)} 
        />
      )}

      <header className="dashboard-header">
        <div className="dashboard-title">
          <Shield className="dashboard-title-icon" />
          CyberGuard <span style={{ color: 'var(--text-primary)', fontWeight: '400' }}>| URL Threat Analysis Dashboard</span>
        </div>
        <div className="header-actions">
          <button className="btn" onClick={() => setShowUpload(true)}>
            <Upload size={16} />
            Upload Data
          </button>
          <button className="btn btn-primary" onClick={handleDownloadPDF}>
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </header>

      {processedMetrics ? (
        <div id="dashboard-content" ref={dashboardRef}>
          <div className="dashboard-grid">
            <DashboardOverview metrics={processedMetrics.metrics} />
            
            <Insights data={processedMetrics.processedData} metrics={processedMetrics.metrics} />
            
            <ThreatTrendLineChart timeSeriesMap={processedMetrics.timeSeriesMap} />

            <ThreatPieChart metrics={processedMetrics.metrics} />
            <ThreatBarChart 
                urlThreatTypesMap={processedMetrics.urlThreatTypesMap} 
                nonUrlThreatTypesMap={processedMetrics.nonUrlThreatTypesMap} 
            />
            
            <SourceDistributionChart sourceDistributionMap={processedMetrics.sourceDistributionMap} />
            <ThreatDonutChart threatTypesMap={processedMetrics.threatTypesMap} />
            <TopThreatsList data={processedMetrics.processedData} />
            
            <UrlBySourceChart urlVsNonUrlBySourceMap={processedMetrics.urlVsNonUrlBySourceMap} />
            <ThreatSourceRadarChart threatsBySourceMap={processedMetrics.threatsBySourceMap} />
            
            <DataTable data={processedMetrics.processedData} />
          </div>
        </div>
      ) : (
         <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyItems: 'center', color: 'var(--text-muted)' }}>
             Analyzing Data...
         </div>
      )}
    </div>
  );
}

export default App;
