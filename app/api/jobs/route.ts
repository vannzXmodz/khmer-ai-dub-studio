import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';

export const runtime = 'nodejs';

const allowedMime = new Set([
  'video/mp4', 'video/quicktime', 'video/x-matroska',
  'video/webm', 'video/x-msvideo'
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const filename = typeof body.filename === 'string' ? body.filename.trim() : '';
    const size = Number(body.size);
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType : '';
    const sourceLanguage = typeof body.sourceLanguage === 'string' ? body.sourceLanguage : 'zh';
    const voice = body.voice === 'female' ? 'female' : 'male';

    if (!filename || filename.length > 240) {
      return NextResponse.json({ error: 'A valid filename is required.' }, { status: 400 });
    }
    if (!Number.isFinite(size) || size <= 0 || size > 500 * 1024 * 1024) {
      return NextResponse.json({ error: 'Video must be between 1 byte and 500 MB.' }, { status: 400 });
    }
    if (!allowedMime.has(mimeType)) {
      return NextResponse.json({ error: 'Unsupported video type.' }, { status: 415 });
    }

    // This endpoint stores only job metadata. It does not upload or process the video.
    const job = {
      id: randomUUID(),
      filename,
      size,
      mimeType,
      sourceLanguage,
      targetLanguage: 'km',
      voice,
      status: 'waiting_for_worker',
      message: 'Job metadata accepted. Configure object storage and an AI worker to process the video.'
    };

    return NextResponse.json({ job }, { status: 202 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request.' }, { status: 400 });
  }
}
