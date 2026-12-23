'use client';

import { useRef, useState } from 'react';
import {
  AudioLines, Captions, CheckCircle2, ChevronRight, Clapperboard,
  CloudUpload, Download, FileVideo, Languages, Mic2, Play, Settings2,
  ShieldCheck, Sparkles, UploadCloud, Video, WandSparkles, X
} from 'lucide-react';

type Job = { id: string; filename: string; status: string; message: string };

const stages = [
  { icon: AudioLines, title: 'Speech recognition', detail: 'Detect Chinese dialogue and timestamps' },
  { icon: Languages, title: 'Chinese → Khmer', detail: 'Translate dialogue into natural Khmer' },
  { icon: Mic2, title: 'Khmer male voice', detail: 'Generate Khmer narration audio' },
  { icon: Captions, title: 'Sync & subtitles', detail: 'Align voice and create Khmer captions' },
  { icon: Clapperboard, title: 'Export video', detail: 'Render the completed dubbed video' },
];

export default function Home() {
  const picker = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [voice, setVoice] = useState('male');
  const [language, setLanguage] = useState('zh');
  const [previewUrl, setPreviewUrl] = useState('');

  function chooseFile(next: File | undefined) {
    if (!next) return;
    setError(''); setJob(null);
    if (!next.type.startsWith('video/')) {
      setError('Please select a supported video file.'); return;
    }
    if (next.size > 500 * 1024 * 1024) {
      setError('This starter accepts files up to 500 MB in the browser. Use object storage for larger files.'); return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(next); setPreviewUrl(URL.createObjectURL(next));
  }

  async function createJob() {
    if (!file) { setError('Choose a video first.'); return; }
    setBusy(true); setError(''); setJob(null);
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, size: file.size, mimeType: file.type, sourceLanguage: language, targetLanguage: 'km', voice })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not create job.');
      setJob(data.job);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unexpected error.');
    } finally { setBusy(false); }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-icon"><WandSparkles size={21}/></div><div><b>KHMER AI</b><span>DUB STUDIO</span></div></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav active"><Clapperboard size={17}/> Dubbing studio</a>
        <a className="nav"><Video size={17}/> My projects <span className="soon">Soon</span></a>
        <a className="nav"><Settings2 size={17}/> Settings <span className="soon">Soon</span></a>
        <div className="side-bottom"><div className="secure"><ShieldCheck size={17}/><div><b>Private workspace</b><small>Your media stays under your control.</small></div></div><small className="version">WEB STARTER · v1.0.0</small></div>
      </aside>

      <section className="main">
        <header className="topbar"><div><span className="eyebrow">AI VIDEO WORKSPACE</span><h1>Dubbing studio</h1></div><div className="top-right"><span className="status-dot"/> System ready <div className="avatar">KD</div></div></header>
        <div className="content">
          <section className="hero"><div><div className="pill"><Sparkles size={13}/> CHINESE TO KHMER AI</div><h2>Give every story<br/><em>a Khmer voice.</em></h2><p>Translate dialogue, create Khmer male voiceovers, and prepare subtitles in one workspace.</p></div><div className="hero-art"><div className="orb orb1"/><div className="orb orb2"/><AudioLines size={76}/><span>中 → ខ្មែរ</span></div></section>

          <div className="section-head"><div><span className="eyebrow">01 / SOURCE MEDIA</span><h3>Upload your video</h3></div><span className="format">MP4 · MOV · MKV · WEBM</span></div>
          <div className="workspace-grid">
            <div className="panel upload-panel">
              <input ref={picker} type="file" accept="video/*,.mkv,.webm" hidden onChange={e => chooseFile(e.target.files?.[0])}/>
              {!file ? <button className="dropzone" onClick={() => picker.current?.click()}><div className="upload-icon"><CloudUpload size={27}/></div><b>Choose a drama or movie</b><span>Tap to browse video files on your device</span><small>Starter limit: 500 MB · Video only</small></button> :
                <div className="selected-file"><div className="file-icon"><FileVideo size={25}/></div><div className="file-info"><b>{file.name}</b><span>{(file.size / 1024 / 1024).toFixed(1)} MB · Ready to preview</span></div><button className="icon-button" onClick={() => { setFile(null); setJob(null); if(previewUrl) URL.revokeObjectURL(previewUrl); setPreviewUrl(''); }} aria-label="Remove video"><X size={18}/></button></div>}
              {previewUrl && <video className="preview" src={previewUrl} controls playsInline />}
              <div className="options"><label>Source language<select value={language} onChange={e=>setLanguage(e.target.value)}><option value="zh">Chinese (Mandarin)</option><option value="en">English</option><option value="ja">Japanese</option><option value="ko">Korean</option></select></label><label>Voice style<select value={voice} onChange={e=>setVoice(e.target.value)}><option value="male">Khmer male voice</option><option value="female">Khmer female voice (planned)</option></select></label></div>
              <button className="primary" onClick={createJob} disabled={busy || !file}>{busy ? 'Preparing…' : <><WandSparkles size={17}/> Prepare dubbing job <ChevronRight size={17}/></>}</button>
              {error && <div className="error">{error}</div>}
              {job && <div className="job-result"><CheckCircle2 size={18}/><div><b>Job created: {job.id}</b><span>{job.message}</span></div></div>}
              <p className="disclaimer">This starter creates a job record only. AI processing and final MP4 rendering require the worker and storage services to be configured.</p>
            </div>

            <div className="panel pipeline"><div className="panel-title"><div><span className="eyebrow">02 / AI WORKFLOW</span><h3>Production pipeline</h3></div><span className="live-tag">5 STAGES</span></div>
              <div className="stages">{stages.map((stage,i)=>{const Icon=stage.icon;return <div className="stage" key={stage.title}><div className="stage-icon"> <Icon size={18}/></div><div className="stage-text"><b>{stage.title}</b><span>{stage.detail}</span></div><span className="stage-number">0{i+1}</span></div>})}</div>
              <div className="voice-card"><div className="voice-icon"><Mic2 size={20}/></div><div><b>Khmer male voice</b><span>Natural-sounding voice is the target output.</span></div><span className="planned">PLANNED</span></div>
            </div>
          </div>
          <footer><span>KHMER AI DUB STUDIO</span><span>Built for stories · Made for Khmer</span></footer>
        </div>
      </section>
    </main>
  );
}
