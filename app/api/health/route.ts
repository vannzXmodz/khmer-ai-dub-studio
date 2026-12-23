import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: 'Khmer AI Dub Studio',
    version: '1.0.0',
    capabilities: {
      uploadUi: true,
      jobMetadata: true,
      speechRecognition: false,
      translation: false,
      khmerTts: false,
      videoRendering: false
    },
    note: 'AI worker and durable media storage are not configured in this starter.'
  });
}
