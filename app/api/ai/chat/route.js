import { NextResponse } from 'next/server';
import openai, { MODEL } from '@/lib/openai';
import { NEXUS_PROMPT } from '@/lib/constants';

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: NEXUS_PROMPT },
        ...messages.slice(-10),
      ],
      temperature: 0.5,
      max_tokens: 1500,
    });

    return NextResponse.json({ success: true, result: completion.choices[0].message.content });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
