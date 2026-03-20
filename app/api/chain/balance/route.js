import { NextResponse } from 'next/server';
import { getBalance, getTokenBalances } from '@/lib/mantle';

export async function POST(req) {
  try {
    const { address } = await req.json();
    if (!address) return NextResponse.json({ success: false, error: 'Address required' }, { status: 400 });

    const [mntBalance, tokens] = await Promise.all([
      getBalance(address),
      getTokenBalances(address),
    ]);

    return NextResponse.json({ success: true, mntBalance, tokens });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
