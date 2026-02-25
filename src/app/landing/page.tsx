'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900, height: 64, display: 'flex', alignItems: 'center', padding: '0 20px', background: scrolled ? 'rgba(5,8,5,0.97)' : 'rgba(5,8,5,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(34,197,94,0.08)', transition: 'background 0.25s' }}>
      <div style={{ display: 'flex', alignItems: 'center', width: '100%', maxWidth: 1280, margin: '0 auto', gap: 16 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.03em' }}>⚡ Cleaen</span>
        {/* Desktop links */}
        <div className="landing-nav-links" style={{ display: 'flex', gap: 28, marginLeft: 24 }}>
          {['features','pricing','faq'].map((id) => (
            <span key={id} onClick={() => scrollTo(id)} style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-muted)', cursor: 'pointer', textTransform: 'capitalize' }}>{id}</span>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/login" style={{ padding: '7px 16px', borderRadius: 'var(--r-md)', fontSize: 14, fontWeight: 600, background: 'transparent', color: 'var(--text-primary)', border: '1px solid rgba(34,197,94,0.2)', textDecoration: 'none' }}>Sign In</Link>
          <Link href="/signup" style={{ padding: '7px 16px', borderRadius: 'var(--r-md)', fontSize: 14, fontWeight: 600, background: 'var(--green-primary)', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 16px rgba(34,197,94,0.35)' }}>Start Free</Link>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const counters = [
    { value: 34, suffix: '%', label: 'Bill reduction' },
    { value: 2.4, suffix: 'M', label: 'Homes monitored' },
    { value: 180, suffix: 'k', label: 'Tonnes CO₂ saved' },
    { value: 4.9, suffix: '★', label: 'Rating' },
  ];
  const [counts, setCounts] = useState(counters.map(() => 0));
  useEffect(() => {
    const timers = counters.map((c, i) => setInterval(() => { setCounts((prev) => { const next = [...prev]; next[i] = Math.min(next[i] + c.value / 60, c.value); return next; }); }, 16));
    setTimeout(() => timers.forEach(clearInterval), 1200);
    return () => timers.forEach(clearInterval);
  }, []);

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: 'calc(64px + 40px) 20px 80px' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(34,197,94,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(34,197,94,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,197,94,0.04) 1px,transparent 1px)', backgroundSize: '60px 60px', maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 0%,transparent 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 760, textAlign: 'center', width: '100%' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', background: 'var(--green-dim)', border: '1px solid var(--green-border)', borderRadius: 50, fontSize: 13, fontWeight: 600, color: 'var(--green-bright)', marginBottom: 24, animation: 'fadeUp 0.6s 0.1s both' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green-primary)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Now with AI-powered recommendations
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px,8vw,88px)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.04em', marginBottom: 24, animation: 'fadeUp 0.6s 0.2s both' }}>
          Your home<br />costs too much.<br />
          <span style={{ background: 'linear-gradient(135deg,var(--green-primary),var(--green-bright))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fix it today.</span>
        </h1>

        <p style={{ fontSize: 'clamp(16px,2.5vw,20px)', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: 540, margin: '0 auto 36px', fontWeight: 300, animation: 'fadeUp 0.6s 0.3s both' }}>
          Cleaen gives you clarity, control, and confidence to slash your energy bill without changing how you live.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12, animation: 'fadeUp 0.6s 0.4s both' }}>
          <Link href="/signup" style={{ padding: '16px 36px', borderRadius: 'var(--r-xl)', fontSize: 16, fontWeight: 700, background: 'var(--green-primary)', color: '#fff', textDecoration: 'none', boxShadow: '0 8px 32px rgba(34,197,94,0.45)', minWidth: 220, textAlign: 'center' }}>Cut My Energy Bill →</Link>
          <Link href="/login" style={{ padding: '16px 32px', borderRadius: 'var(--r-xl)', fontSize: 16, fontWeight: 700, background: 'transparent', color: 'var(--text-primary)', border: '1px solid rgba(34,197,94,0.2)', textDecoration: 'none' }}>Sign In</Link>
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-dim)', animation: 'fadeUp 0.6s 0.5s both' }}>✓ No credit card &nbsp;·&nbsp; ✓ 14-day free trial &nbsp;·&nbsp; ✓ Cancel anytime</p>

        <div className="grid-4" style={{ marginTop: 56, animation: 'fadeUp 0.6s 0.6s both' }}>
          {counters.map((c, i) => (
            <div key={c.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,3vw,32px)', fontWeight: 800, color: 'var(--green-bright)', lineHeight: 1 }}>
                {Number.isInteger(c.value) ? Math.round(counts[i]) : counts[i].toFixed(1)}{c.suffix}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarqueeBar() {
  const items = ['⭐ "Cut my bill by $180/month"','🌿 "Finally understand my energy"','⚡ "Dashboard is stunning and useful"','🏆 "Ranked #3 in my city after 2 months"','💰 "Paid for itself in the first week"'];
  return (
    <div style={{ background: 'var(--bg-elevated)', borderTop: '1px solid rgba(34,197,94,0.08)', borderBottom: '1px solid rgba(34,197,94,0.08)', padding: '14px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <div style={{ display: 'inline-flex', gap: 48, animation: 'marquee 24s linear infinite' }}>
        {[...items,...items].map((t, i) => <span key={i} style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t}</span>)}
      </div>
    </div>
  );
}

function FeaturesSection() {
  const features = [
    { icon: '⚡', title: 'Live Monitoring', desc: 'Second-by-second visibility into every device. Spot anomalies before they become expensive.' },
    { icon: '🧠', title: 'AI Recommendations', desc: 'Our model learns your patterns and surfaces precise, actionable suggestions daily.' },
    { icon: '🏆', title: 'Gamified Savings', desc: 'Challenges, streaks, and a live leaderboard turn saving energy into something fun.' },
    { icon: '📅', title: 'Smart Scheduling', desc: 'Shift heavy appliances to off-peak hours automatically. Run when electricity is cheapest.' },
    { icon: '🌿', title: 'Carbon Tracking', desc: 'See your real carbon footprint updated live. Offset with one tap.' },
    { icon: '📊', title: 'Deep Analytics', desc: 'Hourly, daily, monthly breakdowns. Compare against similar homes.' },
  ];
  return (
    <section id="features" className="section-pad" style={{ background: 'var(--bg-void)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-primary)', marginBottom: 12 }}>Platform Features</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 16 }}>Everything your energy has been missing</h2>
          <p style={{ fontSize: 'clamp(15px,2vw,18px)', color: 'var(--text-muted)', maxWidth: 480, margin: '0 auto', fontWeight: 300 }}>From real-time monitoring to AI-driven automation.</p>
        </div>
        <div className="grid-3 stagger">
          {features.map((f) => (
            <div key={f.title} style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 28, transition: 'all 0.25s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)'; e.currentTarget.style.boxShadow = 'var(--glow-sm)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ width: 52, height: 52, borderRadius: 'var(--r-lg)', background: 'var(--green-dim)', border: '1px solid var(--green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: 14 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const plans = [
    { name: 'Starter', m: 0, a: 0, desc: 'For households getting started.', features: ['5 smart devices','Daily usage reports','Basic analytics','Community challenges'], cta: 'Get Started Free', variant: 'ghost' },
    { name: 'Pro', m: 14, a: 11, desc: 'For households serious about efficiency.', features: ['Unlimited devices','Real-time monitoring','AI recommendations','Full analytics','API access'], cta: 'Start 14-Day Trial', variant: 'primary', popular: true },
    { name: 'Enterprise', m: 49, a: 39, desc: 'For property managers.', features: ['Multi-property support','Tenant dashboards','Custom reporting','SLA guarantee','24/7 support'], cta: 'Contact Sales', variant: 'outline' },
  ];
  return (
    <section id="pricing" className="section-pad" style={{ background: 'var(--bg-void)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-primary)', marginBottom: 12 }}>Simple Pricing</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 12 }}>Pay for what saves you money</h2>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', fontWeight: 300 }}>Every plan starts with a 14-day free trial.</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 20 }}>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Monthly</span>
            <div onClick={() => setAnnual(!annual)} style={{ width: 48, height: 26, borderRadius: 50, background: annual ? 'var(--green-primary)' : 'var(--bg-elevated)', border: '1px solid rgba(34,197,94,0.2)', cursor: 'pointer', position: 'relative', transition: 'all 0.25s' }}>
              <div style={{ position: 'absolute', top: 3, left: annual ? 'calc(100% - 21px)' : 3, width: 18, height: 18, borderRadius: '50%', background: annual ? '#fff' : 'var(--text-muted)', transition: 'all 0.25s' }} />
            </div>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Annual <span style={{ background: 'var(--green-dim)', color: 'var(--green-primary)', border: '1px solid var(--green-border)', padding: '2px 8px', borderRadius: 50, fontSize: 11, fontWeight: 700 }}>–20%</span></span>
          </div>
        </div>
        <div className="grid-3">
          {plans.map((p) => (
            <div key={p.name} style={{ background: p.popular ? 'linear-gradient(135deg,rgba(34,197,94,0.08),var(--bg-card))' : 'var(--bg-card)', border: p.popular ? '1px solid var(--green-primary)' : '1px solid rgba(34,197,94,0.1)', borderRadius: 'var(--r-2xl)', padding: 28, position: 'relative', boxShadow: p.popular ? 'var(--glow-sm)' : 'none' }}>
              {p.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', padding: '4px 14px', background: 'var(--green-primary)', color: '#fff', fontSize: 11, fontWeight: 700, borderRadius: 50, whiteSpace: 'nowrap' }}>Most Popular</div>}
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{p.name}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800, lineHeight: 1, margin: '10px 0', letterSpacing: '-0.03em' }}>${annual ? p.a : p.m}<span style={{ fontSize: 16, color: 'var(--text-muted)' }}>/mo</span></div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>{p.desc}</div>
              {p.features.map((f) => (<div key={f} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text-muted)', padding: '7px 0', borderBottom: '1px solid rgba(34,197,94,0.04)' }}><span style={{ color: 'var(--green-primary)' }}>✓</span>{f}</div>))}
              <Link href={p.cta === 'Contact Sales' ? '#' : '/signup'} style={{ display: 'block', width: '100%', marginTop: 20, padding: '11px', textAlign: 'center', borderRadius: 'var(--r-md)', fontSize: 14, fontWeight: 600, textDecoration: 'none', background: p.variant === 'primary' ? 'var(--green-primary)' : 'transparent', color: p.variant === 'primary' ? '#fff' : 'var(--text-primary)', border: p.variant === 'primary' ? 'none' : '1px solid rgba(34,197,94,0.2)' }}>{p.cta}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    { q: 'Do I need special hardware?', a: 'No. Cleaen works with any smart meter reading or manual input. Hardware integrations with Shelly, TP-Link, and Sonoff enhance the experience but are entirely optional.' },
    { q: 'How accurate is the energy data?', a: 'For hardware-connected devices, accuracy is within ±2%. For estimated readings, accuracy is typically 85–95% depending on device behaviour consistency.' },
    { q: 'Is my data secure and private?', a: 'Your data is encrypted end-to-end, stored in ISO 27001-certified infrastructure, and never sold. Export or delete your data anytime from Settings.' },
    { q: 'What happens after my free trial?', a: 'After 14 days, choose any plan or continue on the free Starter tier. No automatic charges. We send a reminder 3 days before your trial ends.' },
    { q: 'Does Cleaen work with solar panels?', a: 'Absolutely. Solar generation tracking, self-consumption analysis, and grid export monitoring are included in Pro and Enterprise plans.' },
  ];
  return (
    <section id="faq" className="section-pad" style={{ background: 'var(--bg-void)' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-primary)', marginBottom: 12 }}>FAQ</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4vw,52px)', fontWeight: 800, letterSpacing: '-0.03em' }}>Questions, answered</h2>
        </div>
        {faqs.map((f, i) => (
          <div key={i} style={{ borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
            <div onClick={() => setOpen(open === i ? null : i)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 0', cursor: 'pointer', fontSize: 15, fontWeight: 500, color: open === i ? 'var(--green-primary)' : 'var(--text-primary)' }}>
              <span style={{ paddingRight: 16 }}>{f.q}</span>
              <span style={{ fontSize: 20, color: 'var(--green-primary)', transition: 'transform 0.25s', transform: open === i ? 'rotate(45deg)' : 'none', flexShrink: 0 }}>+</span>
            </div>
            <div style={{ maxHeight: open === i ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.4s var(--ease-out)', color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, paddingBottom: open === i ? 18 : 0 }}>{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section-pad" style={{ background: 'linear-gradient(135deg,rgba(34,197,94,0.08) 0%,var(--bg-void) 100%)', borderTop: '1px solid rgba(34,197,94,0.1)', textAlign: 'center' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div style={{ fontSize: 52, marginBottom: 20 }}>⚡</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,44px)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 16 }}>Stop renting money to your utility.</h2>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', fontWeight: 300, marginBottom: 28 }}>The average Cleaen user saves $127 in their first month.</p>
        <Link href="/signup" style={{ display: 'inline-block', padding: '16px 48px', borderRadius: 'var(--r-xl)', background: 'var(--green-primary)', color: '#fff', fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 8px 32px rgba(34,197,94,0.45)' }}>Claim My Free Trial →</Link>
        <p style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 14 }}>No credit card, no commitment, takes 3 minutes</p>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer style={{ padding: '32px 20px', borderTop: '1px solid rgba(34,197,94,0.08)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>⚡ Cleaen</span>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {['Privacy','Terms','Support','Contact'].map((l) => (
            <span key={l} style={{ fontSize: 14, color: 'var(--text-muted)', cursor: 'pointer' }}>{l}</span>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>© 2026 Cleaen Technologies.</div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <LandingNav />
      <main>
        <HeroSection />
        <MarqueeBar />
        <FeaturesSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <LandingFooter />
    </>
  );
}
