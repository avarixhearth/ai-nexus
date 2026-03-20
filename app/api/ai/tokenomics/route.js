import { NextResponse } from 'next/server';
import openai, { MODEL } from '@/lib/openai';
import { NEXUS_PROMPT } from '@/lib/constants';

export async function POST(req) {
  try {
    const { name, symbol, description, tokenType } = await req.json();

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: `${NEXUS_PROMPT}

You are the Token Architect. Generate optimal tokenomics for a new token on Mantle Network.

Respond in EXACT JSON format (no markdown, no code blocks):
{
  "name": "Token Name",
  "symbol": "SYMBOL",
  "totalSupply": "1000000000",
  "distribution": {
    "publicSale": 40,
    "liquidity": 30,
    "team": 15,
    "ecosystem": 10,
    "reserve": 5
  },
  "taxStructure": {
    "buyTax": 2,
    "sellTax": 3,
    "lpShare": 50,
    "burnShare": 25,
    "devShare": 25
  },
  "vestingSchedule": {
    "team": "12 months linear, 3 month cliff",
    "ecosystem": "24 months linear"
  },
  "initialPrice": "0.001",
  "initialLiquidity": "10000 MNT",
  "features": ["Feature 1", "Feature 2"],
  "risks": ["Risk 1"],
  "recommendation": "Summary of why these tokenomics work"
}`,
        },
        {
          role: 'user',
          content: `Create tokenomics for:\nName: ${name}\nSymbol: ${symbol}\nDescription: ${description || 'Not provided'}\nType: ${tokenType || 'meme/community'}`,
        },
      ],
      temperature: 0.4,
      max_tokens: 1500,
    });

    const raw = completion.choices[0].message.content;
    let parsed;
    try {
      parsed = JSON.parse(raw.replace(/```json?\n?/g, '').replace(/```/g, '').trim());
    } catch { parsed = { raw }; }

    return NextResponse.json({ success: true, result: parsed });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
