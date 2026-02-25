'use client';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement,
  ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#141f14',
      borderColor: 'rgba(34,197,94,0.3)',
      borderWidth: 1,
      titleFont: { family: 'DM Sans', size: 13 },
      bodyFont: { family: 'DM Sans', size: 12 },
    },
  },
  scales: {
    x: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans', size: 12 } } },
    y: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans', size: 12 } } },
  },
};

export function AreaChart({ labels, data, unit = 'kWh', height = 260 }: { labels: string[]; data: number[]; unit?: string; height?: number }) {
  const chartData = {
    labels,
    datasets: [{
      label: unit, data,
      borderColor: '#22c55e',
      backgroundColor: (ctx: any) => {
        const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, height);
        g.addColorStop(0, 'rgba(34,197,94,0.25)');
        g.addColorStop(1, 'rgba(34,197,94,0)');
        return g;
      },
      fill: true, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 6,
      pointHoverBackgroundColor: '#22c55e', pointHoverBorderColor: '#fff', pointHoverBorderWidth: 2, tension: 0.4,
    }],
  };
  const opts = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: { display: false },
      tooltip: { ...commonOptions.plugins.tooltip, callbacks: { label: (c: any) => ` ${c.raw.toFixed(1)} ${unit}` } },
    },
  };
  return <div className="chart-container" style={{ height }}><Line data={chartData} options={opts as any} /></div>;
}

export function BarChart({ labels, datasets, height = 220 }: { labels: string[]; datasets: any[]; height?: number }) {
  const chartData = { labels, datasets: datasets.map(d => ({ ...d, borderRadius: 6, borderSkipped: false })) };
  const opts = {
    ...commonOptions,
    plugins: {
      legend: { labels: { color: '#4b7a53', font: { family: 'DM Sans' } } },
      tooltip: { ...commonOptions.plugins.tooltip },
    },
  };
  return <div className="chart-container" style={{ height }}><Bar data={chartData} options={opts as any} /></div>;
}

export function DoughnutChart({ labels, data, colors, height = 220 }: { labels: string[]; data: number[]; colors: string[]; height?: number }) {
  const chartData = { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 8 }] };
  const opts = {
    responsive: true, maintainAspectRatio: false, cutout: '72%',
    plugins: {
      legend: { position: 'bottom' as const, labels: { color: '#4b7a53', font: { family: 'DM Sans', size: 11 }, padding: 12, boxWidth: 10 } },
      tooltip: { ...commonOptions.plugins.tooltip, callbacks: { label: (c: any) => ` ${c.label}: ${c.raw.toFixed(1)} kWh` } },
    },
  };
  return <div className="chart-container" style={{ height }}><Doughnut data={chartData} options={opts as any} /></div>;
}
