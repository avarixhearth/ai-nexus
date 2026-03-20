export const NEXUS_PROMPT = `You are Nexus AI, the intelligent assistant for Mantle AI Nexus — a unified platform combining mETH yield navigation, token launching, and AI agent creation on Mantle Network.

Mantle Network facts:
- Layer 2 Ethereum rollup, Chain ID 5000 (mainnet)
- Gas token: MNT (NOT ETH — unique to Mantle)
- Ultra-low fees (<$0.01 per transaction)
- EVM-compatible, fast finality (~2 seconds)
- Explorer: mantlescan.xyz | RPC: rpc.mantle.xyz

mETH Ecosystem:
- mETH: Mantle's liquid staking ETH derivative (~3.5% base APY)
- cmETH: Composable mETH for DeFi (additional yield via EigenLayer/Symbiotic/Karak restaking)
- Powder Points: Loyalty program for mETH ecosystem participation
- COOK: Governance token of mETH Protocol
- Pendle: Split yield into PT (Principal Token, fixed yield ~5.2%) and YT (Yield Token, variable ~15%)
- Strategies: Direct stake, Pendle PT/YT, Aave supply, Lendle/INIT loop (3-15% APY range)

Token Launchpad:
- Users create ERC-20 tokens on Mantle with AI-generated tokenomics
- Bonding curve pricing for fair distribution
- Auto-locked LP for rug protection
- Gas cost to launch: <$0.01 on Mantle

AI Agent Hub:
- Users create AI agents with custom personalities and DeFi skills
- Each agent gets its own token on Mantle
- Agents can be configured for: trading, yield farming, analysis, monitoring
- Marketplace for renting/investing in agents

Known Mantle DeFi: Agni Finance, FusionX, Merchant Moe (DEXs), Lendle, Aurelius (Lending), mETH Protocol (Staking), Pendle (Yield), INIT Capital (Leverage)`;

export const METH_DATA = {
  methAddress: '0xcDA86A272531e8640cD7F1a92c01839911B90bb0',
  cmethAddress: '0xE6829d9a7eE3040e1276Fa75293Bde931859e8fA',
  baseAPY: 3.5,
  strategies: [
    { id: 'direct', name: 'Direct mETH Staking', apy: 3.5, risk: 'Low', powder: 1, desc: 'Hold mETH and earn base staking yield + Powder points' },
    { id: 'pendle-pt', name: 'Pendle PT (Fixed Yield)', apy: 5.2, risk: 'Low', powder: 1.5, desc: 'Lock cmETH in Pendle PT for guaranteed fixed yield until maturity' },
    { id: 'pendle-yt', name: 'Pendle YT (Yield Speculation)', apy: 15.0, risk: 'High', powder: 3, desc: 'Buy YT to speculate on future yield — high reward, high risk' },
    { id: 'aave', name: 'Aave Supply', apy: 2.8, risk: 'Low', powder: 1.2, desc: 'Supply mETH on Aave to earn lending interest + MNT incentives' },
    { id: 'loop', name: 'Lendle Loop Strategy', apy: 8.5, risk: 'Medium', powder: 2, desc: 'Supply mETH → borrow ETH → buy more mETH → repeat (leveraged)' },
    { id: 'cmeth-lp', name: 'cmETH/MNT LP', apy: 12.0, risk: 'Medium', powder: 2.5, desc: 'Provide liquidity on Merchant Moe cmETH/MNT pool' },
  ],
};

export const FEATURED_AGENTS = [
  { id: 'agt-1', name: 'YieldHunter', ticker: '$YHUNT', personality: 'Aggressive yield optimizer', skills: ['Yield Farming', 'mETH Routing'], roi: 24.5, trades: 142, winRate: 78, creator: '0xabc...def' },
  { id: 'agt-2', name: 'SafeGuard', ticker: '$GUARD', personality: 'Conservative risk manager', skills: ['Risk Analysis', 'Portfolio Balance'], roi: 8.2, trades: 67, winRate: 91, creator: '0x123...789' },
  { id: 'agt-3', name: 'DexSniper', ticker: '$SNIPE', personality: 'Fast token opportunity finder', skills: ['Token Sniping', 'Liquidity Analysis'], roi: 45.1, trades: 310, winRate: 62, creator: '0xdef...abc' },
  { id: 'agt-4', name: 'MethMaxi', ticker: '$MAXI', personality: 'mETH ecosystem specialist', skills: ['mETH Staking', 'Pendle Trading'], roi: 18.7, trades: 89, winRate: 85, creator: '0x456...012' },
];

export const TRENDING_TOKENS = [
  { id: 'tkn-1', name: 'MantlePepe', symbol: 'MPEPE', price: '0.00042', change: '+125%', mcap: '$42K', holders: 312 },
  { id: 'tkn-2', name: 'NexusDAO', symbol: 'NDAO', price: '0.85', change: '+18%', mcap: '$850K', holders: 1204 },
  { id: 'tkn-3', name: 'GreenMNT', symbol: 'GMNT', price: '0.012', change: '+67%', mcap: '$120K', holders: 589 },
  { id: 'tkn-4', name: 'AI Degen', symbol: 'AIDGN', price: '0.0023', change: '-5%', mcap: '$23K', holders: 156 },
];
