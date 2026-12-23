# KHMER AI DUB STUDIO — Website Starter

A Next.js + TypeScript dark-blue/cyan web starter for a Chinese-to-Khmer dubbing workflow.

## Included
- Responsive web dashboard
- Browser video selection and local preview
- Source-language and voice-style selectors
- Job metadata API (`POST /api/jobs`)
- Health endpoint (`GET /api/health`)
- GitHub Actions build workflow
- Vercel-ready Next.js project

## Important current limitations
This is a starter, not a completed AI dubbing service. The API records job metadata only. It does not upload the video to durable storage, transcribe speech, translate text, generate Khmer audio, synchronize subtitles, or render an MP4. The browser preview uses a local object URL and is not uploaded.

For production, connect:
1. Private object storage (for example Cloudflare R2) using signed uploads.
2. A background worker/queue for long-running media processing. Do not run FFmpeg or Whisper jobs inside a Vercel request.
3. Speech recognition (Whisper/faster-whisper).
4. Chinese-to-Khmer translation model/service.
5. A Khmer-compatible TTS voice that has been tested for naturalness and licensing.
6. FFmpeg worker for mixing, subtitle burn-in, and MP4 export.
7. Authentication, per-user authorization, quotas, file cleanup, and abuse controls.

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy with GitHub + Vercel
1. Create a GitHub repository named `khmer-ai-dub-studio`.
2. Upload this project's files to the repository root.
3. Open Vercel and choose Add New → Project.
4. Import the GitHub repository.
5. Keep the default Next.js settings and deploy.
6. No environment variables are required for this starter.

## API
- `GET /api/health`
- `POST /api/jobs` with JSON:
```json
{
  "filename": "episode.mp4",
  "size": 1234567,
  "mimeType": "video/mp4",
  "sourceLanguage": "zh",
  "voice": "male"
}
```

The endpoint returns HTTP 202 with a job metadata record. It does not claim that AI processing has started.
