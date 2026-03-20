import { NextResponse } from 'next/server';
import { getERC20Balance } from '@/lib/mantle';
import { METH_DATA } from '@/lib/constants';

export async function POST(req) {
  try {
    const { address } = await req.json();
    if (!address) return NextResponse.json({ success: false, error: 'Address required' }, { status: 400 });

    const [methBalance, cmethBalance] = await Promise.all([
      getERC20Balance(METH_DATA.methAddress, address),
      getERC20Balance(METH_DATA.cmethAddress, address),
    ]);

    // Simulated Powder & COOK data
    const methNum = parseFloat(methBalance) || 0;
    const cmethNum = parseFloat(cmethBalance) || 0;
    const totalStaked = methNum + cmethNum;

    return NextResponse.json({
      success: true,
      data: {
        methBalance,
        cmethBalance,
        totalStaked: totalStaked.toFixed(6),
        powderPoints: Math.floor(totalStaked * 1200),
        cookEstimate: (totalStaked * 45).toFixed(2),
        strategies: METH_DATA.strategies,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
