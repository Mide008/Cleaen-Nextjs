'use client';
import { useState } from 'react';
import { useAppStore } from '@/store';
import Modal from '@/components/ui/Modal';
import type { Device } from '@/types';

interface DeviceCardProps {
  device: Device;
  compact?: boolean;
}

export default function DeviceCard({ device, compact = false }: DeviceCardProps) {
  const { toggleDevice, lockDevice, setDeviceLimit, addToast, updateDevice } = useAppStore();
  const [limitModal, setLimitModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [limitVal, setLimitVal] = useState(device.limit);

  const pct = device.on ? Math.min(100, (device.usage / device.limit) * 100) : 0;
  const warn = pct > 80;

  const handleToggle = () => {
    if (device.locked) { addToast({ title: 'Device Locked', message: 'Unlock before changing state.', type: 'warning' }); return; }
    toggleDevice(device.id);
    addToast({ title: device.on ? `${device.name} powered off` : `${device.name} powered on`, type: device.on ? 'info' : 'success' });
  };

  const handleLock = () => {
    lockDevice(device.id);
    addToast({ title: device.locked ? `${device.name} unlocked` : `${device.name} locked`, type: device.locked ? 'success' : 'warning' });
  };

  const saveLimit = () => {
    setDeviceLimit(device.id, limitVal);
    setLimitModal(false);
    addToast({ title: 'Limit saved', message: `${device.name}: ${limitVal} kWh/day`, type: 'success' });
  };

  return (
    <>
      <div className={`device-card ${device.on ? 'on' : 'off'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div className="device-icon">{device.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{device.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{device.room}</div>
          </div>
          <span className={`badge ${device.on ? 'badge-green' : 'badge-muted'}`}>{device.on ? '● On' : '○ Off'}</span>
        </div>

        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
          Live: <strong style={{ color: device.on ? 'var(--green-primary)' : 'var(--text-muted)' }}>{device.on ? device.usage.toFixed(2) : '0.00'} kWh/hr</strong> · Max: {device.limit} kWh/day
        </div>

        <div className="progress-track" style={{ marginBottom: 16 }}>
          <div className="progress-fill" style={{ width: `${pct.toFixed(0)}%`, background: warn ? 'linear-gradient(90deg,var(--amber),#f59e0b99)' : undefined }} />
        </div>

        {warn && device.on && (
          <div style={{ fontSize: 11, color: 'var(--amber)', marginBottom: 12 }}>⚠️ Approaching daily limit</div>
        )}

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${device.on ? 'btn-danger' : 'btn-primary'}`}
            disabled={device.locked}
            onClick={handleToggle}
            style={device.locked ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
          >
            {device.on ? 'Turn Off' : 'Turn On'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleLock} title={device.locked ? 'Unlock' : 'Lock'}>
            {device.locked ? '🔒' : '🔓'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => setLimitModal(true)}>Limit</button>
          {!compact && <button className="btn btn-ghost btn-sm" onClick={() => setDetailModal(true)}>Detail</button>}
        </div>

        {device.locked && (
          <div style={{ fontSize: 11, color: 'var(--amber)', marginTop: 8 }}>🔒 Locked — unlock to modify</div>
        )}
      </div>

      {/* Limit Modal */}
      <Modal open={limitModal} onClose={() => setLimitModal(false)} title={`Usage Limit — ${device.name}`}
        footer={<>
          <button className="btn btn-ghost btn-sm" onClick={() => setLimitModal(false)}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={saveLimit}>Save Limit</button>
        </>}>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Set maximum daily energy consumption for <strong style={{ color: 'var(--text-primary)' }}>{device.name}</strong>.</p>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, fontWeight: 800, textAlign: 'center', color: 'var(--green-bright)', margin: '16px 0' }}>
          {limitVal.toFixed(1)}<span style={{ fontSize: 20, color: 'var(--text-muted)' }}> kWh/day</span>
        </div>
        <input type="range" min={0.5} max={20} step={0.5} value={limitVal} onChange={(e) => setLimitVal(parseFloat(e.target.value))} style={{ width: '100%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-dim)', marginTop: 8 }}>
          <span>0.5 kWh</span><span>20 kWh</span>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal open={detailModal} onClose={() => setDetailModal(false)} title={device.name}>
        <div style={{ textAlign: 'center', fontSize: 64, marginBottom: 20 }}>{device.icon}</div>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="grid-2">
            {[
              [device.on ? device.usage.toFixed(2) : '0.00', 'kWh/hr current', 'var(--green-primary)'],
              [device.limit.toString(), 'kWh/day limit', 'var(--text-primary)'],
              [`$${(device.usage * 24 * 0.14).toFixed(2)}`, 'Est. daily cost', 'var(--amber)'],
              [device.room, 'Location', 'var(--text-primary)'],
            ].map(([val, label, color]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-display)', color }}>{val}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className={`btn btn-sm ${device.on ? 'btn-danger' : 'btn-primary'} w-full`} onClick={() => { handleToggle(); setDetailModal(false); }}>
            {device.on ? 'Turn Off' : 'Turn On'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => { setDetailModal(false); setLimitModal(true); }}>Set Limit</button>
        </div>
      </Modal>
    </>
  );
}
