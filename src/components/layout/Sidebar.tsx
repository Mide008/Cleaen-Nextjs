'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store';
import { useMemo } from 'react';

const navItems = [
  { label: 'Dashboard', icon: '🏠', href: '/dashboard', section: 'Main' },
  { label: 'Analytics', icon: '📊', href: '/analytics', section: 'Main' },
  { label: 'Devices', icon: '💡', href: '/devices', section: 'Main' },
  { label: 'Challenges', icon: '🏆', href: '/challenges', section: 'Community', badge: '3' },
  { label: 'Leaderboard', icon: '🥇', href: '/leaderboard', section: 'Community' },
  { label: 'Settings', icon: '⚙️', href: '/settings', section: 'Account' },
];

interface SidebarProps {
  open: boolean;
}

export default function Sidebar({ open }: SidebarProps) {
  const pathname = usePathname();
  const devices = useAppStore((s) => s.devices);

  const score = useMemo(() => {
    const on = devices.filter((d) => d.on);
    const total = on.reduce((s, d) => s + d.usage, 0);
    const max = devices.reduce((s, d) => s + d.limit, 0);
    return Math.max(40, Math.min(100, Math.round(100 - (total / max) * 60)));
  }, [devices]);

  const sections = ['Main', 'Community', 'Account'];

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      {sections.map((section) => (
        <div className="sidebar-section" key={section}>
          <div className="sidebar-label">{section}</div>
          {navItems.filter((i) => i.section === section).map((item) => (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div className={`sidebar-item ${pathname === item.href ? 'active' : ''}`}>
                <span className="sidebar-icon">{item.icon}</span>
                {item.label}
                {item.badge && <span className="sidebar-badge">{item.badge}</span>}
              </div>
            </Link>
          ))}
        </div>
      ))}

      <div style={{ marginTop: 'auto', padding: '20px 16px' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 12, padding: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Cleaen Score</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--green-primary)' }}>{score}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Great · Top 18%</div>
          <div style={{ marginTop: 12, height: 6, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${score}%`, background: 'linear-gradient(90deg, var(--green-primary), var(--green-bright))', borderRadius: 99, transition: 'width 1s' }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
