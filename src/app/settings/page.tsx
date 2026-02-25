'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useStore } from '@/lib/store';
import { useToast } from '@/lib/toast';
import { useBreakpoint } from '@/hooks/useBreakpoint';

type Tab = 'profile'|'notifications'|'preferences'|'billing'|'security';

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <div onClick={onChange} style={{ width: 44, height: 24, borderRadius: 50, position: 'relative', cursor: 'pointer', background: checked ? 'var(--green-primary)' : 'var(--bg-elevated)', border: '1px solid rgba(34,197,94,0.2)', flexShrink: 0, transition: 'background 0.25s' }}>
      <div style={{ position: 'absolute', top: 2, width: 18, height: 18, borderRadius: '50%', transition: 'left 0.25s', left: checked ? 'calc(100% - 20px)' : 2, background: checked ? '#fff' : 'var(--text-muted)' }} />
    </div>
  );
}

const inp: React.CSSProperties = { width: '100%', padding: '11px 14px', background: 'var(--bg-elevated)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 'var(--r-md)', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' };
const lbl: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 7, display: 'block' };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', overflow: 'hidden', marginBottom: 16 }}>
      <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(34,197,94,0.06)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>{title}</div>
      {children}
    </div>
  );
}

function SRow({ label, desc, children }: { label: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{desc}</div>}
      </div>
      {children}
    </div>
  );
}

