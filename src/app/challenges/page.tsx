'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';

export default function ChallengesPage() {
  const { challenges, toggleChallenge, leaderboard } = useStore();
  const { toast } = useToast();
  const [detailId, setDetailId] = useState<number | null>(null);

  const detail = detailId !== null ? challenges.find(c => c.id === detailId) : null;

  return (
    <AppLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800 }}>Challenges</h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Complete challenges, earn points, climb the leaderboard</div>
        </div>
        <div style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 12, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🏆</span>
          <div>
            <div style={{ fontSize: 10, color: 'var(--amber)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Points</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--amber)', lineHeight: 1 }}>8,742</div>
          </div>
        </div>
      </div>

      {/* Featured */}
      <div className="grid-3" style={{ marginBottom: 32 }}>
        {[
          { icon: '⚡', title: 'Daily Streak', desc: 'Check in every day to keep your streak.', sub: 'Current streak: 3 days 🔥', cta: 'Check In', primary: false },
          { icon: '🌙', title: 'Night Mode Master', desc: 'Keep power below 0.3 kWh between 11 PM–6 AM for 5 nights.', sub: '2 of 5 nights', cta: 'Join Challenge', primary: true },
          { icon: '🔌', title: 'Waste Warrior', desc: 'Reduce standby power to near zero for 3 days.', sub: '2 of 3 days — almost there!', cta: '✓ Joined', primary: false },
        ].map((f) => (
          <div key={f.title} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 'var(--r-xl)', padding: 20 }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>{f.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{f.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 12 }}>{f.desc}</div>
            <div style={{ fontSize: 12, color: 'var(--green-primary)', fontWeight: 600, marginBottom: 12 }}>{f.sub}</div>
            <button onClick={() => toast(f.title, '', f.primary ? 'success' : 'info')} style={{ padding: '8px 14px', borderRadius: 'var(--r-md)', fontSize: 13, fontWeight: 600, background: f.primary ? 'var(--green-primary)' : 'transparent', color: f.primary ? '#fff' : 'var(--text-muted)', border: '1px solid rgba(34,197,94,0.2)', cursor: 'pointer' }}>{f.cta}</button>
          </div>
        ))}
      </div>

      {/* All challenges */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Active Challenges</h3>
      <div className="grid-2" style={{ marginBottom: 32 }}>
        {challenges.map((c) => (
          <div key={c.id} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 20, transition: 'border-color 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(34,197,94,0.08)'}>
            <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--r-lg)', background: `${c.color}22`, border: `1px solid ${c.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4 }}>{c.desc}</div>
                <div style={{ display: 'flex', gap: 14, marginTop: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, color: 'var(--amber)', fontWeight: 600 }}>🏆 {c.reward} pts</span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>⏰ {c.deadline}</span>
                </div>
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.current} / {c.target} {c.unit}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: c.color }}>{c.progress}%</span>
              </div>
              <div style={{ height: 6, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${c.progress}%`, background: `linear-gradient(90deg,${c.color},${c.color}99)`, borderRadius: 50, transition: 'width 0.8s' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => { toggleChallenge(c.id); toast(c.joined ? `Left: ${c.title}` : `Joined: ${c.title}`, c.joined ? '' : `Earn ${c.reward} pts!`, c.joined ? 'info' : 'success'); }} style={{ padding: '8px 14px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, cursor: 'pointer', background: c.joined ? 'transparent' : 'var(--green-primary)', color: c.joined ? 'var(--text-muted)' : '#fff', border: '1px solid rgba(34,197,94,0.2)' }}>
                {c.joined ? '✓ Joined' : 'Join'}
              </button>
              {c.joined && <button onClick={() => setDetailId(c.id)} style={{ padding: '8px 12px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, background: 'transparent', border: '1px solid rgba(34,197,94,0.15)', color: 'var(--green-primary)', cursor: 'pointer' }}>Details</button>}
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard preview */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>Top Performers</h3>
        <Link href="/leaderboard" style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-primary)', textDecoration: 'none' }}>Full Board →</Link>
      </div>
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 20 }}>
        {leaderboard.slice(0, 5).map((u, i) => (
          <div key={u.rank} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: i < 4 ? '1px solid rgba(34,197,94,0.06)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, width: 32, textAlign: 'center', color: u.rank === 1 ? '#FFD700' : u.rank === 2 ? '#C0C0C0' : u.rank === 3 ? '#CD7F32' : 'var(--text-muted)' }}>
              {u.rank <= 3 ? ['🥇','🥈','🥉'][u.rank-1] : `#${u.rank}`}
            </div>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--green-dim)', border: '2px solid var(--green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-display)', flexShrink: 0 }}>{u.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{u.location}</div>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, color: 'var(--green-primary)', flexShrink: 0 }}>{u.score.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Detail sheet */}
      {detail && (
        <div onClick={() => setDetailId(null)} style={{ position: 'fixed', inset: 0, zIndex: 800, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 520, background: 'var(--bg-surface)', borderRadius: '20px 20px 0 0', padding: 28, maxHeight: '80vh', overflowY: 'auto', border: '1px solid rgba(34,197,94,0.1)', borderBottom: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}>{detail.title}</h3>
              <button onClick={() => setDetailId(null)} style={{ width: 34, height: 34, borderRadius: 'var(--r-sm)', border: '1px solid rgba(34,197,94,0.15)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>
            </div>
            <div style={{ textAlign: 'center', fontSize: 64, marginBottom: 16 }}>{detail.icon}</div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 20 }}>{detail.desc}</p>
            <div className="grid-2" style={{ marginBottom: 20 }}>
              <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--r-xl)', padding: 16, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--amber)' }}>🏆 {detail.reward}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Points reward</div>
              </div>
              <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--r-xl)', padding: 16, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--green-primary)' }}>{detail.progress}%</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Completed</div>
              </div>
            </div>
            <div style={{ height: 8, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ height: '100%', width: `${detail.progress}%`, background: `linear-gradient(90deg,${detail.color},${detail.color}99)`, borderRadius: 50 }} />
            </div>
            <button onClick={() => { toggleChallenge(detail.id); toast(detail.joined ? `Left: ${detail.title}` : `Joined: ${detail.title}`, '', detail.joined ? 'info' : 'success'); setDetailId(null); }} style={{ width: '100%', padding: '12px', borderRadius: 'var(--r-lg)', fontSize: 15, fontWeight: 600, background: detail.joined ? 'transparent' : 'var(--green-primary)', color: detail.joined ? 'var(--text-muted)' : '#fff', border: detail.joined ? '1px solid rgba(34,197,94,0.2)' : 'none', cursor: 'pointer' }}>
              {detail.joined ? 'Leave Challenge' : 'Join Challenge'}
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
