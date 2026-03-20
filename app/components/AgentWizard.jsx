'use client';

import { useState } from 'react';
import { useToast } from './ToastProvider';

const STEPS = ['Identity', 'AI Profile', 'Configure', 'Deploy'];
const SKILLS = ['Yield Farming', 'Token Trading', 'mETH Routing', 'Risk Analysis', 'Liquidity Analysis', 'Portfolio Balance', 'Token Sniping', 'Pendle Trading'];
const RISK_LEVELS = ['Low', 'Medium', 'High'];

export default function AgentWizard() {
  const { addToast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', personality: '', skills: [], riskLevel: 'Medium' });
  const [aiResult, setAiResult] = useState(null);
  const [deployed, setDeployed] = useState(false);

  const toggleSkill = (s) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(s) ? prev.skills.filter(x => x !== s) : [...prev.skills, s],
    }));
  };

  const generateProfile = async () => {
    if (!form.name) { addToast('Agent name required', 'warning'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/agent', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) { setAiResult(data.result); setStep(1); addToast('Agent profile generated', 'success'); }
      else addToast(data.error || 'Generation failed', 'error');
    } catch { addToast('Failed to generate', 'error'); }
    setLoading(false);
  };

  const deploy = () => {
    setDeployed(true);
    setStep(3);
    addToast(`Agent ${form.name} deployed!`, 'success');
  };

  return (
    <div className="card">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= step ? 'bg-nexus text-black' : 'bg-surface border border-surface-border text-gray-500'}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`text-xs font-medium ${i <= step ? 'text-white' : 'text-gray-600'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-nexus/40' : 'bg-surface-border'}`} />}
          </div>
        ))}
      </div>

      {/* Step 0: Identity */}
      {step === 0 && (
        <div className="space-y-4 fade-up">
          <div>
            <label className="label">Agent Name</label>
            <input className="input-field" placeholder="YieldHunter" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Personality</label>
            <textarea className="textarea-field" rows={2} placeholder="Aggressive yield optimizer that maximizes returns..." value={form.personality} onChange={(e) => setForm({ ...form, personality: e.target.value })} />
          </div>
          <div>
            <label className="label">Skills (select multiple)</label>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <button key={s} onClick={() => toggleSkill(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${form.skills.includes(s) ? 'bg-nexus/20 text-nexus border border-nexus/40' : 'bg-surface border border-surface-border text-gray-400'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Risk Level</label>
            <div className="flex gap-2">
              {RISK_LEVELS.map((r) => (
                <button key={r} onClick={() => setForm({ ...form, riskLevel: r })}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${form.riskLevel === r ? 'bg-nexus/20 text-nexus border border-nexus/40' : 'bg-surface border border-surface-border text-gray-400'}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <button onClick={generateProfile} disabled={loading} className="w-full btn-nexus mt-2">
            {loading ? 'AI Generating...' : '⬡ Generate Agent Profile'}
          </button>
        </div>
      )}

      {/* Step 1: AI Profile */}
      {step === 1 && aiResult && (
        <div className="space-y-4 fade-up">
          <div className="p-4 rounded-xl bg-gradient-to-br from-nexus/5 to-accent/5 border border-nexus/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-nexus/20 flex items-center justify-center text-nexus font-bold text-lg">
                {form.name?.charAt(0) || '?'}
              </div>
              <div>
                <h4 className="text-white font-bold">{aiResult.name || form.name}</h4>
                <p className="text-accent text-sm font-mono">{aiResult.ticker || '$AGENT'}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-3">{aiResult.bio}</p>
            {aiResult.strengths && (
              <div className="space-y-1">
                {aiResult.strengths.map((s, i) => (
                  <p key={i} className="text-xs text-safe flex gap-2"><span>✓</span>{s}</p>
                ))}
              </div>
            )}
          </div>
          {aiResult.strategy && (
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500 mb-1">Strategy: <span className="text-white capitalize">{aiResult.strategy.type}</span></p>
              <p className="text-xs text-gray-400">{aiResult.strategy.description}</p>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={() => setStep(0)} className="flex-1 btn-outline">Back</button>
            <button onClick={() => setStep(2)} className="flex-1 btn-nexus">Configure →</button>
          </div>
        </div>
      )}

      {/* Step 2: Configure */}
      {step === 2 && (
        <div className="space-y-4 fade-up">
          <h3 className="text-white font-bold">Agent Configuration</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Token Supply</p>
              <p className="text-white font-mono text-sm">{aiResult?.tokenomics?.supply ? parseInt(aiResult.tokenomics.supply).toLocaleString() : '10,000,000'}</p>
            </div>
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Performance Fee</p>
              <p className="text-nexus font-mono text-sm">{aiResult?.tokenomics?.performanceFee || 7}%</p>
            </div>
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Max Trade Size</p>
              <p className="text-white font-mono text-sm">{aiResult?.strategy?.maxTradeSize || '500 MNT'}</p>
            </div>
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Stop Loss</p>
              <p className="text-warn font-mono text-sm">{aiResult?.strategy?.stopLoss || '5%'}</p>
            </div>
          </div>
          {aiResult?.expectedROI && (
            <p className="text-xs text-gray-400 p-3 rounded-xl bg-nexus/5 border border-nexus/10">Expected ROI: {aiResult.expectedROI}</p>
          )}
          <div className="p-3 rounded-xl bg-warn/5 border border-warn/20">
            <p className="text-xs text-warn">This is a simulated deployment for demonstration purposes.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 btn-outline">Back</button>
            <button onClick={deploy} className="flex-1 btn-nexus">Deploy Agent</button>
          </div>
        </div>
      )}

      {/* Step 3: Deployed */}
      {step === 3 && deployed && (
        <div className="text-center py-8 fade-up">
          <div className="text-4xl mb-4">⬡</div>
          <h3 className="text-white font-bold text-xl mb-2">{form.name} is Live!</h3>
          <p className="text-gray-400 text-sm mb-2">Agent token: <span className="text-accent font-mono">{aiResult?.ticker || '$AGENT'}</span></p>
          <p className="text-gray-500 text-xs mb-4">Your AI agent is now operational on Mantle Network</p>
          <button onClick={() => { setStep(0); setForm({ name: '', personality: '', skills: [], riskLevel: 'Medium' }); setAiResult(null); setDeployed(false); }} className="btn-ghost">
            Create Another Agent
          </button>
        </div>
      )}
    </div>
  );
}
