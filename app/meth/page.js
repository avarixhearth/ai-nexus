'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '../components/WalletProvider';
import { useToast } from '../components/ToastProvider';
import YieldCalculator from '../components/YieldCalculator';

const RISK_OPTIONS = ['Conservative', 'Moderate', 'Aggressive'];

export default function MethPage() {
  const { address } = useWallet();
  const { addToast } = useToast();
  const [methData, setMethData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [risk, setRisk] = useState('Moderate');
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [openGuide, setOpenGuide] = useState(null);

  useEffect(() => {
    if (!address) return;
    setLoading(true);
    fetch('/api/chain/meth', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address }),
    }).then(r => r.json()).then(d => {
      if (d.success) setMethData(d.data);
    }).catch(() => addToast('Failed to load mETH data', 'error'))
      .finally(() => setLoading(false));
  }, [address]);

  const runOptimizer = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/yield', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ riskTolerance: risk, amount: methData?.totalStaked, currentPosition: methData?.methBalance > 0 ? 'holding mETH' : 'none' }),
      });
      const data = await res.json();
      if (data.success) { setAiResult(data.result); addToast('AI strategy ready', 'success'); }
      else addToast(data.error || 'AI failed', 'error');
    } catch { addToast('AI optimizer failed', 'error'); }
    setAiLoading(false);
  };

  const GUIDES = [
    { q: 'What is mETH?', a: 'mETH is Mantle\'s liquid staking ETH derivative. When you stake ETH through mETH Protocol, you receive mETH which earns ~3.5% APY from Ethereum staking rewards while remaining liquid and usable in DeFi.' },
    { q: 'What is cmETH?', a: 'cmETH (Composable mETH) wraps mETH and adds additional yield from EigenLayer, Symbiotic, and Karak restaking protocols. It unlocks deeper DeFi composability across the Mantle ecosystem.' },
    { q: 'What are Powder Points?', a: 'Powder Points are loyalty rewards earned by participating in the mETH ecosystem. They accumulate based on your mETH/cmETH holdings and DeFi activity, and will convert to COOK governance tokens.' },
    { q: 'What is COOK?', a: 'COOK is the governance token of mETH Protocol. Powder Points will convert to COOK tokens, giving holders voting rights over the mETH ecosystem parameters and treasury.' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">mETH Navigator</h1>
        <p className="text-gray-500 text-sm mt-1">AI-powered yield optimization for the mETH ecosystem</p>
      </div>

      {/* mETH Positions */}
      {address && (
        <div className="grid grid-cols-4 gap-4 mb-8 fade-up">
          <div className="stat-card">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">mETH Balance</p>
            <p className="text-xl font-bold text-white font-mono">{loading ? '...' : methData?.methBalance || '0'}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">cmETH Balance</p>
            <p className="text-xl font-bold text-white font-mono">{loading ? '...' : methData?.cmethBalance || '0'}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Powder Points</p>
            <p className="text-xl font-bold text-nexus font-mono">{loading ? '...' : methData?.powderPoints?.toLocaleString() || '0'}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">COOK Estimate</p>
            <p className="text-xl font-bold text-accent font-mono">{loading ? '...' : methData?.cookEstimate || '0'}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-5 gap-6">
        {/* Left: AI Optimizer */}
        <div className="col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-white font-bold mb-4">AI Yield Optimizer</h3>
            <label className="label">Risk Tolerance</label>
            <div className="flex gap-2 mb-4">
              {RISK_OPTIONS.map((r) => (
                <button key={r} onClick={() => setRisk(r)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${risk === r ? 'bg-nexus/20 text-nexus border border-nexus/40' : 'bg-surface border border-surface-border text-gray-400 hover:text-white'}`}>
                  {r}
                </button>
              ))}
            </div>
            <button onClick={runOptimizer} disabled={aiLoading} className="w-full btn-nexus">
              {aiLoading ? 'Analyzing...' : '⟐ Get AI Recommendation'}
            </button>

            {aiResult && (
              <div className="mt-4 p-4 rounded-xl bg-nexus/5 border border-nexus/20 fade-up">
                <h4 className="text-nexus font-semibold text-sm mb-2">Recommended: {aiResult.recommendedStrategy || 'Custom'}</h4>
                <p className="text-gray-400 text-xs mb-3">{aiResult.reason}</p>
                {aiResult.expectedAPY && (
                  <div className="flex gap-3 mb-3">
                    <span className="badge badge-nexus">{aiResult.expectedAPY}% APY</span>
                    {aiResult.powderMultiplier && <span className="badge badge-accent">{aiResult.powderMultiplier}x Powder</span>}
                  </div>
                )}
                {aiResult.steps && (
                  <div className="space-y-1.5">
                    <p className="text-xs text-gray-500 font-semibold">Steps:</p>
                    {aiResult.steps.map((s, i) => (
                      <p key={i} className="text-xs text-gray-300 flex gap-2">
                        <span className="text-nexus">{i + 1}.</span> {s}
                      </p>
                    ))}
                  </div>
                )}
                {aiResult.risks && aiResult.risks.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-surface-border">
                    <p className="text-xs text-gray-500 font-semibold mb-1">Risks:</p>
                    {aiResult.risks.map((r, i) => (
                      <p key={i} className="text-xs text-warn/80">⚠ {r}</p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Beginner Guide */}
          <div className="card">
            <h3 className="text-white font-bold mb-3">Beginner Guide</h3>
            <div className="space-y-2">
              {GUIDES.map((g, i) => (
                <div key={i} className="border border-surface-border rounded-xl overflow-hidden">
                  <button onClick={() => setOpenGuide(openGuide === i ? null : i)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-surface-raised/50 transition-all">
                    <span className="text-sm text-white font-medium">{g.q}</span>
                    <span className="text-gray-500 text-xs">{openGuide === i ? '−' : '+'}</span>
                  </button>
                  {openGuide === i && (
                    <div className="px-4 pb-3 text-xs text-gray-400 leading-relaxed fade-in">{g.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Yield Calculator */}
        <div className="col-span-3">
          <YieldCalculator />
        </div>
      </div>
    </div>
  );
}
