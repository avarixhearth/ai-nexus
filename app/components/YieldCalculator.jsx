'use client';

import { useState } from 'react';
import { METH_DATA } from '@/lib/constants';

export default function YieldCalculator() {
  const [amount, setAmount] = useState('1');
  const amtNum = parseFloat(amount) || 0;

  return (
    <div className="card">
      <h3 className="text-white font-bold mb-4">Yield Comparison Calculator</h3>
      <div className="mb-5">
        <label className="label">Amount (ETH equivalent)</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="input-field" placeholder="1.0" step="0.1" min="0" />
      </div>

      <div className="space-y-3">
        {METH_DATA.strategies.map((s) => {
          const monthlyYield = ((amtNum * s.apy) / 100 / 12).toFixed(4);
          const yearlyYield = ((amtNum * s.apy) / 100).toFixed(4);
          const barWidth = Math.min((s.apy / 15) * 100, 100);
          return (
            <div key={s.id} className="p-4 rounded-xl bg-surface border border-surface-border hover:border-nexus/20 transition-all">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-white text-sm font-semibold">{s.name}</span>
                  <span className={`ml-2 badge text-[10px] ${s.risk === 'Low' ? 'badge-safe' : s.risk === 'Medium' ? 'badge-warn' : 'badge-danger'}`}>
                    {s.risk}
                  </span>
                </div>
                <span className="text-nexus font-bold text-sm">{s.apy}% APY</span>
              </div>
              <div className="progress-bar mb-2">
                <div className="progress-bar-fill" style={{ width: `${barWidth}%` }} />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{s.desc}</span>
                <div className="text-right">
                  <span className="text-gray-400">{monthlyYield} ETH/mo</span>
                  <span className="text-gray-600 mx-1">·</span>
                  <span className="text-nexus">{yearlyYield} ETH/yr</span>
                </div>
              </div>
              <div className="mt-1 text-[10px] text-gray-600">
                Powder: {s.powder}x multiplier
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
