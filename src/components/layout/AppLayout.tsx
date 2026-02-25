'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore, computeScore } from '@/lib/store';
import { useToast } from '@/lib/toast';

const NAV_ITEMS = [
  { href: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { href: '/analytics', icon: '📊', label: 'Analytics' },
  { href: '/devices', icon: '💡', label: 'Devices' },
];
const COMMUNITY_ITEMS = [
  { href: '/challenges', icon: '🏆', label: 'Challenges', badge: '3' },
  { href: '/leaderboard', icon: '🥇', label: 'Leaderboard' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, devices, signOut } = useStore();
  const { toast } = useToast();
  const score = computeScore(devices);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close sidebar when navigating
  useEffect(() => { if (!isDesktop) setSidebarOpen(false); }, [pathname]);

  const handleSignOut = () => { signOut(); toast('Signed out', 'See you next time!', 'info'); router.push('/landing'); };
  const isActive = (href: string) => pathname === href;

  const itemStyle = (href: string): React.CSSProperties => ({
    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
    borderRadius: 'var(--r-md)', cursor: 'pointer', textDecoration: 'none', fontSize: 14, fontWeight: 500,
    background: isActive(href) ? 'var(--green-dim)' : 'transparent',
    color: isActive(href) ? 'var(--green-primary)' : 'var(--text-muted)',
    borderLeft: isActive(href) ? '3px solid var(--green-primary)' : '3px solid transparent',
    transition: 'all 0.15s',
  });

  const showSidebar = isDesktop || sidebarOpen;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-void)' }}>
      {/* Overlay for mobile */}
      {sidebarOpen && !isDesktop && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 99, backdropFilter: 'blur(2px)' }} />
      )}

      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0, background: 'var(--bg-deep)',
        borderRight: '1px solid rgba(34,197,94,0.06)',
        position: 'fixed', top: 0, bottom: 0, left: 0,
        display: 'flex', flexDirection: 'column', padding: '20px 0',
        overflowY: 'auto', zIndex: 100,
        transform: showSidebar ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.25s var(--ease-out)',
      }}>
        <div style={{ padding: '0 16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.03em' }}>⚡ Cleaen</span>
          {!isDesktop && <button onClick={() => setSidebarOpen(false)} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>}
        </div>

        <div style={{ padding: '0 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 8, padding: '0 4px' }}>Main</div>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} style={itemStyle(item.href)}>
              <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{item.icon}</span> {item.label}
            </Link>
          ))}
        </div>

        <div style={{ padding: '0 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 8, padding: '0 4px' }}>AI Assistant</div>
          <div onClick={() => { setAiOpen(true); setSidebarOpen(false); }} style={{ ...itemStyle('/ai'), cursor: 'pointer' }}>
            <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>🧠</span> Ask AI
            <span style={{ marginLeft: 'auto', background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 50 }}>Beta</span>
          </div>
        </div>

        <div style={{ padding: '0 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 8, padding: '0 4px' }}>Community</div>
          {COMMUNITY_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} style={itemStyle(item.href)}>
              <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{item.icon}</span> {item.label}
              {item.badge && <span style={{ marginLeft: 'auto', background: 'var(--green-primary)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 50 }}>{item.badge}</span>}
            </Link>
          ))}
        </div>

        <div style={{ padding: '0 16px', marginBottom: 'auto' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 8, padding: '0 4px' }}>Account</div>
          <Link href="/settings" style={itemStyle('/settings')}><span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>⚙️</span> Settings</Link>
          <div onClick={handleSignOut} style={{ ...itemStyle(''), cursor: 'pointer', color: 'var(--text-muted)' }}><span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>🚪</span> Sign Out</div>
        </div>

        {/* Score card */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 12, padding: 16, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Cleaen Score</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--green-primary)' }}>{score}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Great · Top 18%</div>
            <div style={{ height: 6, background: 'var(--bg-elevated)', borderRadius: 50, overflow: 'hidden', marginTop: 12 }}>
              <div style={{ height: '100%', width: `${score}%`, background: 'linear-gradient(90deg,var(--green-primary),var(--green-bright))', borderRadius: 50 }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, marginLeft: isDesktop ? 240 : 0, display: 'flex', flexDirection: 'column', minHeight: '100vh', transition: 'margin-left 0.25s' }}>
        {/* Top Nav */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 90, height: 64,
          display: 'flex', alignItems: 'center', padding: '0 20px',
          background: 'rgba(5,8,5,0.95)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(34,197,94,0.08)', gap: 12,
        }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ width: 40, height: 40, borderRadius: 'var(--r-md)', border: '1px solid rgba(34,197,94,0.15)', background: 'transparent', color: 'var(--text-primary)', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>☰</button>

          <Link href="/dashboard" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>⚡ Cleaen</span>
          </Link>

          {/* Mobile page title */}
          <div style={{ flex: 1, textAlign: 'center', display: isDesktop ? 'none' : 'block' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
              {pathname.replace('/', '') || 'dashboard'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: isDesktop ? 'auto' : 0 }}>
            <button onClick={() => setAiOpen(true)} style={{ width: 36, height: 36, borderRadius: 'var(--r-md)', border: '1px solid rgba(139,92,246,0.3)', background: 'rgba(139,92,246,0.1)', color: '#a78bfa', fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="AI Assistant">🧠</button>
            <button onClick={() => toast('Notifications', 'No new alerts right now.', 'info')} style={{ width: 36, height: 36, borderRadius: 'var(--r-md)', border: '1px solid rgba(34,197,94,0.15)', background: 'transparent', color: 'var(--text-muted)', fontSize: 16, cursor: 'pointer', position: 'relative' }}>
              🔔
              <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: 'var(--red)', borderRadius: '50%', border: '2px solid var(--bg-void)' }} />
            </button>
            <Link href="/settings" style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,var(--green-primary),var(--green-deep))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', textDecoration: 'none', flexShrink: 0 }}>
              {user?.avatar || 'EP'}
            </Link>
          </div>
        </nav>

        {/* Mobile bottom nav */}
        <div style={{ display: isDesktop ? 'none' : 'flex', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 88, background: 'rgba(8,15,8,0.97)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(34,197,94,0.1)', padding: '8px 0 calc(8px + env(safe-area-inset-bottom))' }}>
          {[...NAV_ITEMS, ...COMMUNITY_ITEMS].map((item) => (
            <Link key={item.href} href={item.href} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, textDecoration: 'none', padding: '4px 0' }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: isActive(item.href) ? 'var(--green-primary)' : 'var(--text-dim)' }}>{item.label.split(' ')[0]}</span>
              {isActive(item.href) && <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--green-primary)' }} />}
            </Link>
          ))}
        </div>

        <main style={{ flex: 1, padding: isDesktop ? 32 : '20px 16px', paddingBottom: isDesktop ? 32 : 100 }}>
          {children}
        </main>
      </div>

      {aiOpen && <AIChatModal onClose={() => setAiOpen(false)} />}
    </div>
  );
}

function AIChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState([
    { user: false, text: "Hi! I'm your AI energy assistant. Ask me about your energy patterns, savings opportunities, or device optimization." },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const { devices } = useStore();

  const suggestions = [
    'Why was my energy high yesterday?',
    'How can I reduce my bill?',
    'What are my peak usage times?',
    'Simulate off-peak washing',
  ];

  const generateResponse = (msg: string) => {
    const on = devices.filter((d) => d.on);
    const total = on.reduce((s, d) => s + d.usage, 0);
    const top = [...on].sort((a, b) => b.usage - a.usage)[0];
    const m = msg.toLowerCase();
    if (m.includes('high') || m.includes('spike'))
      return top ? `Your highest consumer is **${top.name}** at ${top.usage.toFixed(1)} kWh/hr. Shift it to after 10 PM to save ~12%.` : 'All devices are running efficiently! ✨';
    if (m.includes('reduce') || m.includes('save'))
      return `Top savings right now:\n\n1. **${top?.name || 'AC'}** → off-peak saves ~$${((top?.usage || 2) * 0.14 * 30 * 0.12).toFixed(2)}/month\n2. Enable Eco Mode → cuts lighting 30%\n3. Auto-schedule heavy loads after 10 PM`;
    if (m.includes('peak') || m.includes('when'))
      return `Your peak is **5–9 PM** when rates are highest.\n\n📊 Cheapest hours: **10 PM – 6 AM**\n\nShifting heavy loads saves 8–12%.`;
    return `I can help with:\n\n• Why energy spiked\n• Personalised savings\n• Peak usage times\n• Cost simulations\n• Carbon footprint\n\nJust ask!`;
  };

  const send = () => {
    if (!input.trim() || typing) return;
    const q = input.trim();
    setMessages((m) => [...m, { user: true, text: q }]);
    setInput('');
    setTyping(true);
    setTimeout(() => { setMessages((m) => [...m, { user: false, text: generateResponse(q) }]); setTyping(false); }, 900 + Math.random() * 700);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 800, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 480, height: '85vh', maxHeight: 700, background: 'var(--bg-surface)', borderRadius: '16px 16px 0 0', borderLeft: '1px solid rgba(139,92,246,0.2)', borderTop: '1px solid rgba(139,92,246,0.2)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(139,92,246,0.15)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🧠</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>AI Energy Assistant</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Powered by predictive optimization</div>
          </div>
          <button onClick={onClose} style={{ marginLeft: 'auto', width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, flexDirection: msg.user ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: msg.user ? 'var(--bg-elevated)' : 'linear-gradient(135deg,#8b5cf6,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{msg.user ? 'U' : '🧠'}</div>
              <div style={{ background: msg.user ? 'var(--green-dim)' : 'var(--bg-elevated)', border: msg.user ? '1px solid var(--green-border)' : 'none', padding: '10px 14px', borderRadius: 14, maxWidth: '80%', lineHeight: 1.6, fontSize: 14 }}>
                {msg.text.split('\n').map((line, j) => {
                  const parts = line.split(/\*\*([^*]+)\*\*/g);
                  return <p key={j} style={{ margin: '2px 0' }}>{parts.map((p, k) => k % 2 === 1 ? <strong key={k}>{p}</strong> : p)}</p>;
                })}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🧠</div>
              <div style={{ background: 'var(--bg-elevated)', padding: 12, borderRadius: 14, display: 'flex', gap: 4 }}>
                {[0,0.2,0.4].map((d,i) => <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)', animation: `typing 1.4s ${d}s infinite` }} />)}
              </div>
            </div>
          )}
        </div>
        <div style={{ padding: '0 12px 8px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {suggestions.map((s) => (
            <button key={s} onClick={() => setInput(s)} style={{ padding: '5px 12px', background: 'var(--bg-elevated)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 20, fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(139,92,246,0.1)', background: 'var(--bg-elevated)', display: 'flex', gap: 10 }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Ask about your energy..." style={{ flex: 1, padding: '10px 16px', background: 'var(--bg-card)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 24, color: 'var(--text-primary)', fontSize: 14, outline: 'none', fontFamily: 'var(--font-body)' }} />
          <button onClick={send} style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer' }}>➤</button>
        </div>
      </div>
    </div>
  );
}
