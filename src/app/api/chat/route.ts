import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Simulate RAG similarity search and LLM generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock response based on context
    const aiResponse = `Based on the uploaded document context, regarding "${message}", the key highlights show a 15% increase in Q3 revenue. The strategic initiatives are driving significant operational efficiency.`;

    return NextResponse.json({ 
      role: 'assistant', 
      text: aiResponse 
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
