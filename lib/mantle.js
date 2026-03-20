import { ethers } from 'ethers';

const RPC_URL = 'https://rpc.mantle.xyz';
const EXPLORER_API = 'https://api.routescan.io/v2/network/mainnet/evm/5000/etherscan/api';

export function getProvider() {
  return new ethers.JsonRpcProvider(RPC_URL);
}

export async function getBalance(address) {
  const provider = getProvider();
  const balance = await provider.getBalance(address);
  return ethers.formatEther(balance);
}

export async function fetchExplorerAPI(params) {
  const query = new URLSearchParams({ ...params, apikey: 'free' }).toString();
  const res = await fetch(`${EXPLORER_API}?${query}`);
  return await res.json();
}

export async function getTokenBalances(address) {
  const data = await fetchExplorerAPI({ module: 'account', action: 'tokenlist', address });
  return data.result || [];
}

export async function getRecentTransactions(address, count = 20) {
  const data = await fetchExplorerAPI({
    module: 'account', action: 'txlist', address,
    startblock: 0, endblock: 99999999, page: 1, offset: count, sort: 'desc',
  });
  return data.result || [];
}

const ERC20_ABI = ['function balanceOf(address) view returns (uint256)', 'function decimals() view returns (uint8)'];

export async function getERC20Balance(tokenAddress, walletAddress) {
  try {
    const provider = getProvider();
    const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const [balance, decimals] = await Promise.all([contract.balanceOf(walletAddress), contract.decimals()]);
    return ethers.formatUnits(balance, decimals);
  } catch {
    return '0';
  }
}

export const MANTLE_CHAIN = {
  chainId: '0x1388',
  chainName: 'Mantle',
  rpcUrls: ['https://rpc.mantle.xyz'],
  blockExplorerUrls: ['https://mantlescan.xyz'],
  nativeCurrency: { name: 'MNT', symbol: 'MNT', decimals: 18 },
};
