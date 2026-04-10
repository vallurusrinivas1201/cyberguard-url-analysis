import React, { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Target } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const ThreatDonutChart = ({ threatTypesMap }) => {
  const data = useMemo(() => {
    const labels = Object.keys(threatTypesMap);
    const dataValues = Object.values(threatTypesMap);

    const colors = labels.map(label => {
      const l = label.toLowerCase();
      if (l === 'phishing') return 'rgba(255, 51, 102, 0.8)'; // Red
      if (l === 'malware') return 'rgba(255, 102, 0, 0.8)'; // Orange
      if (l === 'spam') return 'rgba(255, 204, 0, 0.8)'; // Yellow
      if (l === 'safe') return 'rgba(0, 255, 136, 0.8)'; // Green
      return 'rgba(148, 163, 184, 0.8)'; // Gray default
    });

    const borderColors = labels.map(label => {
      const l = label.toLowerCase();
      if (l === 'phishing') return '#ff3366';
      if (l === 'malware') return '#ff6600';
      if (l === 'spam') return '#ffcc00';
      if (l === 'safe') return '#00ff88';
      return '#94a3b8';
    });

    return {
      labels,
      datasets: [
        {
          data: dataValues,
          backgroundColor: colors,
          borderColor: borderColors,
          borderWidth: 1,
          hoverOffset: 4
        },
      ],
    };
  }, [threatTypesMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#e2e8f0',
          font: { family: 'Inter', size: 12 },
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.9)',
        titleColor: '#e2e8f0',
        bodyColor: '#e2e8f0',
        borderColor: '#1e293b',
        borderWidth: 1,
        padding: 12
      }
    }
  };

  return (
    <div className="card donut-card">
      <div className="card-title">
        <Target size={18} />
        Category Breakdown
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
         {data.labels.length === 0 ? (
            <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>No category data</div>
         ) : (
             <Doughnut data={data} options={options} />
         )}
      </div>
    </div>
  );
};

export default ThreatDonutChart;
