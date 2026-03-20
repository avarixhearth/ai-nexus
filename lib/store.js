const tokens = new Map();
const agents = new Map();

export const tokenStore = {
  getAll: () => Array.from(tokens.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  getById: (id) => tokens.get(id),
  create: (data) => {
    const id = `TKN-${Date.now()}`;
    const token = {
      id, ...data, createdAt: new Date().toISOString(),
      price: '0.001', holders: 1, marketCap: '0', volume24h: '0',
    };
    tokens.set(id, token);
    return token;
  },
};

export const agentStore = {
  getAll: () => Array.from(agents.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  getById: (id) => agents.get(id),
  create: (data) => {
    const id = `AGT-${Date.now()}`;
    const agent = {
      id, ...data, createdAt: new Date().toISOString(),
      performance: { roi: 0, trades: 0, winRate: 0 }, status: 'active',
    };
    agents.set(id, agent);
    return agent;
  },
};
