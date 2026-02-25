'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import { useStore, getEnergyData, computeScore, Device } from '@/lib/store';
import { useToast } from '@/lib/toast';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

function Greeting() {
  const { user } = useStore();
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  useEffect(() => {
    const update = () => {
      const h = new Date().getHours();
      const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
      setTime(`${greet}, ${(user?.name || 'there').split(' ')[0]} 👋`);
      setDate(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, [user]);
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800, lineHeight: 1.2 }}>{time}</h1>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{date}</div>
    </div>
  );
}

function StatCards() {
  const { devices, dashPeriod } = useStore();
  const { toast } = useToast();
  const d = getEnergyData(dashPeriod);
  const total = d.data.reduce((a, b) => a + b, 0);
  const onCount = devices.filter((d) => d.on).length;
  const cards = [
    { icon: '⚡', label: 'Consumption', value: `${total.toFixed(1)}`, unit: ' kWh', change: '↑ 3.2%' },
    { icon: '💰', label: 'Est. Cost', value: `$${(total * 0.14).toFixed(2)}`, unit: '', change: '↓ 8.1%' },
    { icon: '🌿', label: 'CO₂ Output', value: `${(total * 0.233).toFixed(1)}`, unit: ' kg', change: '↓ 5.4%' },
    { icon: '💡', label: 'Active', value: `${onCount}`, unit: `/${devices.length}`, change: 'devices online' },
  ];
  return (
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {cards.map((c) => (
        <div key={c.label} onClick={() => toast(c.label, '', 'info')} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px 20px', cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.08)'; }}>
          <span style={{ position: 'absolute', right: 16, top: 16, fontSize: 20, opacity: 0.15 }}>{c.icon}</span>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 6 }}>{c.label}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, lineHeight: 1, marginBottom: 6 }}>{c.value}<small style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.unit}</small></div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--green-primary)' }}>{c.change}</div>
        </div>
      ))}
    </div>
  );
}

