import { NextResponse } from 'next/server';
import openai, { MODEL } from '@/lib/openai';
import { NEXUS_PROMPT } from '@/lib/constants';

export async function POST(req) {
  try {
    const { name, personality, skills, riskLevel } = await req.json();

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: `${NEXUS_PROMPT}

You are the Agent Architect. Generate a complete AI agent profile for deployment on Mantle Network.

Respond in EXACT JSON format (no markdown, no code blocks):
{
  "name": "Agent Name",
  "ticker": "$TICKER",
  "bio": "Short bio for the agent (2-3 sentences)",
  "personality": "Detailed personality traits",
  "skills": ["Skill 1", "Skill 2"],
  "strategy": {
    "type": "trading | yield | analysis | monitoring",
    "description": "What the agent does",
    "protocols": ["Protocol names it interacts with"],
    "riskLevel": "low | medium | high",
    "maxTradeSize": "500 MNT",
    "stopLoss": "5%"
  },
  "tokenomics": {
    "supply": "10000000",
    "creatorShare": 10,
    "performanceFee": 7,
    "protocolFee": 3
  },
  "expectedROI": "Monthly expected ROI range",
  "strengths": ["Strength 1", "Strength 2"],
  "weaknesses": ["Weakness 1"],
  "recommendation": "Summary of agent capabilities"
}`,
        },
        {
          role: 'user',
          content: `Create an AI agent:\nName: ${name}\nPersonality: ${personality || 'Balanced and analytical'}\nSkills: ${(skills || []).join(', ') || 'General DeFi'}\nRisk Level: ${riskLevel || 'medium'}`,
        },
      ],
      temperature: 0.5,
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
