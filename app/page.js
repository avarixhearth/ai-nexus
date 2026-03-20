'use client';

import Link from 'next/link';
import { useWallet } from './components/WalletProvider';
import { useState, useEffect } from 'react';

const MODULES = [
  {
    href: '/meth', icon: '⟐', title: 'mETH Navigator',
    desc: 'AI-powered yield optimization for mETH, cmETH, Pendle, and the entire Mantle staking ecosystem.',
    stats: '6 Strategies', tag: 'Yield',
  },
  {
    href: '/launchpad', icon: '◈', title: 'Token Launchpad',
    desc: 'Launch tokens on Mantle in 30 seconds. AI generates tokenomics, bonding curve pricing, auto-locked LP.',
    stats: '<$0.01 Gas', tag: 'Launch',
  },
  {
    href: '/agents', icon: '⬡', title: 'AI Agent Hub',
    desc: 'Create autonomous AI agents with their own tokens. Configure skills, trade strategies, and earn revenue.',
    stats: 'Marketplace', tag: 'Agents',
  },
];

const FEATURES = [
  { title: 'AI-Powered', desc: 'OpenAI GPT-4o analyzes, recommends, and generates for you' },
  { title: 'Mantle Native', desc: 'Built for MNT gas, mETH staking, and Mantle DeFi protocols' },
  { title: 'Ultra-Low Cost', desc: 'Every action costs <$0.01 in gas on Mantle L2' },
  { title: 'All-in-One', desc: 'Yield, launching, and agents unified in a single platform' },
];

export default function HomePage() {
  const { address, connect } = useWallet();
  const [mntBalance, setMntBalance] = useState(null);

  useEffect(() => {
    if (!address) return;
    fetch('/api/chain/balance', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address }),
    }).then(r => r.json()).then(d => {
      if (d.success) setMntBalance(d.mntBalance);
    }).catch(() => {});
  }, [address]);

  if (!address) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="text-center py-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-nexus/10 border border-nexus/20 text-nexus text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-nexus pulse-ring" />
            Mantle Network
          </div>
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-5">
            The AI command center
            <br />
            <span className="bg-gradient-to-r from-nexus to-accent bg-clip-text text-transparent">for Mantle.</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Navigate mETH yields, launch tokens, and deploy AI agents — all from one unified platform on Mantle Network.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => connect && connect()} className="btn-nexus text-base px-8 py-4">
              Connect Wallet
            </button>
            <Link href="/chat" className="btn-ghost text-base px-8 py-4">
              Try AI Chat
            </Link>
          </div>
        </section>

        {/* Module Cards */}
        <div className="grid grid-cols-3 gap-5 mt-8">
          {MODULES.map((m) => (
            <Link key={m.href} href={m.href} className="card group hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{m.icon}</span>
                <span className="nav-badge">{m.tag}</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-nexus transition-colors">{m.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{m.desc}</p>
              <div className="flex items-center justify-between pt-3 border-t border-surface-border">
                <span className="text-xs text-gray-600">{m.stats}</span>
                <span className="text-xs text-nexus group-hover:translate-x-1 transition-transform">Explore →</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-4 gap-4 mt-16">
          {FEATURES.map((f, i) => (
            <div key={i} className="text-center p-5">
              <div className="w-10 h-10 rounded-xl bg-nexus/10 border border-nexus/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-nexus text-sm font-bold">{i + 1}</span>
              </div>
              <h4 className="text-white font-semibold text-sm mb-1">{f.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 py-8 border-t border-surface-border">
          <p className="text-xs text-gray-600">
            Powered by OpenAI + Mantle Network — Built for the Mantle Squad Bounty
          </p>
        </div>
      </div>
    );
  }

  // Connected Dashboard
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 fade-up">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome to Mantle AI Nexus</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="stat-card">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">MNT Balance</p>
          <p className="text-xl font-bold text-white font-mono">{mntBalance ? parseFloat(mntBalance).toFixed(4) : '—'}</p>
          <p className="text-[10px] text-gray-600 mt-1">Gas Token</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">mETH Position</p>
          <p className="text-xl font-bold text-white font-mono">—</p>
          <p className="text-[10px] text-nexus mt-1">Connect to view</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Tokens Launched</p>
          <p className="text-xl font-bold text-white">0</p>
          <p className="text-[10px] text-gray-600 mt-1">On Mantle</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">AI Agents</p>
          <p className="text-xl font-bold text-white">0</p>
          <p className="text-[10px] text-gray-600 mt-1">Created</p>
        </div>
      </div>

      {/* Module Cards */}
      <div className="grid grid-cols-3 gap-5">
        {MODULES.map((m) => (
          <Link key={m.href} href={m.href} className="card group hover:-translate-y-1 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xl">{m.icon}</span>
              <h3 className="text-white font-bold group-hover:text-nexus transition-colors">{m.title}</h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{m.desc}</p>
            <span className="text-xs text-nexus font-medium">Open →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
