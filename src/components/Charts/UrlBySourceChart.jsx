import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Link2 } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const UrlBySourceChart = ({ urlVsNonUrlBySourceMap }) => {
  const data = useMemo(() => {
    if (!urlVsNonUrlBySourceMap || Object.keys(urlVsNonUrlBySourceMap).length === 0) {
      return { labels: [], datasets: [] };
    }

    const labels = Object.keys(urlVsNonUrlBySourceMap);
    const urlData = labels.map(src => urlVsNonUrlBySourceMap[src].urlMsg);
    const nonUrlData = labels.map(src => urlVsNonUrlBySourceMap[src].nonUrlMsg);

    return {
      labels,
      datasets: [
        {
          label: 'URL Present',
          data: urlData,
          backgroundColor: 'rgba(0, 229, 255, 0.8)', // Cyan
          borderColor: 'rgba(0, 229, 255, 1)',
          borderWidth: 1,
        },
        {
          label: 'No URL',
          data: nonUrlData,
          backgroundColor: 'rgba(255, 204, 0, 0.8)', // Yellow
          borderColor: 'rgba(255, 204, 0, 1)',
          borderWidth: 1,
        }
      ],
    };
  }, [urlVsNonUrlBySourceMap]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        grid: { color: 'rgba(30, 41, 59, 0.5)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        stacked: true,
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
        mode: 'index',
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
        <Link2 size={18} />
        URL vs Non-URL by Source
      </div>
      <div style={{ height: '300px', position: 'relative' }}>
         {data.labels.length === 0 ? (
            <div style={{display:'flex', height:'100%', alignItems:'center', justifyContent: 'center', color: 'var(--text-muted)'}}>No link data</div>
         ) : (
            <Bar data={data} options={options} />
         )}
      </div>
    </div>
  );
};

export default UrlBySourceChart;
