import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const ThreatTrendLineChart = ({ timeSeriesMap }) => {
  const data = useMemo(() => {
    if (!timeSeriesMap || Object.keys(timeSeriesMap).length === 0) {
      return { labels: [], datasets: [] };
    }

    const labels = Object.keys(timeSeriesMap);
    const totalData = labels.map(key => timeSeriesMap[key].total);
    const threatData = labels.map(key => timeSeriesMap[key].threats);

    return {
      labels,
      datasets: [
        {
          label: 'Total Messages',
          data: totalData,
          borderColor: 'rgba(0, 229, 255, 1)', // Safe cyan
          backgroundColor: 'rgba(0, 229, 255, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        },
        {
          label: 'Detected Threats',
          data: threatData,
          borderColor: 'rgba(255, 51, 102, 1)', // Danger red
          backgroundColor: 'rgba(255, 51, 102, 0.2)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }
      ],
    };
  }, [timeSeriesMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    scales: {
      x: { grid: { color: 'rgba(30, 41, 59, 0.5)' }, ticks: { color: '#94a3b8' } },
      y: { beginAtZero: true, grid: { color: 'rgba(30, 41, 59, 0.5)' }, ticks: { color: '#94a3b8', stepSize: 1 } }
    },
    plugins: {
      legend: { position: 'top', labels: { color: '#e2e8f0', font: { family: 'Inter' } } },
      tooltip: { backgroundColor: 'rgba(17, 24, 39, 0.9)', titleColor: '#e2e8f0', bodyColor: '#e2e8f0', borderColor: '#1e293b', borderWidth: 1 }
    }
  };

  return (
    <div className="card chart-card" style={{ gridColumn: 'span 12' }}>
      <div className="card-title">
        <TrendingUp size={18} />
        Message & Threat Trends
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
        {data.labels.length === 0 ? (
          <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
            No time series data available
          </div>
        ) : (
          <Line data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default ThreatTrendLineChart;
