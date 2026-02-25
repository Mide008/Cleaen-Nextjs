'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';

function getPasswordStrength(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const colors = ['', '#ef4444', '#f59e0b', '#22c55e', '#4ade80'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  return { score, color: colors[score], label: labels[score] };
}

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser, setOnboarded } = useStore();
  const { toast } = useToast();
  const router = useRouter();
  const strength = getPasswordStrength(password);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) { toast('Missing fields', 'Please fill in all fields.', 'error'); return; }
    if (!email.includes('@')) { toast('Invalid email', 'Enter a valid email address.', 'error'); return; }
    if (password.length < 8) { toast('Weak password', 'Use at least 8 characters.', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      const initials = name.split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2) || 'EP';
      setUser({ name, email, avatar: initials, points: 0 });
      toast('Welcome to Cleaen! 🎉', `Account created for ${name}`, 'success');
      setTimeout(() => router.push('/onboarding'), 700);
    }, 900);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ name: 'Alex Green', email: 'alex@gmail.com', avatar: 'AG', points: 0 });
      toast('Signed up with Google!', 'Welcome, Alex!', 'success');
      setTimeout(() => router.push('/onboarding'), 600);
    }, 1200);
  };

  const handleAppleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ name: 'Jordan Park', email: 'jordan@icloud.com', avatar: 'JP', points: 0 });
      toast('Signed up with Apple!', 'Welcome, Jordan!', 'success');
      setTimeout(() => router.push('/onboarding'), 600);
    }, 1200);
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px', background: 'var(--bg-elevated)',
    border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-md)',
    color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 15, outline: 'none',
  };
  const labelStyle = {
    fontSize: 13, fontWeight: 600 as const, color: 'var(--text-muted)',
    letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8, display: 'block',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, background: 'var(--bg-void)', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 30% 50%, rgba(34,197,94,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{
        width: '100%', maxWidth: 460, background: 'var(--bg-surface)',
        border: '1px solid rgba(34,197,94,0.1)', borderRadius: 'var(--r-2xl)',
        padding: 48, position: 'relative', zIndex: 1,
        boxShadow: '0 40px 80px rgba(0,0,0,0.4)', animation: 'fadeUp 0.6s var(--ease-out) both',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/landing" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>⚡ Cleaen</span>
          </Link>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>Start saving today</h1>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 32 }}>Free for 14 days. No credit card needed.</p>

        {/* OAuth */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Google', icon: <span style={{ color: '#4285f4', fontWeight: 700 }}>G</span>, fn: handleGoogleAuth },
            { label: 'Apple', icon: <span></span>, fn: handleAppleAuth },
          ].map(({ label, icon, fn }) => (
            <button key={label} onClick={fn} disabled={loading} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: 12, borderRadius: 'var(--r-md)', background: 'var(--bg-elevated)',
              border: '1px solid rgba(34,197,94,0.15)', color: 'var(--text-primary)',
              fontSize: 14, fontWeight: 500, cursor: 'pointer', width: '100%',
            }}>{icon} {label}</button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, color: 'var(--text-muted)', fontSize: 13 }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(34,197,94,0.1)' }} />
          or sign up with email
          <div style={{ flex: 1, height: 1, background: 'rgba(34,197,94,0.1)' }} />
        </div>

        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={labelStyle} htmlFor="fullName">Full Name</label>
            <input id="fullName" type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)}
              autoComplete="name" required style={inputStyle}
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 3px rgba(34,197,94,0.12)')}
              onBlur={(e) => (e.target.style.boxShadow = 'none')}
            />
          </div>

          <div>
            <label style={labelStyle} htmlFor="email">Email Address</label>
            <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" required style={inputStyle}
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 3px rgba(34,197,94,0.12)')}
              onBlur={(e) => (e.target.style.boxShadow = 'none')}
            />
          </div>

          <div>
            <label style={labelStyle} htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <input id="password" type={showPwd ? 'text' : 'password'} placeholder="Min. 8 characters"
                value={password} onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password" required
                style={{ ...inputStyle, paddingRight: 48 }}
                onFocus={(e) => (e.target.style.boxShadow = '0 0 0 3px rgba(34,197,94,0.12)')}
                onBlur={(e) => (e.target.style.boxShadow = 'none')}
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 16, padding: 0,
              }}>{showPwd ? '🙈' : '👁'}</button>
            </div>
            {password.length > 0 && (
              <div style={{ marginTop: 8 }}>
                <div style={{ height: 4, borderRadius: 50, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 50, width: `${strength.score * 25}%`, background: strength.color, transition: 'width 0.3s, background 0.3s' }} />
                </div>
                <div style={{ fontSize: 11, color: strength.color, marginTop: 4, fontWeight: 600 }}>{strength.label}</div>
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} style={{
            padding: '14px 32px', borderRadius: 'var(--r-lg)', fontSize: 16, fontWeight: 600,
            background: loading ? 'rgba(34,197,94,0.5)' : 'var(--green-primary)', color: '#fff',
            border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 4px 20px rgba(34,197,94,0.35)',
            transition: 'all 0.2s', width: '100%',
          }}>
            {loading ? 'Creating account...' : 'Create Free Account →'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          Have an account?{' '}
          <Link href="/login" style={{ color: 'var(--green-primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
        </div>
        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-dim)', marginTop: 16 }}>
          By creating an account you agree to our{' '}
          <span style={{ color: 'var(--green-primary)', cursor: 'pointer' }}>Terms</span> and{' '}
          <span style={{ color: 'var(--green-primary)', cursor: 'pointer' }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
