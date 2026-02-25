'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppStore } from '@/store';
import Link from 'next/link';

interface NavProps {
  variant: 'landing' | 'app';
  onToggleSidebar?: () => void;
}

export default function Nav({ variant, onToggleSidebar }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);
  const addToast = useAppStore((s) => s.addToast);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = () => {
    logout();
    addToast({ title: 'Signed out', message: 'See you next time!', type: 'info' });
    router.push('/');
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        {variant === 'app' && (
          <button
            className="btn btn-icon btn-ghost"
            onClick={onToggleSidebar}
            style={{ marginRight: 8, display: 'flex' }}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
        )}
        <Link
          href={variant === 'app' ? '/dashboard' : '/'}
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
        >
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #22c55e, #4ade80)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, boxShadow: 'var(--glow-sm)' }}>⚡</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Cleaen</span>
        </Link>

        {variant === 'landing' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginLeft: 'auto' }}>
            <button className="btn-ghost" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 500, fontSize: 14 }} onClick={() => scrollTo('features')}>Features</button>
            <button className="btn-ghost" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 500, fontSize: 14 }} onClick={() => scrollTo('pricing')}>Pricing</button>
            <button className="btn-ghost" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 500, fontSize: 14 }} onClick={() => scrollTo('faq')}>FAQ</button>
            <div style={{ display: 'flex', gap: 12, marginLeft: 16 }}>
              <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/signup" className="btn btn-primary btn-sm">Start Free</Link>
            </div>
          </div>
        )}

        {variant === 'app' && (
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <button className="btn btn-icon btn-ghost">🔔</button>
              <div className="notif-dot" />
            </div>
            <Link href="/settings">
              <div className="profile-avatar">{user?.avatar || 'EP'}</div>
            </Link>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Sign Out</button>
          </div>
        )}
      </div>
    </nav>
  );
}