function ProfileTab() {
  const { user, setUser } = useStore();
  const { toast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || 'Lagos, NG');
  const [dirty, setDirty] = useState(false);
  const mark = () => setDirty(true);
  const save = () => { const av = name.split(' ').map((w:string)=>w[0]).join('').toUpperCase().slice(0,2)||'EP'; setUser({ name, email, avatar: av, points: user?.points||0, phone, location }); setDirty(false); toast('Saved!', '', 'success'); };

  return (
    <Section title="Profile Information">
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid rgba(34,197,94,0.06)', alignItems: 'center' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,var(--green-primary),var(--green-deep))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, fontFamily: 'var(--font-display)', color: '#fff', flexShrink: 0 }}>{user?.avatar||'EP'}</div>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{user?.name || 'Energy Pro'}</div>
            <button onClick={() => toast('Upload', 'File picker opening…', 'info')} style={{ padding: '6px 14px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, background: 'transparent', border: '1px solid rgba(34,197,94,0.2)', color: 'var(--text-primary)', cursor: 'pointer' }}>Upload Photo</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <div><label style={lbl}>First Name</label><input value={name.split(' ')[0]} onChange={(e) => { setName(`${e.target.value} ${name.split(' ').slice(1).join(' ')}`); mark(); }} style={inp} /></div>
          <div><label style={lbl}>Last Name</label><input value={name.split(' ').slice(1).join(' ')} onChange={(e) => { setName(`${name.split(' ')[0]} ${e.target.value}`); mark(); }} style={inp} /></div>
        </div>
        <div style={{ marginBottom: 14 }}><label style={lbl}>Email</label><input type="email" value={email} onChange={(e)=>{setEmail(e.target.value);mark();}} style={inp} /></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
          <div><label style={lbl}>Phone</label><input value={phone} onChange={(e)=>{setPhone(e.target.value);mark();}} style={inp} /></div>
          <div><label style={lbl}>Location</label><input value={location} onChange={(e)=>{setLocation(e.target.value);mark();}} style={inp} /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={()=>{setName(user?.name||'');setDirty(false);}} style={{ padding:'9px 18px',borderRadius:'var(--r-md)',fontSize:13,fontWeight:600,background:'transparent',border:'1px solid rgba(34,197,94,0.2)',color:'var(--text-muted)',cursor:'pointer' }}>Reset</button>
          <button onClick={save} disabled={!dirty} style={{ padding:'9px 22px',borderRadius:'var(--r-md)',fontSize:13,fontWeight:600,background:dirty?'var(--green-primary)':'rgba(34,197,94,0.3)',color:'#fff',border:'none',cursor:dirty?'pointer':'not-allowed' }}>Save</button>
        </div>
      </div>
    </Section>
  );
}

function NotificationsTab() {
  const { settings, updateSettings } = useStore();
  const { toast } = useToast();
  const n = settings.notifications;
  const [thresh, setThresh] = useState(settings.alerts?.threshold ?? 80);
  const rows: [string, string, keyof typeof n][] = [
    ['Email Summaries','Weekly reports to your inbox','email'],
    ['Push Notifications','Real-time in-app alerts','push'],
    ['Weekly Report','Full breakdown every Monday','weekly'],
    ['Live Alerts','Anomaly detection alerts','alerts'],
  ];
  return (
    <>
      <Section title="Notification Channels">
        {rows.map(([label, desc, key]) => (
          <SRow key={key} label={label} desc={desc}>
            <Toggle checked={n[key]} onChange={() => { updateSettings({ notifications: { ...n, [key]: !n[key] } }); toast(!n[key] ? 'Enabled' : 'Disabled', label, 'success'); }} />
          </SRow>
        ))}
      </Section>
      <Section title="Alert Settings">
        <SRow label="High Usage Alert" desc="Alert when a device exceeds 80% of its limit">
          <Toggle checked={settings.alerts?.highUsage ?? true} onChange={() => updateSettings({ alerts: { ...settings.alerts, highUsage: !settings.alerts?.highUsage } })} />
        </SRow>
        <div style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Usage Threshold Alert</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, color: 'var(--green-primary)' }}>{thresh}%</span>
          </div>
          <input type="range" min={50} max={100} step={5} value={thresh} onChange={(e) => { setThresh(+e.target.value); updateSettings({ alerts: { ...settings.alerts, threshold: +e.target.value } }); }} style={{ width: '100%', height: 6, appearance: 'none', background: 'var(--bg-elevated)', borderRadius: 50, cursor: 'pointer' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-dim)', marginTop: 4 }}><span>50%</span><span>75%</span><span>100%</span></div>
        </div>
      </Section>
    </>
  );
}

function PreferencesTab() {
  const { settings, updateSettings } = useStore();
  const p = settings.preferences;
  const pr = settings.privacy;
  return (
    <>
      <Section title="Display & Units">
        <SRow label="Eco Mode" desc="Optimize non-essential devices to minimize waste"><Toggle checked={p?.ecoMode??false} onChange={()=>updateSettings({preferences:{...p,ecoMode:!p?.ecoMode}})} /></SRow>
        <SRow label="Dark Mode" desc="Use dark theme (always on)"><Toggle checked={true} onChange={()=>{}} /></SRow>
        <SRow label="Energy Units" desc="Preferred unit">
          <select value={p?.units??'kwh'} onChange={(e)=>updateSettings({preferences:{...p,units:e.target.value}})} style={{ padding:'7px 12px',borderRadius:'var(--r-md)',background:'var(--bg-elevated)',border:'1px solid rgba(34,197,94,0.15)',color:'var(--text-primary)',fontSize:13,cursor:'pointer',outline:'none' }}>
            <option value="kwh">kWh</option><option value="mj">MJ</option><option value="btu">BTU</option>
          </select>
        </SRow>
        <SRow label="Currency" desc="Cost estimate currency">
          <select value={p?.currency??'USD'} onChange={(e)=>updateSettings({preferences:{...p,currency:e.target.value}})} style={{ padding:'7px 12px',borderRadius:'var(--r-md)',background:'var(--bg-elevated)',border:'1px solid rgba(34,197,94,0.15)',color:'var(--text-primary)',fontSize:13,cursor:'pointer',outline:'none' }}>
            <option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="NGN">NGN (₦)</option>
          </select>
        </SRow>
      </Section>
      <Section title="Privacy">
        <SRow label="Share Data for Research" desc="Anonymised data to improve recommendations"><Toggle checked={pr?.shareData??false} onChange={()=>updateSettings({privacy:{...pr,shareData:!pr?.shareData}})} /></SRow>
        <SRow label="Analytics" desc="Allow Cleaen to personalise your experience"><Toggle checked={pr?.analytics??true} onChange={()=>updateSettings({privacy:{...pr,analytics:!pr?.analytics}})} /></SRow>
      </Section>
    </>
  );
}

function BillingTab() {
  const { toast } = useToast();
  return (
    <>
      <Section title="Current Plan">
        <div style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', background: 'var(--green-dim)', border: '1px solid var(--green-border)', borderRadius: 'var(--r-lg)', marginBottom: 20, flexWrap: 'wrap' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--r-md)', background: 'var(--green-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: 'var(--green-primary)', fontSize: 15 }}>Pro Plan — Active</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Renews March 24, 2026 · $14/month</div>
            </div>
            <button onClick={() => toast('Cancellation', 'Confirmation email sent.', 'warning')} style={{ padding: '7px 14px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600, background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', color: 'var(--red)', cursor: 'pointer', whiteSpace: 'nowrap' }}>Cancel Plan</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12 }}>
            {[{name:'Starter',price:'$0',period:'forever',current:false},{name:'Pro',price:'$14',period:'/mo',current:true},{name:'Enterprise',price:'$49',period:'/mo',current:false}].map(pl=>(
              <div key={pl.name} style={{ padding:16,background:pl.current?'transparent':'var(--bg-elevated)',border:pl.current?'2px solid var(--green-primary)':'1px solid rgba(34,197,94,0.1)',borderRadius:'var(--r-xl)',position:'relative',textAlign:'center' }}>
                {pl.current&&<div style={{ position:'absolute',top:-10,left:'50%',transform:'translateX(-50%)',background:'var(--green-primary)',color:'#fff',fontSize:10,fontWeight:700,padding:'2px 10px',borderRadius:50,whiteSpace:'nowrap' }}>Current</div>}
                <div style={{ fontFamily:'var(--font-display)',fontWeight:800,fontSize:14 }}>{pl.name}</div>
                <div style={{ fontFamily:'var(--font-display)',fontSize:22,fontWeight:800,margin:'6px 0' }}>{pl.price}<span style={{ fontSize:11,color:'var(--text-muted)' }}>{pl.period}</span></div>
                {!pl.current&&<button onClick={()=>toast('Upgrade',`Switching to ${pl.name}…`,'info')} style={{ padding:'6px 12px',borderRadius:'var(--r-md)',fontSize:12,fontWeight:600,background:'var(--green-primary)',color:'#fff',border:'none',cursor:'pointer',width:'100%' }}>Switch</button>}
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section title="Billing History">
        {[{date:'Feb 24, 2026',amount:'$14.00'},{date:'Jan 24, 2026',amount:'$14.00'},{date:'Dec 24, 2025',amount:'$14.00'}].map(inv=>(
          <SRow key={inv.date} label={inv.date} desc="Pro Plan — Monthly">
            <div style={{ display:'flex',alignItems:'center',gap:10 }}>
              <span style={{ fontWeight:700 }}>{inv.amount}</span>
              <button onClick={()=>toast('Invoice','Downloading…','success')} style={{ padding:'5px 10px',borderRadius:'var(--r-sm)',fontSize:11,fontWeight:600,background:'transparent',border:'1px solid rgba(34,197,94,0.15)',color:'var(--text-muted)',cursor:'pointer' }}>PDF</button>
            </div>
          </SRow>
        ))}
      </Section>
    </>
  );
}

function SecurityTab() {
  const { toast } = useToast();
  const [cur, setCur] = useState(''); const [nxt, setNxt] = useState(''); const [cnf, setCnf] = useState('');
  const change = () => {
    if (!cur||!nxt||!cnf) { toast('Missing fields','','error'); return; }
    if (nxt !== cnf) { toast('Passwords don\'t match','','error'); return; }
    if (nxt.length < 8) { toast('Too short','Min 8 chars.','error'); return; }
    setCur(''); setNxt(''); setCnf('');
    toast('Password updated!','','success');
  };
  return (
    <>
      <Section title="Change Password">
        <div style={{ padding: 20 }}>
          <label style={lbl}>Current Password</label>
          <input type="password" value={cur} onChange={e=>setCur(e.target.value)} style={{ ...inp, marginBottom: 12 }} placeholder="Current password" />
          <label style={lbl}>New Password</label>
          <input type="password" value={nxt} onChange={e=>setNxt(e.target.value)} style={{ ...inp, marginBottom: 12 }} placeholder="New password" />
          <label style={lbl}>Confirm New Password</label>
          <input type="password" value={cnf} onChange={e=>setCnf(e.target.value)} style={{ ...inp, marginBottom: 18 }} placeholder="Confirm password" />
          <button onClick={change} style={{ padding:'10px 22px',borderRadius:'var(--r-md)',fontSize:14,fontWeight:600,background:'var(--green-primary)',color:'#fff',border:'none',cursor:'pointer' }}>Update Password</button>
        </div>
      </Section>
      <Section title="Two-Factor Authentication">
        <SRow label="Authenticator App" desc="Use Google Authenticator or Authy">
          <button onClick={()=>toast('2FA Setup','QR code generated.','info')} style={{ padding:'6px 14px',borderRadius:'var(--r-md)',fontSize:12,fontWeight:600,background:'var(--green-dim)',border:'1px solid var(--green-border)',color:'var(--green-primary)',cursor:'pointer' }}>Enable</button>
        </SRow>
      </Section>
      <Section title="Active Sessions">
        {[{icon:'💻',device:'Chrome on MacBook',loc:'Lagos, NG',status:'Current session'},{icon:'📱',device:'Safari on iPhone',loc:'Lagos, NG',status:'2 hours ago'},{icon:'🖥️',device:'Firefox on Windows',loc:'Abuja, NG',status:'3 days ago'}].map((s,i)=>(
          <div key={i} style={{ display:'flex',alignItems:'center',gap:10,padding:'14px 20px',borderBottom:'1px solid rgba(34,197,94,0.04)',flexWrap:'wrap' }}>
            <span style={{ fontSize:22,flexShrink:0 }}>{s.icon}</span>
            <div style={{ flex:1,minWidth:120 }}>
              <div style={{ fontSize:13,fontWeight:500 }}>{s.device}</div>
              <div style={{ fontSize:11,color:'var(--text-muted)',marginTop:2 }}>{s.loc} · {s.status}</div>
            </div>
            {s.status!=='Current session'
              ? <button onClick={()=>toast('Revoked',s.device,'success')} style={{ padding:'5px 12px',borderRadius:'var(--r-sm)',fontSize:12,fontWeight:600,background:'var(--red-dim)',border:'1px solid rgba(239,68,68,0.25)',color:'var(--red)',cursor:'pointer' }}>Revoke</button>
              : <span style={{ padding:'4px 10px',borderRadius:50,fontSize:11,fontWeight:600,background:'var(--green-dim)',color:'var(--green-primary)',border:'1px solid var(--green-border)' }}>Active</span>
            }
          </div>
        ))}
      </Section>
    </>
  );
}

export default function SettingsPage() {
  const { user, signOut } = useStore();
  const { toast } = useToast();
  const { isDesktop } = useBreakpoint();
  const [tab, setTab] = useState<Tab>('profile');
  const [showNav, setShowNav] = useState(false);

  const TABS: [Tab, string, string][] = [
    ['profile','👤','Profile'],['notifications','🔔','Notifications'],['preferences','⚙️','Preferences'],['billing','💳','Billing'],['security','🔒','Security'],
  ];

  return (
    <AppLayout>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,4vw,28px)', fontWeight: 800 }}>Settings</h1>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Manage your account, preferences, and security</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isDesktop ? '220px 1fr' : '1fr', gap: 20, alignItems: 'start' }}>
        {/* Settings nav — sidebar on desktop, chips on mobile */}
        <div>
          {isDesktop ? (
            <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 'var(--r-xl)', padding: 14 }}>
              <div style={{ textAlign: 'center', padding: '12px 0 18px', borderBottom: '1px solid rgba(34,197,94,0.06)', marginBottom: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,var(--green-primary),var(--green-deep))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-display)', color: '#fff', margin: '0 auto 10px' }}>{user?.avatar||'EP'}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{user?.name||'Energy Pro'}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{user?.email||'user@cleaen.app'}</div>
              </div>
              {TABS.map(([id,icon,label])=>(
                <button key={id} onClick={()=>setTab(id)} style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'9px 10px',borderRadius:'var(--r-md)',border:'none',cursor:'pointer',background:tab===id?'var(--green-dim)':'transparent',color:tab===id?'var(--green-primary)':'var(--text-muted)',fontFamily:'var(--font-body)',fontSize:13,fontWeight:500,marginBottom:3,textAlign:'left',borderLeft:tab===id?'3px solid var(--green-primary)':'3px solid transparent' }}>
                  <span style={{ fontSize:15 }}>{icon}</span>{label}
                </button>
              ))}
              <div style={{ borderTop:'1px solid rgba(34,197,94,0.06)',paddingTop:10,marginTop:8 }}>
                <button onClick={()=>{signOut();toast('Signed out','','info');}} style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'9px 10px',borderRadius:'var(--r-md)',border:'none',cursor:'pointer',background:'transparent',color:'var(--red)',fontFamily:'var(--font-body)',fontSize:13,textAlign:'left' }}>🚪 Sign Out</button>
              </div>
            </div>
          ) : (
            <div style={{ display:'flex',gap:8,overflowX:'auto',paddingBottom:4,marginBottom:0 }}>
              {TABS.map(([id,icon,label])=>(
                <button key={id} onClick={()=>setTab(id)} style={{ padding:'8px 14px',borderRadius:50,fontSize:12,fontWeight:600,cursor:'pointer',background:tab===id?'var(--green-dim)':'var(--bg-card)',color:tab===id?'var(--green-primary)':'var(--text-muted)',border:tab===id?'1px solid var(--green-primary)':'1px solid rgba(34,197,94,0.1)',whiteSpace:'nowrap',display:'flex',alignItems:'center',gap:6 }}>
                  <span>{icon}</span>{label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ minWidth: 0 }}>
          {tab === 'profile' && <ProfileTab />}
          {tab === 'notifications' && <NotificationsTab />}
          {tab === 'preferences' && <PreferencesTab />}
          {tab === 'billing' && <BillingTab />}
          {tab === 'security' && <SecurityTab />}
        </div>
      </div>
    </AppLayout>
  );
}
