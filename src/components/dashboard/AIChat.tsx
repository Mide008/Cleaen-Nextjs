'use client';
import { useState, useRef, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import { useAppStore } from '@/store';

interface Message { role: 'ai' | 'user'; text: string; }

const suggestions = [
  'Why was my energy high yesterday?',
  'How can I reduce my bill?',
  'What are my peak usage times?',
  'Simulate moving washing to off-peak',
];

function generateResponse(msg: string, devices: any[]): string {
  const q = msg.toLowerCase();
  const on = devices.filter((d) => d.on);
  const total = on.reduce((s: number, d: any) => s + d.usage, 0);
  const heavy = on.sort((a: any, b: any) => b.usage - a.usage).slice(0, 3);

  if (q.includes('high') || q.includes('yesterday') || q.includes('spike')) {
    const top = heavy[0];
    if (!top) return 'Your energy usage is currently low. All devices are operating efficiently! ✨';
    return `Your energy spiked primarily due to your **${top.name}**, consuming ${top.usage.toFixed(1)} kWh/hr.\n\n💡 **Quick Win**: Shift ${top.name} usage to after 10 PM to save ~12–15% on that portion of your bill.`;
  }
  if (q.includes('reduce') || q.includes('save') || q.includes('lower')) {
    const savings = heavy.map((d: any) => `${d.name}: $${(d.usage * 0.14 * 0.12 * 30).toFixed(2)}/mo`);
    return `Here are your top savings opportunities:\n\n${savings.map((s: string, i: number) => `${i + 1}. Move ${s} to off-peak hours`).join('\n')}\n\n🎯 **Priority**: Shift your highest-consumption device to 10 PM–6 AM when electricity is cheapest.`;
  }
  if (q.includes('peak') || q.includes('when')) {
    return `Your peak consumption typically occurs between **5 PM – 9 PM**.\n\n📊 **Your Pattern**:\n• Morning 6–9 AM: Moderate\n• Midday: Low\n• Evening 5–9 PM: **PEAK** ⚡\n• Night 9 PM–6 AM: Lowest (cheapest rates)\n\n💰 Move heavy appliances to after 10 PM to save 8–12%.`;
  }
  if (q.includes('simulate') || q.includes('what if') || q.includes('move') || q.includes('off-peak')) {
    const device = heavy[0];
    if (!device) return 'No high-usage devices active right now.';
    const daily = (device.usage * 0.14 - device.usage * 0.12).toFixed(2);
    const monthly = (parseFloat(daily) * 30).toFixed(2);
    return `**Scenario: Moving ${device.name} to off-peak**\n\nCurrent cost: $${(device.usage * 0.14).toFixed(2)}/day\nOff-peak cost: $${(device.usage * 0.12).toFixed(2)}/day\n\n💵 **Savings**:\n• Daily: $${daily}\n• Monthly: $${monthly}\n• Annual: $${(parseFloat(monthly) * 12).toFixed(0)}\n\n✅ Set a smart schedule at 10:30 PM to automate this.`;
  }
  if (q.includes('carbon') || q.includes('co2')) {
    const carbon = (total * 0.45).toFixed(1);
    return `**Carbon Footprint Analysis**\n\nCurrent usage: ${total.toFixed(1)} kWh/hr\nCarbon generated: ~${carbon} kg CO₂/day\n\n🌱 **Reduction plan**:\n• Shift to off-peak hours: -15% carbon\n• Reduce standby: -8% carbon\n• Optimize heating/cooling: -12% carbon\n\nTotal potential reduction: **~35%** (${(parseFloat(carbon) * 0.35).toFixed(1)} kg CO₂/day).`;
  }
  return `I can help you with:\n\n• Why your energy was high on specific days\n• Finding savings opportunities\n• Explaining peak usage times\n• Simulating cost scenarios\n• Carbon footprint analysis\n• Device-specific recommendations\n\n💡 **Quick Tip**: Your top 3 devices account for ${total > 0 ? ((heavy.slice(0,3).reduce((s:number,d:any)=>s+d.usage,0)/total)*100).toFixed(0) : 0}% of total usage. Focus here for maximum impact.`;
}

export default function AIChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hi! I'm your AI energy assistant. I can help you understand your energy patterns, find savings, and optimize usage. What would you like to know?" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const devices = useAppStore((s) => s.devices);

  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const response = generateResponse(text, devices);
      setTyping(false);
      setMessages((m) => [...m, { role: 'ai', text: response }]);
    }, 800 + Math.random() * 700);
  };

  const formatText = (text: string) =>
    text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');

  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-panel" style={{ width: 'min(500px,100vw)', height: 'min(700px,90vh)', display: 'flex', flexDirection: 'column', margin: 'auto 0 0 auto' }}>
        <div className="modal-header" style={{ background: 'linear-gradient(135deg,rgba(139,92,246,0.1),rgba(167,139,250,0.05))', borderBottom: '1px solid rgba(139,92,246,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🧠</div>
            <div>
              <div className="modal-title" style={{ margin: 0 }}>AI Energy Assistant</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Powered by predictive optimization</div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div ref={messagesRef} style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((m, i) => (
            <div key={i} className={`ai-message ${m.role === 'user' ? 'user' : ''}`}>
              <div className="ai-avatar">{m.role === 'ai' ? '🧠' : '👤'}</div>
              <div className="ai-bubble" dangerouslySetInnerHTML={{ __html: formatText(m.text) }} />
            </div>
          ))}
          {typing && (
            <div className="ai-message">
              <div className="ai-avatar">🧠</div>
              <div className="ai-bubble">
                <div className="ai-typing"><span /><span /><span /></div>
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(139,92,246,0.1)', background: 'var(--bg-elevated)' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            {suggestions.map((s) => (
              <button key={s} onClick={() => send(s)} style={{ padding: '6px 12px', background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 99, fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 150ms' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--green-border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.15)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >{s}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send(input); }}
              placeholder="Ask about your energy usage..."
              className="form-input"
              style={{ flex: 1, borderRadius: 24, paddingLeft: 16, borderColor: 'rgba(139,92,246,0.2)' }}
            />
            <button onClick={() => send(input)} className="btn btn-primary" style={{ background: 'linear-gradient(135deg,#8b5cf6,#a78bfa)', padding: '10px 20px', borderRadius: 12 }}>
              Send ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
