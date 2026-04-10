import React, { useMemo } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Crosshair } from 'lucide-react';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const ThreatSourceRadarChart = ({ threatsBySourceMap }) => {
  const data = useMemo(() => {
    if (!threatsBySourceMap || Object.keys(threatsBySourceMap).length === 0) {
      return { labels: [], datasets: [] };
    }

    const sources = Object.keys(threatsBySourceMap);
    const allThreatTypes = new Set();
    sources.forEach(src => {
      Object.keys(threatsBySourceMap[src]).forEach(type => allThreatTypes.add(type));
    });

    const threatTypes = Array.from(allThreatTypes);
    const backgroundColors = ['rgba(255, 51, 102, 0.4)', 'rgba(0, 229, 255, 0.4)', 'rgba(255, 204, 0, 0.4)', 'rgba(156, 39, 176, 0.4)', 'rgba(255, 152, 0, 0.4)'];
    const borderColors = ['rgba(255, 51, 102, 1)', 'rgba(0, 229, 255, 1)', 'rgba(255, 204, 0, 1)', 'rgba(156, 39, 176, 1)', 'rgba(255, 152, 0, 1)'];

    const datasets = threatTypes.map((threatType, index) => {
      return {
        label: threatType,
        data: sources.map(src => threatsBySourceMap[src][threatType] || 0),
        backgroundColor: backgroundColors[index % backgroundColors.length],
        borderColor: borderColors[index % borderColors.length],
        borderWidth: 1,
      };
    });

    return {
      labels: sources,
      datasets,
    };
  }, [threatsBySourceMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        pointLabels: { color: '#e2e8f0', font: { family: 'Inter', size: 12 } },
        ticks: { color: '#94a3b8', backdropColor: 'transparent', stepSize: 1 }
      }
    },
    plugins: {
      legend: { position: 'right', labels: { color: '#e2e8f0', font: { family: 'Inter' } } },
      tooltip: { backgroundColor: 'rgba(17, 24, 39, 0.9)', titleColor: '#e2e8f0', bodyColor: '#e2e8f0', borderColor: '#1e293b', borderWidth: 1 }
    }
  };

  return (
    <div className="card chart-card">
      <div className="card-title">
        <Crosshair size={18} />
        Threat Types by Source Vector
      </div>
      <div style={{ height: '300px', position: 'relative', padding: '10px' }}>
        {data.labels.length === 0 ? (
          <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
            No relative source data
          </div>
        ) : (
          <Radar data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default ThreatSourceRadarChart;
