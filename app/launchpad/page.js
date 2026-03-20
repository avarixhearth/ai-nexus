'use client';

import TokenWizard from '../components/TokenWizard';
import { TRENDING_TOKENS } from '@/lib/constants';

export default function LaunchpadPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Token Launchpad</h1>
        <p className="text-gray-500 text-sm mt-1">Launch tokens on Mantle with AI-generated tokenomics</p>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Left: Wizard */}
        <div className="col-span-3">
          <TokenWizard />
        </div>

        {/* Right: Trending */}
        <div className="col-span-2 space-y-5">
          <div className="card">
            <h3 className="text-white font-bold mb-4">Trending on Mantle</h3>
            <div className="space-y-3">
              {TRENDING_TOKENS.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-surface border border-surface-border hover:border-nexus/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-nexus/10 flex items-center justify-center text-nexus font-bold text-xs">
                      {t.symbol.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{t.name}</p>
                      <p className="text-gray-500 text-xs font-mono">${t.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm font-mono">{t.price}</p>
                    <p className={`text-xs font-semibold ${t.change.startsWith('+') ? 'text-safe' : 'text-danger'}`}>{t.change}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-white font-bold mb-3">Why Launch on Mantle?</h3>
            <div className="space-y-2">
              {[
                { icon: '⚡', text: 'Gas < $0.01 per transaction' },
                { icon: '🔒', text: 'Auto-locked LP for safety' },
                { icon: '🤖', text: 'AI-optimized tokenomics' },
                { icon: '📈', text: 'Bonding curve fair pricing' },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span>{f.icon}</span>
                  <span className="text-gray-400 text-xs">{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
