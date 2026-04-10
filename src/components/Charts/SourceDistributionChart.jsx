import React, { useMemo } from 'react';
import { PolarArea } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from 'chart.js';
import { Share2 } from 'lucide-react';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const SourceDistributionChart = ({ sourceDistributionMap }) => {
  const data = useMemo(() => {
    if (!sourceDistributionMap || Object.keys(sourceDistributionMap).length === 0) {
      return { labels: [], datasets: [] };
    }

    const labels = Object.keys(sourceDistributionMap);
    const dataValues = labels.map(src => sourceDistributionMap[src].total);

    const backgroundColors = [
      'rgba(0, 255, 136, 0.6)', 
      'rgba(255, 51, 102, 0.6)', 
      'rgba(0, 229, 255, 0.6)', 
      'rgba(255, 204, 0, 0.6)',
      'rgba(156, 39, 176, 0.6)'
    ];

    const borderColors = [
      'rgba(0, 255, 136, 1)', 
      'rgba(255, 51, 102, 1)', 
      'rgba(0, 229, 255, 1)', 
      'rgba(255, 204, 0, 1)',
      'rgba(156, 39, 176, 1)'
    ];

    return {
      labels,
      datasets: [
        {
          label: 'Total Messages',
          data: dataValues,
          backgroundColor: backgroundColors,
          borderColor: borderColors,
          borderWidth: 1,
        },
      ],
    };
  }, [sourceDistributionMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { display: false },
      }
    },
    plugins: {
      legend: { position: 'right', labels: { color: '#e2e8f0', font: { family: 'Inter' } } },
      tooltip: { backgroundColor: 'rgba(17, 24, 39, 0.9)', titleColor: '#e2e8f0', bodyColor: '#e2e8f0', borderColor: '#1e293b', borderWidth: 1 }
    }
  };

  return (
    <div className="card pie-card">
      <div className="card-title">
        <Share2 size={18} />
        Source Platform Distribution
      </div>
      <div style={{ height: '240px', position: 'relative' }}>
        {data.labels.length === 0 ? (
          <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
            No platform data
          </div>
        ) : (
          <PolarArea data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default SourceDistributionChart;
