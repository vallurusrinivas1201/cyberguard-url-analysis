import React, { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { PieChart } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const ThreatPieChart = ({ metrics }) => {
  const data = useMemo(() => {
    return {
      labels: ['URL-Based Threats', 'Non-URL Threats'],
      datasets: [
        {
          data: [metrics.urlThreats, metrics.nonUrlThreats],
          backgroundColor: [
            'rgba(255, 51, 102, 0.8)',   // Danger Red
            'rgba(255, 204, 0, 0.8)'     // Warning Yellow
          ],
          borderColor: [
            'rgba(255, 51, 102, 1)',
            'rgba(255, 204, 0, 1)'
          ],
          borderWidth: 1,
          hoverOffset: 4
        },
      ],
    };
  }, [metrics]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#e2e8f0',
          font: { family: 'Inter', size: 12 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.9)',
        titleColor: '#e2e8f0',
        bodyColor: '#e2e8f0',
        borderColor: '#1e293b',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            if (label) { label += ': '; }
            if (context.parsed !== null) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = total > 0 ? ((context.parsed / total) * 100).toFixed(1) + '%' : '0%';
              label += `${context.parsed} (${percentage})`;
            }
            return label;
          }
        }
      }
    }
  };

  return (
    <div className="card pie-card">
      <div className="card-title">
        <PieChart size={18} />
        Threat Proportion
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
        {metrics.urlThreats === 0 && metrics.nonUrlThreats === 0 ? (
           <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>No threat data</div>
        ) : (
          <Pie data={data} options={options} />
        )}
      </div>
    </div>
  );
};

export default ThreatPieChart;
