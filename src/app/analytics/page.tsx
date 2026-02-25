'use client';
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useStore, getEnergyData } from '@/lib/store';
import { useToast } from '@/lib/toast';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Filler, Tooltip, Legend } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Filler, Tooltip, Legend);

const OPTS_BASE = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#4b7a53', font: { family: 'DM Sans' as const, size: 11 } } }, tooltip: { backgroundColor: '#141f14', borderColor: 'rgba(34,197,94,0.3)', borderWidth: 1 } }, scales: { x: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans' as const, size: 11 } } }, y: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans' as const, size: 11 } } } } };

export default function AnalyticsPage() {
  const { analyticsPeriod, setAnalyticsPeriod, devices } = useStore();
  const { toast } = useToast();
  const { isDesktop } = useBreakpoint();
  const d = getEnergyData(analyticsPeriod);
  const total = d.data.reduce((a, b) => a + b, 0);
  const peak = Math.max(...d.data);
  const avg = total / d.data.length;
  const peakDay = d.labels[d.data.indexOf(peak)];
  const prev = d.data.map((v) => +(v * (0.8 + Math.random() * 0.4)).toFixed(1));
  const on = devices.filter((d) => d.on);
  const devTotal = on.reduce((s, d) => s + d.usage, 0);

  const statCards = [
    { icon: '⚡', label: 'Total Usage', value: `${total.toFixed(1)} kWh`, change: '↓ 12.3% vs last' },
    { icon: '📈', label: 'Peak Day', value: `${peak.toFixed(1)} kWh`, change: peakDay },
    { icon: '📊', label: 'Avg Daily', value: `${avg.toFixed(1)} kWh`, change: 'Per household' },
    { icon: '💰', label: 'Est. Saving', value: `$${(total * 0.14 * 0.08).toFixed(2)}`, change: 'vs similar homes' },
  ];

  const trendData = { labels: d.labels, datasets: [{ label: 'kWh', data: d.data, borderColor: '#22c55e', backgroundColor: (ctx: any) => { const g = ctx.chart.ctx.createLinearGradient(0,0,0,300); g.addColorStop(0,'rgba(34,197,94,0.25)'); g.addColorStop(1,'rgba(34,197,94,0)'); return g; }, fill: true, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 5, tension: 0.4 }] };
  const compareData = { labels: d.labels, datasets: [{ label: 'This Period', data: d.data, backgroundColor: 'rgba(34,197,94,0.7)', borderRadius: 4, borderSkipped: false }, { label: 'Last Period', data: prev, backgroundColor: 'rgba(34,197,94,0.2)', borderRadius: 4, borderSkipped: false }] };
  const doughnutData = { labels: on.map((d) => d.name), datasets: [{ data: on.map((d) => d.usage), backgroundColor: ['#22c55e','#4ade80','#86efac','#16a34a','#166534','#15803d','#4ade80','#22c55e'], borderWidth: 0, hoverOffset: 8 }] };

  return (
    <AppLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800 }}>Analytics</h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Deep-dive into your energy patterns</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => toast('Exporting…', 'CSV generating.', 'info')} style={{ padding: '8px 14px', borderRadius: 'var(--r-md)', fontSize: 13, fontWeight: 600, background: 'transparent', border: '1px solid rgba(34,197,94,0.2)', color: 'var(--text-muted)', cursor: 'pointer' }}>CSV</button>
          <button onClick={() => toast('PDF Ready', 'Report generated.', 'success')} style={{ padding: '8px 14px', borderRadius: 'var(--r-md)', fontSize: 13, fontWeight: 600, background: 'var(--green-primary)', color: '#fff', border: 'none', cursor: 'pointer' }}>PDF</button>
        </div>
      </div>

      {/* Period tabs */}
      <div style={{ display: 'flex', background: 'var(--bg-elevated)', borderRadius: 'var(--r-md)', padding: 4, gap: 2, width: 'fit-content', marginBottom: 20 }}>
        {(['day','week','month'] as const).map((p) => (
          <button key={p} onClick={() => setAnalyticsPeriod(p)} style={{ padding: '6px 16px', borderRadius: 'var(--r-sm)', fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', background: analyticsPeriod === p ? 'var(--bg-card)' : 'transparent', color: analyticsPeriod === p ? 'var(--green-primary)' : 'var(--text-muted)' }}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>
        ))}
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        {statCards.map((c) => (
          <div key={c.label} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '18px 18px', position: 'relative', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', right: 14, top: 14, fontSize: 18, opacity: 0.15 }}>{c.icon}</span>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{c.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px,2.5vw,26px)', fontWeight: 800, lineHeight: 1, marginBottom: 6 }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--green-primary)', fontWeight: 600 }}>{c.change}</div>
          </div>
        ))}
      </div>

      {/* Trend chart */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px', marginBottom: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Consumption Trend</h3>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>kWh over selected period</p>
        <div style={{ height: 240 }}><Line data={trendData} options={{ ...OPTS_BASE, interaction: { mode: 'index', intersect: false }, plugins: { ...OPTS_BASE.plugins, legend: { display: false } } }} /></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '1fr 1fr' : '1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Period Comparison</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>This period vs last period</p>
          <div style={{ height: 220 }}><Bar data={compareData} options={OPTS_BASE} /></div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Usage by Device</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Active devices breakdown</p>
          <div style={{ height: 220 }}><Doughnut data={doughnutData} options={{ ...OPTS_BASE, scales: {}, cutout: '70%' }} /></div>
        </div>
      </div>

      {/* Device ranking */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Device Consumption Ranking</h3>
        {on.slice(0, 6).map((dv) => (
          <div key={dv.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{dv.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{dv.name}</span>
                <span style={{ fontSize: 13, color: 'var(--green-primary)', fontWeight: 600 }}>{dv.usage.toFixed(1)} kWh</span>
              </div>
              <div style={{ height: 5, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${devTotal > 0 ? (dv.usage / devTotal * 100) : 0}%`, background: 'linear-gradient(90deg,var(--green-primary),var(--green-bright))', borderRadius: 50 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
