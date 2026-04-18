import { NextResponse } from 'next/server';
import { factCheck } from '../../../lib/factCheck';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }
    const response = await factCheck(text);
    return NextResponse.json({ response });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fact-check' }, { status: 500 });
  }
}