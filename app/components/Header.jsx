'use client';

import { useWallet } from './WalletProvider';

export default function Header() {
  const { address, shortAddress, isMantle, isConnecting, connect, disconnect, switchToMantle } = useWallet();

  return (
    <header className="fixed top-0 left-60 right-0 z-20 h-14 bg-surface/60 backdrop-blur-xl border-b border-surface-border">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">Mantle AI Nexus</span>
          <span className="text-gray-700">|</span>
          <span className="text-xs text-gray-600 font-mono">Chain ID 5000</span>
        </div>

        {/* Right - Wallet */}
        <div className="flex items-center gap-3">
          {address ? (
            <>
              {!isMantle && (
                <button onClick={switchToMantle} className="text-xs text-warn bg-warn/10 border border-warn/20 px-3 py-1.5 rounded-lg hover:bg-warn/20 transition-all">
                  Switch to Mantle
                </button>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-raised/80 rounded-xl border border-surface-border">
                <div className={`w-2 h-2 rounded-full ${isMantle ? 'bg-nexus' : 'bg-warn'}`} />
                <span className="text-xs text-gray-300 font-mono">{shortAddress}</span>
              </div>
              <button onClick={disconnect} className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-2">
                ✕
              </button>
            </>
          ) : (
            <button onClick={() => connect && connect()} disabled={isConnecting} className="btn-nexus text-xs px-4 py-2">
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
