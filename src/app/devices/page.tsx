'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useStore, Device } from '@/lib/store';
import { useToast } from '@/lib/toast';

const CATEGORIES = ['all','on','off','climate','lighting','appliance','entertainment'];

function DeviceCard({ device }: { device: Device }) {
  const { toggleDevice, lockDevice, setDeviceLimit } = useStore();
  const { toast } = useToast();
  const [showLimit, setShowLimit] = useState(false);
  const [limitVal, setLimitVal] = useState(device.limit);
  const pct = device.on ? Math.min(100, (device.usage / device.limit) * 100) : 0;
  const warn = pct > 80;

  const handleToggle = () => {
    if (device.locked) { toast('Locked', 'Unlock before changing.', 'warning'); return; }
    toggleDevice(device.id);
    toast(device.on ? `${device.name} off` : `${device.name} on`, '', 'success');
  };

  return (
    <div style={{ background: 'var(--bg-card)', border: `1px solid ${device.on ? 'rgba(34,197,94,0.2)' : 'rgba(34,197,94,0.06)'}`, borderRadius: 'var(--r-xl)', padding: 18, opacity: device.on ? 1 : 0.7, transition: 'all 0.2s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 'var(--r-md)', background: device.on ? 'var(--green-dim)' : 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{device.icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{device.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{device.room}</div>
        </div>
        <span style={{ padding: '3px 10px', borderRadius: 50, fontSize: 11, fontWeight: 600, flexShrink: 0, background: device.on ? 'var(--green-dim)' : 'transparent', color: device.on ? 'var(--green-primary)' : 'var(--text-muted)', border: device.on ? '1px solid var(--green-border)' : '1px solid rgba(255,255,255,0.05)' }}>{device.on ? '● On' : '○ Off'}</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
        Live: <strong style={{ color: device.on ? 'var(--green-primary)' : 'var(--text-muted)' }}>{device.on ? device.usage.toFixed(2) : '0.00'} kWh/hr</strong> · Max: {device.limit} kWh/day
      </div>
      <div style={{ height: 5, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden', marginBottom: 8 }}>
        <div style={{ height: '100%', width: `${pct.toFixed(0)}%`, borderRadius: 50, background: warn ? 'var(--amber)' : 'linear-gradient(90deg,var(--green-primary),var(--green-bright))', transition: 'width 0.6s' }} />
      </div>
      {warn && device.on && <div style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 8 }}>⚠️ Approaching limit ({pct.toFixed(0)}%)</div>}
      {device.locked && <div style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 8 }}>🔒 Locked</div>}
      {showLimit && (
        <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--r-md)', padding: 12, marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Daily Limit</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, color: 'var(--green-bright)' }}>{limitVal.toFixed(1)} kWh</span>
          </div>
          <input type="range" min={0.5} max={20} step={0.5} value={limitVal} onChange={(e) => setLimitVal(parseFloat(e.target.value))} style={{ width: '100%', height: 6, background: 'var(--bg-card)', appearance: 'none', borderRadius: 50, cursor: 'pointer' }} />
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button onClick={() => setShowLimit(false)} style={{ flex: 1, padding: '6px', borderRadius: 'var(--r-sm)', fontSize: 12, fontWeight: 600, background: 'transparent', border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-muted)', cursor: 'pointer' }}>Cancel</button>
            <button onClick={() => { setDeviceLimit(device.id, limitVal); setShowLimit(false); toast('Limit saved', `${limitVal} kWh/day`, 'success'); }} style={{ flex: 1, padding: '6px', borderRadius: 'var(--r-sm)', fontSize: 12, fontWeight: 600, background: 'var(--green-primary)', color: '#fff', border: 'none', cursor: 'pointer' }}>Save</button>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={handleToggle} disabled={device.locked} style={{ flex: 1, padding: '8px 10px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, cursor: device.locked ? 'not-allowed' : 'pointer', background: device.locked ? 'transparent' : device.on ? 'var(--red-dim)' : 'var(--green-dim)', color: device.locked ? 'var(--text-dim)' : device.on ? 'var(--red)' : 'var(--green-primary)', border: device.on ? '1px solid rgba(239,68,68,0.3)' : '1px solid var(--green-border)' }}>{device.on ? 'Turn Off' : 'Turn On'}</button>
        <button onClick={() => { lockDevice(device.id); toast(device.locked ? 'Unlocked' : 'Locked', device.name, device.locked ? 'success' : 'warning'); }} style={{ padding: '8px 10px', borderRadius: 'var(--r-md)', fontSize: 12, background: 'transparent', border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-muted)', cursor: 'pointer' }}>{device.locked ? '🔒' : '🔓'}</button>
        <button onClick={() => setShowLimit(!showLimit)} style={{ padding: '8px 10px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, background: 'transparent', border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-muted)', cursor: 'pointer' }}>Limit</button>
      </div>
    </div>
  );
}

export default function DevicesPage() {
  const { devices } = useStore();
  const { toast } = useToast();
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? devices : filter === 'on' ? devices.filter(d => d.on) : filter === 'off' ? devices.filter(d => !d.on) : devices.filter(d => d.category === filter);
  const on = devices.filter(d => d.on);
  const totalUsage = on.reduce((s,d) => s + d.usage, 0);

  return (
    <AppLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800 }}>Devices</h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Monitor and control your smart devices</div>
        </div>
        <button onClick={() => toast('Add Device', 'Pairing wizard coming soon!', 'info')} style={{ padding: '10px 18px', borderRadius: 'var(--r-lg)', fontSize: 14, fontWeight: 600, background: 'var(--green-primary)', color: '#fff', border: 'none', cursor: 'pointer', boxShadow: '0 4px 16px rgba(34,197,94,0.35)', whiteSpace: 'nowrap' }}>+ Add Device</button>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'Active / Total', value: `${on.length}/${devices.length}`, icon: '💡' },
          { label: 'kWh/hr Live', value: totalUsage.toFixed(1), icon: '⚡', color: 'var(--green-primary)' },
          { label: 'Hourly Cost', value: `$${(totalUsage * 0.14).toFixed(2)}`, icon: '💰', color: 'var(--amber)' },
        ].map((c) => (
          <div key={c.label} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '18px 18px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,3vw,28px)', fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setFilter(cat)} style={{ padding: '6px 16px', borderRadius: 50, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: filter === cat ? 'var(--green-dim)' : 'transparent', border: filter === cat ? '1px solid var(--green-primary)' : '1px solid rgba(34,197,94,0.15)', color: filter === cat ? 'var(--green-primary)' : 'var(--text-muted)', textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{cat}</button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 }}>
          {filtered.map((d) => <DeviceCard key={d.id} device={d} />)}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🔍</div>
          <div>No devices match this filter.</div>
        </div>
      )}
    </AppLayout>
  );
}
