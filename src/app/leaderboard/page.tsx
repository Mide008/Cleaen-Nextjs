'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';

export default function LeaderboardPage() {
  const { leaderboard } = useStore();
  const { toast } = useToast();
  const [tab, setTab] = useState<'global'|'regional'|'friends'>('global');
  const you = leaderboard.find(u => u.name === 'You');
  const pointsToNext = you ? (leaderboard[you.rank - 2]?.score ?? 0) - you.score : 0;
  const top3 = leaderboard.slice(0, 3);

  return (
    <AppLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800 }}>Leaderboard</h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Global efficiency rankings, updated hourly</div>
        </div>
        <div style={{ display: 'flex', background: 'var(--bg-elevated)', borderRadius: 'var(--r-md)', padding: 4, gap: 2 }}>
          {(['global','regional','friends'] as const).map((t) => (
            <button key={t} onClick={() => { setTab(t); toast(`${t} rankings`, '', 'info'); }} style={{ padding: '6px 14px', borderRadius: 'var(--r-sm)', fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer', background: tab === t ? 'var(--bg-card)' : 'transparent', color: tab === t ? 'var(--green-primary)' : 'var(--text-muted)', textTransform: 'capitalize' }}>{t}</button>
          ))}
        </div>
      </div>

      {/* My rank stats */}
      <div className="grid-3" style={{ marginBottom: 32 }}>
        {[
          { label: 'Your Rank', value: `🏅 #${you?.rank ?? 7}`, color: 'var(--text-primary)' },
          { label: 'Your Score', value: (you?.score ?? 8742).toLocaleString(), color: 'var(--green-primary)' },
          { label: `Points to #${(you?.rank ?? 7) - 1}`, value: pointsToNext.toLocaleString(), color: 'var(--text-primary)' },
        ].map((s) => (
          <div key={s.label} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: '18px 18px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,3vw,28px)', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Podium */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 16, marginBottom: 40 }}>
        {[top3[1], top3[0], top3[2]].map((u, i) => (
          <div key={u.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ width: i === 1 ? 56 : 44, height: i === 1 ? 56 : 44, borderRadius: '50%', background: 'linear-gradient(135deg,#22c55e,#166534)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: i === 1 ? 20 : 16, fontWeight: 700, fontFamily: 'var(--font-display)', color: '#fff', border: i === 1 ? '3px solid var(--amber)' : 'none' }}>{u.avatar}</div>
            <div style={{ textAlign: 'center', maxWidth: 80 }}>
              <div style={{ fontWeight: 700, fontSize: i === 1 ? 14 : 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{u.score.toLocaleString()}</div>
            </div>
            <div style={{ width: 70, height: [100,130,80][i], background: i === 1 ? 'rgba(245,158,11,0.1)' : 'rgba(34,197,94,0.06)', border: `1px solid ${i === 1 ? 'var(--amber)' : 'rgba(34,197,94,0.15)'}`, borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 10, fontSize: i === 1 ? 24 : 20 }}>
              {['🥈','🥇','🥉'][i]}
            </div>
          </div>
        ))}
      </div>

      {/* Full Rankings */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Full Rankings</h3>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>2.4M participants</div>
        </div>
        {leaderboard.map((u, i) => (
          <div key={u.rank} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px', borderRadius: 'var(--r-lg)', marginBottom: 4, background: u.name === 'You' ? 'var(--green-dim)' : 'transparent', border: u.name === 'You' ? '1px solid var(--green-primary)' : '1px solid transparent' }}
            onMouseEnter={(e) => { if (u.name !== 'You') e.currentTarget.style.background = 'var(--bg-hover)'; }}
            onMouseLeave={(e) => { if (u.name !== 'You') e.currentTarget.style.background = 'transparent'; }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, width: 32, textAlign: 'center', color: u.rank === 1 ? '#FFD700' : u.rank === 2 ? '#C0C0C0' : u.rank === 3 ? '#CD7F32' : 'var(--text-muted)', flexShrink: 0 }}>
              {u.rank <= 3 ? ['🥇','🥈','🥉'][u.rank-1] : `#${u.rank}`}
            </div>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--green-dim)', border: '2px solid var(--green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-display)', flexShrink: 0 }}>{u.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name} {u.badge}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.location}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, color: 'var(--green-primary)' }}>{u.score.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: u.change > 0 ? 'var(--green-primary)' : u.change < 0 ? 'var(--red)' : 'var(--text-muted)', fontWeight: 600 }}>{u.change > 0 ? `↑${u.change}` : u.change < 0 ? `↓${Math.abs(u.change)}` : '—'}</div>
            </div>
          </div>
        ))}
      </div>

      {/* How scoring works */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 24, marginTop: 20 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 20 }}>How Scoring Works</h3>
        <div className="grid-3">
          {[
            { icon: '⚡', title: 'Efficiency Score', desc: 'Low consumption relative to household size.' },
            { icon: '🏆', title: 'Challenge Points', desc: 'Completing challenges adds to your total.' },
            { icon: '📈', title: 'Improvement Bonus', desc: 'Consistent month-over-month reduction earns multipliers.' },
          ].map((item) => (
            <div key={item.title} style={{ textAlign: 'center', padding: '12px 8px' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
