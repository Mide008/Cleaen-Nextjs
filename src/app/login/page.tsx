'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';

function PasswordInput({ id, placeholder, value, onChange }: { id: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <input
        id={id} type={show ? 'text' : 'password'} placeholder={placeholder} value={value}
        onChange={(e) => onChange(e.target.value)} autoComplete="current-password"
        style={{
          width: '100%', padding: '12px 48px 12px 16px', background: 'var(--bg-elevated)',
          border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-md)',
          color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none',
        }}
        onFocus={(e) => (e.target.style.borderColor = 'var(--green-primary)')}
        onBlur={(e) => (e.target.style.borderColor = 'rgba(34,197,94,0.15)')}
      />
      <button type="button" onClick={() => setShow(!show)} style={{
        position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
        background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16, padding: 0,
      }}>{show ? '🙈' : '👁'}</button>
    </div>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser, setOnboarded } = useStore();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast('Missing fields', 'Please fill in all fields.', 'error'); return; }
    if (!email.includes('@')) { toast('Invalid email', 'Enter a valid email address.', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      const initials = email.split('@')[0].slice(0, 2).toUpperCase();
      setUser({ name: 'Energy Pro', email, avatar: initials, points: 8742 });
      setOnboarded(true);
      toast('Welcome back! 👋', 'Redirecting to your dashboard.', 'success');
      setTimeout(() => router.push('/dashboard'), 700);
    }, 900);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ name: 'Alex Green', email: 'alex@gmail.com', avatar: 'AG', points: 8742 });
      setOnboarded(true);
      toast('Signed in with Google!', 'Welcome back, Alex!', 'success');
      setTimeout(() => router.push('/dashboard'), 600);
    }, 1200);
  };

  const handleAppleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ name: 'Jordan Park', email: 'jordan@icloud.com', avatar: 'JP', points: 8742 });
      setOnboarded(true);
      toast('Signed in with Apple!', 'Welcome back, Jordan!', 'success');
      setTimeout(() => router.push('/dashboard'), 600);
    }, 1200);
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px', background: 'var(--bg-elevated)',
    border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-md)',
    color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none',
  };

  const labelStyle = {
    fontSize: 13, fontWeight: 600, color: 'var(--text-muted)',
    letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8, display: 'block',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, background: 'var(--bg-void)', position: 'relative' }}>
      {/* Bg glow */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(34,197,94,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{
        width: '100%', maxWidth: 460, background: 'var(--bg-surface)',
        border: '1px solid rgba(34,197,94,0.1)', borderRadius: 'var(--r-2xl)',
        padding: 48, position: 'relative', zIndex: 1,
        boxShadow: '0 40px 80px rgba(0,0,0,0.4)', animation: 'fadeUp 0.6s var(--ease-out) both',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/landing" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>⚡ Cleaen</span>
          </Link>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>Welcome back</h1>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 32 }}>Sign in to your energy command centre</p>

        {/* OAuth */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          <button onClick={handleGoogleAuth} disabled={loading} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: 12, borderRadius: 'var(--r-md)', background: 'var(--bg-elevated)',
            border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-primary)',
            fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s', width: '100%',
          }}>
            <span style={{ color: '#4285f4', fontWeight: 700 }}>G</span> Google
          </button>
          <button onClick={handleAppleAuth} disabled={loading} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: 12, borderRadius: 'var(--r-md)', background: 'var(--bg-elevated)',
            border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-primary)',
            fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s', width: '100%',
          }}>
             Apple
          </button>
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, color: 'var(--text-muted)', fontSize: 13 }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(34,197,94,0.1)' }} />
          or continue with email
          <div style={{ flex: 1, height: 1, background: 'rgba(34,197,94,0.1)' }} />
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={labelStyle} htmlFor="email">Email Address</label>
            <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" required style={inputStyle}
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 3px rgba(34,197,94,0.12)')}
              onBlur={(e) => (e.target.style.boxShadow = 'none')}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ ...labelStyle, marginBottom: 0 }} htmlFor="password">Password</label>
              <span onClick={() => toast('Reset link sent', 'Check your email.', 'success')} style={{ color: 'var(--green-primary)', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>
                Forgot password?
              </span>
            </div>
            <PasswordInput id="password" placeholder="Your password" value={password} onChange={setPassword} />
          </div>

          <button type="submit" disabled={loading} style={{
            padding: '14px 32px', borderRadius: 'var(--r-lg)', fontSize: 16, fontWeight: 600,
            background: loading ? 'rgba(34,197,94,0.5)' : 'var(--green-primary)', color: '#fff',
            border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 4px 20px rgba(34,197,94,0.35)',
            transition: 'all 0.2s', width: '100%',
          }}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          No account?{' '}
          <Link href="/signup" style={{ color: 'var(--green-primary)', fontWeight: 600, textDecoration: 'none' }}>Create one free</Link>
        </div>
      </div>
    </div>
  );
}
