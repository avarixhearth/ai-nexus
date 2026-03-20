import { NextResponse } from 'next/server';
import openai, { MODEL } from '@/lib/openai';
import { NEXUS_PROMPT, METH_DATA } from '@/lib/constants';

export async function POST(req) {
  try {
    const { riskTolerance, amount, currentPosition } = await req.json();

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: `${NEXUS_PROMPT}

You are the mETH Yield Optimizer. Recommend the best yield strategy based on user's risk tolerance and amount.

Available strategies: ${JSON.stringify(METH_DATA.strategies)}

Respond in EXACT JSON format (no markdown, no code blocks):
{
  "recommendedStrategy": "strategy id",
  "reason": "Why this strategy fits their risk profile",
  "expectedAPY": 5.2,
  "expectedMonthlyYield": "0.043 ETH",
  "powderMultiplier": 1.5,
  "steps": ["Step 1: ...", "Step 2: ..."],
  "risks": ["Risk 1", "Risk 2"],
  "alternatives": [
    { "strategy": "strategy name", "apy": 3.5, "whyNot": "reason" }
  ],
  "cookEstimate": "Estimated COOK tokens per month"
}`,
        },
        {
          role: 'user',
          content: `Risk tolerance: ${riskTolerance}\nAmount: ${amount || 'not specified'} ETH\nCurrent position: ${currentPosition || 'none'}`,
        },
      ],
      temperature: 0.3,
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