function EnergyChart() {
  const { dashPeriod, setDashPeriod } = useStore();
  const d = getEnergyData(dashPeriod);
  const chartData = {
    labels: d.labels,
    datasets: [{
      label: 'kWh', data: d.data, borderColor: '#22c55e',
      backgroundColor: (ctx: any) => { const g = ctx.chart.ctx.createLinearGradient(0,0,0,250); g.addColorStop(0,'rgba(34,197,94,0.25)'); g.addColorStop(1,'rgba(34,197,94,0)'); return g; },
      fill: true, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 6, tension: 0.4,
    }],
  };
  const opts = { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index' as const, intersect: false }, plugins: { legend: { display: false }, tooltip: { backgroundColor: '#141f14', borderColor: 'rgba(34,197,94,0.3)', borderWidth: 1 } }, scales: { x: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans', size: 11 as number } } }, y: { grid: { color: 'rgba(34,197,94,0.05)' }, ticks: { color: '#4b7a53', font: { family: 'DM Sans', size: 11 as number } } } } };
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px 20px', marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Energy Consumption</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Hover to explore data points</p>
        </div>
        <div style={{ display: 'flex', background: 'var(--bg-elevated)', borderRadius: 'var(--r-md)', padding: 4, gap: 2 }}>
          {(['day','week','month'] as const).map((p) => (
            <button key={p} onClick={() => setDashPeriod(p)} style={{ padding: '5px 12px', borderRadius: 'var(--r-sm)', fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer', background: dashPeriod === p ? 'var(--bg-card)' : 'transparent', color: dashPeriod === p ? 'var(--green-primary)' : 'var(--text-muted)' }}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>
          ))}
        </div>
      </div>
      <div style={{ height: 220 }}><Line data={chartData} options={opts} /></div>
    </div>
  );
}

function DevicesPanel() {
  const { devices, toggleDevice, lockDevice } = useStore();
  const { toast } = useToast();
  const active = devices.slice(0, 4);
  const handleToggle = (d: Device) => {
    if (d.locked) { toast('Device Locked', 'Unlock before changing state.', 'warning'); return; }
    toggleDevice(d.id);
    toast(d.on ? `${d.name} off` : `${d.name} on`, '', 'success');
  };
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Active Devices</h3>
        <Link href="/devices" style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-primary)', textDecoration: 'none' }}>View All →</Link>
      </div>
      <div className="grid-2">
        {active.map((d) => {
          const pct = d.on ? Math.min(100, (d.usage / d.limit) * 100) : 0;
          return (
            <div key={d.id} style={{ background: 'var(--bg-card)', border: `1px solid ${d.on ? 'rgba(34,197,94,0.2)' : 'rgba(34,197,94,0.06)'}`, borderRadius: 'var(--r-xl)', padding: 16, opacity: d.on ? 1 : 0.65 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 'var(--r-md)', background: d.on ? 'var(--green-dim)' : 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{d.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.room}</div>
                </div>
                <span style={{ padding: '3px 8px', borderRadius: 50, fontSize: 11, fontWeight: 600, background: d.on ? 'var(--green-dim)' : 'transparent', color: d.on ? 'var(--green-primary)' : 'var(--text-muted)', border: d.on ? '1px solid var(--green-border)' : '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>{d.on ? '●' : '○'}</span>
              </div>
              <div style={{ height: 5, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden', marginBottom: 10 }}>
                <div style={{ height: '100%', width: `${pct}%`, borderRadius: 50, background: pct > 80 ? 'var(--amber)' : 'var(--green-primary)', transition: 'width 0.6s' }} />
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => handleToggle(d)} disabled={d.locked} style={{ flex: 1, padding: '7px', borderRadius: 'var(--r-sm)', fontSize: 12, fontWeight: 600, background: d.on ? 'var(--red-dim)' : 'var(--green-dim)', color: d.on ? 'var(--red)' : 'var(--green-primary)', border: d.on ? '1px solid rgba(239,68,68,0.3)' : '1px solid var(--green-border)', cursor: 'pointer' }}>{d.on ? 'Turn Off' : 'Turn On'}</button>
                <button onClick={() => { lockDevice(d.id); toast(d.locked ? 'Unlocked' : 'Locked', d.name, 'success'); }} style={{ padding: '7px 10px', borderRadius: 'var(--r-sm)', fontSize: 12, background: 'transparent', border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-muted)', cursor: 'pointer' }}>{d.locked ? '🔒' : '🔓'}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScoreRing() {
  const { devices } = useStore();
  const score = computeScore(devices);
  const offset = 283 - (score / 100) * 283;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '20px' }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Cleaen Score</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 100, height: 100, position: 'relative', flexShrink: 0 }}>
          <svg viewBox="0 0 100 100" width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(34,197,94,0.1)" strokeWidth="8" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--green-primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray="283" strokeDashoffset={offset} style={{ filter: 'drop-shadow(0 0 6px rgba(34,197,94,0.5))', transition: 'stroke-dashoffset 1s' }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{score}</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Score</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--green-primary)' }}>{score >= 90 ? 'Excellent' : score >= 75 ? 'Great' : 'Good'}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Top 18% globally</div>
          <Link href="/leaderboard" style={{ display: 'inline-block', marginTop: 10, fontSize: 12, fontWeight: 600, color: 'var(--green-primary)', textDecoration: 'none' }}>Rankings →</Link>
        </div>
      </div>
    </div>
  );
}

function QuickActions() {
  const { devices, setDevices, settings, updateSettings } = useStore();
  const { toast } = useToast();
  const ecoOn = settings.preferences?.ecoMode;
  const actions = [
    { icon: '🌿', label: 'Eco Mode', active: ecoOn, fn: () => { const n = !ecoOn; updateSettings({ preferences: { ...settings.preferences, ecoMode: n } }); toast(n ? 'Eco Mode On' : 'Eco Mode Off', '', n ? 'success' : 'info'); } },
    { icon: '😴', label: 'Sleep Mode', active: false, fn: () => { setDevices(devices.map((d) => ['entertainment','lighting'].includes(d.category) ? { ...d, on: false, usage: 0 } : d)); toast('Sleep Mode', 'Entertainment & lighting off.', 'success'); } },
    { icon: '🏃', label: 'Away Mode', active: false, fn: () => { setDevices(devices.map((d) => !d.locked && d.category !== 'appliance' ? { ...d, on: false, usage: 0 } : d)); toast('Away Mode', 'Non-essentials off.', 'success'); } },
    { icon: '🚀', label: 'Boost', active: false, fn: () => { setDevices(devices.map((d) => ({ ...d, on: true, usage: d.usage || +(Math.random()*1.5+0.3).toFixed(1) }))); toast('Boost On', 'All devices on.', 'warning'); } },
    { icon: '📅', label: 'Schedule', active: false, fn: () => toast('Schedule', 'Opening scheduler…', 'info') },
    { icon: '📊', label: 'Report', active: false, fn: () => { toast('Generating...', '', 'info'); setTimeout(() => toast('Report Ready', 'Check Analytics.', 'success'), 1800); } },
  ];
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Quick Actions</h3>
      <div className="grid-6">
        {actions.map((a) => (
          <div key={a.label} onClick={a.fn} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '16px 8px', background: a.active ? 'var(--green-dim)' : 'var(--bg-card)', border: `1px solid ${a.active ? 'var(--green-primary)' : 'rgba(34,197,94,0.08)'}`, borderRadius: 'var(--r-xl)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--r-lg)', background: 'var(--green-dim)', border: '1px solid var(--green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{a.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 600 }}>{a.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AITips() {
  const { toast } = useToast();
  const tips = [
    { icon: '🌙', title: 'Night Shifting', desc: 'Run dishwashers after 10 PM to save 23%.', saving: '~$18/mo' },
    { icon: '🌡️', title: 'Thermostat Trick', desc: 'Set AC 2°C warmer when away — big savings.', saving: '~$31/mo' },
    { icon: '🔌', title: 'Kill Phantom Load', desc: 'Unplug chargers & idle devices — 10% drain.', saving: '~$8/mo' },
  ];
  return (
    <div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>AI Energy Tips</h3>
      <div className="grid-3">
        {tips.map((t) => (
          <div key={t.title} onClick={() => toast(t.title, t.saving, 'info')} style={{ background: 'linear-gradient(135deg,rgba(34,197,94,0.08),rgba(34,197,94,0.04))', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-xl)', padding: 20, cursor: 'pointer', transition: 'all 0.2s' }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>{t.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{t.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 8 }}>{t.desc}</div>
            <div style={{ fontSize: 12, color: 'var(--green-primary)', fontWeight: 600 }}>{t.saving}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { isDesktop } = useBreakpoint();
  return (
    <AppLayout>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <Greeting />
        {isDesktop && (
          <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 28 }}>☀️</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, lineHeight: 1 }}>29°C</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Lagos, NG · High Solar</div>
            </div>
          </div>
        )}
      </div>
      <StatCards />
      <EnergyChart />
      <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '1fr 320px' : '1fr', gap: 24, marginBottom: 24 }}>
        <DevicesPanel />
        <ScoreRing />
      </div>
      <QuickActions />
      <AITips />
    </AppLayout>
  );
}
