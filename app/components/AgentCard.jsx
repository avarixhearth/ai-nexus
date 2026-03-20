'use client';

export default function AgentCard({ agent }) {
  const roiColor = agent.roi > 0 ? 'text-safe' : agent.roi < 0 ? 'text-danger' : 'text-gray-400';

  return (
    <div className="card hover:-translate-y-0.5 transition-all group">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nexus/20 to-accent/20 border border-nexus/20 flex items-center justify-center">
          <span className="text-nexus font-bold text-sm">{agent.name?.charAt(0) || '?'}</span>
        </div>
        <div className="flex-1">
          <h4 className="text-white font-bold text-sm group-hover:text-nexus transition-colors">{agent.name}</h4>
          <p className="text-accent text-xs font-mono">{agent.ticker}</p>
        </div>
        <span className={`text-sm font-bold font-mono ${roiColor}`}>
          {agent.roi > 0 ? '+' : ''}{agent.roi}%
        </span>
      </div>

      <p className="text-gray-500 text-xs mb-3 line-clamp-2">{agent.personality}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {(agent.skills || []).map((s, i) => (
          <span key={i} className="badge badge-nexus text-[10px]">{s}</span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-surface-border">
        <div className="flex gap-4 text-[10px] text-gray-500">
          <span>{agent.trades} trades</span>
          <span>{agent.winRate}% win</span>
        </div>
        <span className="text-xs text-gray-600 font-mono">{agent.creator}</span>
      </div>
    </div>
  );
}
