import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    // Simulate secure PDF parsing and embedding extraction delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    return NextResponse.json({ 
      success: true, 
      filename: file.name,
      message: 'Document successfully parsed and embedded into the vector database.' 
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process document' }, { status: 500 });
  }
}
