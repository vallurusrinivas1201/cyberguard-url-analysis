import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { BarChart2 } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ThreatBarChart = ({ urlThreatTypesMap, nonUrlThreatTypesMap }) => {
  const data = useMemo(() => {
    // Get unique threat types (excluding safe implicitly if they aren't in these maps)
    const allTypes = new Set([
      ...Object.keys(urlThreatTypesMap),
      ...Object.keys(nonUrlThreatTypesMap)
    ]);
    const labels = Array.from(allTypes);

    const urlData = labels.map(type => urlThreatTypesMap[type] || 0);
    const nonUrlData = labels.map(type => nonUrlThreatTypesMap[type] || 0);

    return {
      labels,
      datasets: [
        {
          label: 'URL-Based Threats',
          data: urlData,
          backgroundColor: 'rgba(255, 51, 102, 0.8)', // Red
          borderColor: 'rgba(255, 51, 102, 1)',
          borderWidth: 1,
        },
        {
          label: 'Non-URL Threats',
          data: nonUrlData,
          backgroundColor: 'rgba(255, 204, 0, 0.8)', // Yellow
          borderColor: 'rgba(255, 204, 0, 1)',
          borderWidth: 1,
        }
      ],
    };
  }, [urlThreatTypesMap, nonUrlThreatTypesMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: false,
        grid: { color: 'rgba(30, 41, 59, 0.5)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        stacked: false,
        beginAtZero: true,
        grid: { color: 'rgba(30, 41, 59, 0.5)' },
        ticks: { color: '#94a3b8', stepSize: 1 }
      }
    },
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#e2e8f0', font: { family: 'Inter' } }
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.9)',
        titleColor: '#e2e8f0',
        bodyColor: '#e2e8f0',
        borderColor: '#1e293b',
        borderWidth: 1
      }
    }
  };

  return (
    <div className="card chart-card">
      <div className="card-title">
        <BarChart2 size={18} />
        Threat Types Occurrences
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
         {data.labels.length === 0 ? (
            <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>No threat type data</div>
         ) : (
            <Bar data={data} options={options} />
         )}
      </div>
    </div>
  );
};

export default ThreatBarChart;
