'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';

const STEPS = [
  {
    label: 'Step 1 of 4',
    title: 'What type of property are you managing?',
    sub: 'This helps us tailor your energy benchmarks.',
    options: [
      { icon: '🏠', label: 'House', desc: 'Detached or semi-detached' },
      { icon: '🏢', label: 'Apartment', desc: 'Flat or apartment' },
      { icon: '🏗️', label: 'Commercial', desc: 'Office or business' },
      { icon: '🏡', label: 'Villa', desc: 'Large estate' },
    ],
  },
  {
    label: 'Step 2 of 4',
    title: 'What is your primary energy goal?',
    sub: 'We will prioritize recommendations around your objective.',
    options: [
      { icon: '💰', label: 'Reduce Bills', desc: 'Lower monthly costs' },
      { icon: '🌿', label: 'Go Green', desc: 'Reduce carbon' },
      { icon: '⚡', label: 'Smart Control', desc: 'Automate everything' },
      { icon: '📊', label: 'Track & Analyse', desc: 'Data-driven insights' },
    ],
  },
  {
    label: 'Step 3 of 4',
    title: 'How many people live in your home?',
    sub: 'Household size affects baseline consumption benchmarks.',
    options: [
      { icon: '🧑', label: 'Just Me', desc: 'Single occupant' },
      { icon: '👫', label: '2 People', desc: 'Couple or flatmates' },
      { icon: '👪', label: '3 to 4 People', desc: 'Small family' },
      { icon: '👨‍👩‍👧‍👦', label: '5 or more', desc: 'Large family' },
    ],
  },
  {
    label: 'Step 4 of 4',
    title: 'How should we keep you informed?',
    sub: 'Choose how you want to receive alerts and summaries.',
    notifications: [
      { icon: '📧', label: 'Email Alerts', desc: 'Weekly summaries and anomaly alerts', key: 'email' },
      { icon: '📱', label: 'Push Notifications', desc: 'Real-time updates in-app', key: 'push' },
      { icon: '📊', label: 'Weekly Report', desc: 'Full breakdown every Monday', key: 'weekly' },
      { icon: '🏆', label: 'Challenge Updates', desc: 'Progress on active challenges', key: 'challenges' },
    ],
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<(number | null)[]>([null, null, 2, null]);
  const [notifs, setNotifs] = useState({ email: true, push: true, weekly: true, challenges: true });
  const [monthlyBill, setMonthlyBill] = useState('');
  const { setOnboarded, updateSettings } = useStore();
  const { toast } = useToast();
  const router = useRouter();

  const finish = () => {
    updateSettings({ notifications: { email: notifs.email, push: notifs.push, weekly: notifs.weekly, alerts: true } });
    setOnboarded(true);
    toast('Welcome to Cleaen! 🎉', 'Your smart energy journey begins.', 'success');
    setTimeout(() => router.push('/dashboard'), 800);
  };

  const current = STEPS[step];

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: 32, background: 'var(--bg-void)', position: 'relative',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 70% at 50% 30%, rgba(34,197,94,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Progress bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40, position: 'relative', zIndex: 1 }}>
        {STEPS.map((_, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ width: 48, height: 2, background: i <= step ? 'var(--green-primary)' : 'rgba(34,197,94,0.1)', transition: 'background 0.3s' }} />}
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, transition: 'all 0.3s',
              border: i <= step ? `2px solid var(--green-primary)` : '2px solid rgba(34,197,94,0.2)',
              background: i < step ? 'var(--green-primary)' : i === step ? 'transparent' : 'var(--bg-elevated)',
              color: i < step ? '#fff' : i === step ? 'var(--green-primary)' : 'var(--text-dim)',
              boxShadow: i === step ? '0 0 12px rgba(34,197,94,0.25)' : 'none',
            }}>
              {i < step ? '✓' : i + 1}
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 600,
        background: 'var(--bg-surface)', border: '1px solid rgba(34,197,94,0.1)',
        borderRadius: 'var(--r-2xl)', padding: 48,
        boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
        position: 'relative', zIndex: 1,
        animation: 'fadeUp 0.5s var(--ease-out) both',
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-primary)', marginBottom: 8 }}>
          {current.label}
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, marginBottom: 12, lineHeight: 1.2 }}>{current.title}</h2>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 32 }}>{current.sub}</p>

        {/* Options grid (steps 0-2) */}
        {step < 3 && current.options && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {current.options.map((opt, oi) => (
              <div key={opt.label} onClick={() => setSelections((prev) => { const n = [...prev]; n[step] = oi; return n; })} style={{
                padding: 20, background: selections[step] === oi ? 'var(--green-dim)' : 'var(--bg-elevated)',
                border: selections[step] === oi ? '2px solid var(--green-primary)' : '2px solid rgba(34,197,94,0.1)',
                borderRadius: 'var(--r-lg)', cursor: 'pointer',
                transition: 'all 0.2s var(--ease-out)', textAlign: 'center',
              }}
                onMouseEnter={(e) => { if (selections[step] !== oi) { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.3)'; e.currentTarget.style.background = 'var(--bg-hover)'; } }}
                onMouseLeave={(e) => { if (selections[step] !== oi) { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.1)'; e.currentTarget.style.background = 'var(--bg-elevated)'; } }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{opt.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{opt.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{opt.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* Monthly bill (step 2) */}
        {step === 2 && (
          <div style={{ marginTop: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Monthly Bill (optional)</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>$</span>
              <input type="number" placeholder="e.g. 145" value={monthlyBill} onChange={(e) => setMonthlyBill(e.target.value)} min={0}
                style={{ width: '100%', padding: '12px 16px 12px 30px', background: 'var(--bg-elevated)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-md)', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none' }}
              />
            </div>
          </div>
        )}

        {/* Notifications (step 3) */}
        {step === 3 && current.notifications && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {current.notifications.map((n) => (
              <div key={n.key} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, background: 'var(--bg-elevated)', borderRadius: 12, border: '1px solid rgba(34,197,94,0.1)' }}>
                <span style={{ fontSize: 24 }}>{n.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{n.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{n.desc}</div>
                </div>
                {/* Toggle */}
                <div onClick={() => setNotifs((prev) => ({ ...prev, [n.key]: !prev[n.key as keyof typeof prev] }))} style={{
                  width: 48, height: 26, borderRadius: 50, position: 'relative', cursor: 'pointer', transition: 'background 0.25s',
                  background: notifs[n.key as keyof typeof notifs] ? 'var(--green-primary)' : 'var(--bg-card)',
                  border: '1px solid rgba(34,197,94,0.2)',
                }}>
                  <div style={{
                    position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%', transition: 'all 0.25s var(--ease-spring)',
                    left: notifs[n.key as keyof typeof notifs] ? 'calc(100% - 21px)' : 3,
                    background: notifs[n.key as keyof typeof notifs] ? '#fff' : 'var(--text-muted)',
                  }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} style={{ padding: '8px 20px', borderRadius: 'var(--r-md)', fontSize: 14, fontWeight: 600, background: 'transparent', color: 'var(--text-muted)', border: '1px solid rgba(34,197,94,0.2)', cursor: 'pointer' }}>← Back</button>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span onClick={finish} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.15s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >Skip setup</span>
            <button onClick={step < 3 ? () => setStep(step + 1) : finish} style={{
              padding: '12px 28px', borderRadius: 'var(--r-lg)', fontSize: 14, fontWeight: 600,
              background: 'var(--green-primary)', color: '#fff', border: 'none', cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(34,197,94,0.35)', transition: 'all 0.2s',
            }}>
              {step < 3 ? 'Continue →' : 'Launch My Dashboard ⚡'}
            </button>
          </div>
        </div>
      </div>

      <p style={{ marginTop: 20, fontSize: 13, color: 'var(--text-dim)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        Your data is encrypted and never shared without consent.
      </p>
    </div>
  );
}
