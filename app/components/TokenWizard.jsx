'use client';

import { useState } from 'react';
import { useToast } from './ToastProvider';

const STEPS = ['Token Info', 'AI Tokenomics', 'Preview', 'Deploy'];
const TOKEN_TYPES = ['Meme / Community', 'Utility', 'Governance', 'DeFi'];

export default function TokenWizard() {
  const { addToast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', symbol: '', description: '', tokenType: 'Meme / Community' });
  const [aiResult, setAiResult] = useState(null);
  const [deployed, setDeployed] = useState(false);

  const generateTokenomics = async () => {
    if (!form.name || !form.symbol) { addToast('Name and symbol required', 'warning'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/ai/tokenomics', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) { setAiResult(data.result); setStep(1); addToast('Tokenomics generated', 'success'); }
      else addToast(data.error || 'Generation failed', 'error');
    } catch { addToast('Failed to generate', 'error'); }
    setLoading(false);
  };

  const deploy = () => {
    setDeployed(true);
    setStep(3);
    addToast(`${form.symbol} deployed on Mantle!`, 'success');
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

      {/* Step 0: Info */}
      {step === 0 && (
        <div className="space-y-4 fade-up">
          <div>
            <label className="label">Token Name</label>
            <input className="input-field" placeholder="MantlePepe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Symbol</label>
            <input className="input-field" placeholder="MPEPE" value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value.toUpperCase() })} maxLength={8} />
          </div>
          <div>
            <label className="label">Description (optional)</label>
            <textarea className="textarea-field" rows={3} placeholder="Describe your token concept..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="label">Token Type</label>
            <div className="grid grid-cols-2 gap-2">
              {TOKEN_TYPES.map((t) => (
                <button key={t} onClick={() => setForm({ ...form, tokenType: t })}
                  className={`py-2 rounded-xl text-xs font-medium transition-all ${form.tokenType === t ? 'bg-nexus/20 text-nexus border border-nexus/40' : 'bg-surface border border-surface-border text-gray-400'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button onClick={generateTokenomics} disabled={loading} className="w-full btn-nexus mt-2">
            {loading ? 'AI Generating...' : '◈ Generate Tokenomics'}
          </button>
        </div>
      )}

      {/* Step 1: AI Result */}
      {step === 1 && aiResult && (
        <div className="space-y-4 fade-up">
          <h3 className="text-white font-bold">AI-Generated Tokenomics</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Total Supply</p>
              <p className="text-white font-bold font-mono">{parseInt(aiResult.totalSupply || 0).toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-xl bg-surface border border-surface-border">
              <p className="text-xs text-gray-500">Initial Price</p>
              <p className="text-nexus font-bold font-mono">{aiResult.initialPrice || '0.001'} MNT</p>
            </div>
          </div>
          {aiResult.distribution && (
            <div>
              <p className="label">Distribution</p>
              <div className="space-y-1.5">
                {Object.entries(aiResult.distribution).map(([k, v]) => (
                  <div key={k} className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-24 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                    <div className="flex-1 h-2 rounded-full bg-surface-border overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-nexus to-accent" style={{ width: `${v}%` }} />
                    </div>
                    <span className="text-xs text-white font-mono w-10 text-right">{v}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {aiResult.recommendation && (
            <p className="text-xs text-gray-400 leading-relaxed p-3 rounded-xl bg-nexus/5 border border-nexus/10">{aiResult.recommendation}</p>
          )}
          <div className="flex gap-3">
            <button onClick={() => setStep(0)} className="flex-1 btn-outline">Back</button>
            <button onClick={() => setStep(2)} className="flex-1 btn-nexus">Preview →</button>
          </div>
        </div>
      )}

      {/* Step 2: Preview */}
      {step === 2 && (
        <div className="space-y-4 fade-up">
          <h3 className="text-white font-bold">Token Preview</h3>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-nexus/5 to-accent/5 border border-nexus/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-nexus/20 flex items-center justify-center text-nexus font-bold text-lg">
                {form.symbol?.charAt(0) || '?'}
              </div>
              <div>
                <h4 className="text-white font-bold">{form.name || 'Token'}</h4>
                <p className="text-nexus text-sm font-mono">${form.symbol || 'TKN'}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-3">{form.description || 'No description'}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-surface/50">
                <p className="text-[10px] text-gray-500">Supply</p>
                <p className="text-white text-xs font-mono">{parseInt(aiResult?.totalSupply || 0).toLocaleString()}</p>
              </div>
              <div className="p-2 rounded-lg bg-surface/50">
                <p className="text-[10px] text-gray-500">Price</p>
                <p className="text-nexus text-xs font-mono">{aiResult?.initialPrice || '0.001'}</p>
              </div>
              <div className="p-2 rounded-lg bg-surface/50">
                <p className="text-[10px] text-gray-500">Chain</p>
                <p className="text-white text-xs">Mantle</p>
              </div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-warn/5 border border-warn/20">
            <p className="text-xs text-warn">This is a simulated deployment for demonstration purposes.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 btn-outline">Back</button>
            <button onClick={deploy} className="flex-1 btn-nexus">Deploy on Mantle</button>
          </div>
        </div>
      )}

      {/* Step 3: Deployed */}
      {step === 3 && deployed && (
        <div className="text-center py-8 fade-up">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-white font-bold text-xl mb-2">{form.name} Deployed!</h3>
          <p className="text-gray-400 text-sm mb-4">${form.symbol} is now live on Mantle Network</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-nexus/10 border border-nexus/20">
            <span className="text-xs text-gray-400 font-mono">0x{Math.random().toString(16).slice(2, 10)}...{Math.random().toString(16).slice(2, 6)}</span>
          </div>
          <div className="mt-6">
            <button onClick={() => { setStep(0); setForm({ name: '', symbol: '', description: '', tokenType: 'Meme / Community' }); setAiResult(null); setDeployed(false); }} className="btn-ghost">
              Launch Another Token
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
