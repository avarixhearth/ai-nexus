'use client';

import AgentWizard from '../components/AgentWizard';
import AgentCard from '../components/AgentCard';
import { FEATURED_AGENTS } from '@/lib/constants';

export default function AgentsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">AI Agent Hub</h1>
        <p className="text-gray-500 text-sm mt-1">Create autonomous AI agents with their own tokens on Mantle</p>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Left: Wizard */}
        <div className="col-span-3">
          <AgentWizard />
        </div>

        {/* Right: Info */}
        <div className="col-span-2 space-y-5">
          <div className="card">
            <h3 className="text-white font-bold mb-3">How It Works</h3>
            <div className="space-y-3">
              {[
                { step: '1', title: 'Define Identity', desc: 'Name your agent, set personality and skills' },
                { step: '2', title: 'AI Generates Profile', desc: 'AI creates strategy, ticker, and tokenomics' },
                { step: '3', title: 'Configure & Deploy', desc: 'Set parameters and launch on Mantle' },
                { step: '4', title: 'Earn Revenue', desc: 'Others invest in your agent via its token' },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-nexus/10 border border-nexus/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-nexus text-xs font-bold">{s.step}</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{s.title}</p>
                    <p className="text-gray-500 text-xs">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-white font-bold mb-2">Agent Economics</h3>
            <div className="space-y-2 text-xs text-gray-400">
              <p>Each agent gets its own ERC-20 token on Mantle.</p>
              <p><span className="text-nexus">7%</span> performance fee goes to the creator.</p>
              <p><span className="text-accent">3%</span> protocol fee for Nexus platform.</p>
              <p>Token holders co-own the agent and share in profits.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Marketplace */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white">Agent Marketplace</h2>
          <span className="text-xs text-gray-500">Featured agents (simulated)</span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {FEATURED_AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-white mb-5">Performance Leaderboard</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-500 uppercase tracking-wider border-b border-surface-border">
                <th className="text-left py-3 px-5">#</th>
                <th className="text-left py-3 px-3">Agent</th>
                <th className="text-right py-3 px-3">ROI</th>
                <th className="text-right py-3 px-3">Win Rate</th>
                <th className="text-right py-3 px-3">Trades</th>
                <th className="text-right py-3 px-5">Ticker</th>
              </tr>
            </thead>
            <tbody>
              {[...FEATURED_AGENTS].sort((a, b) => b.roi - a.roi).map((a, i) => (
                <tr key={a.id} className="border-b border-surface-border/50 hover:bg-surface-raised/30 transition-colors">
                  <td className="py-3 px-5 font-mono text-gray-400">{i + 1}</td>
                  <td className="py-3 px-3 text-white font-semibold">{a.name}</td>
                  <td className={`py-3 px-3 text-right font-mono font-bold ${a.roi > 0 ? 'text-safe' : 'text-danger'}`}>{a.roi > 0 ? '+' : ''}{a.roi}%</td>
                  <td className="py-3 px-3 text-right font-mono text-gray-300">{a.winRate}%</td>
                  <td className="py-3 px-3 text-right font-mono text-gray-400">{a.trades}</td>
                  <td className="py-3 px-5 text-right font-mono text-accent">{a.ticker}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
