'use client';
import { useState } from 'react';
import { agentsRegistry } from '@/lib/pilot';

export default function Evidence() {
  const [agentId,select]=useState(agentsRegistry.agents[0]?.id||'');
  const [note,setNote]=useState('');
  const [image,setImage]=useState('');
  const [result,show]=useState('');
  const [busy,lock]=useState(false);
  async function load(file?:File){
    show(''); setImage(''); setNote('');
    if(!file) return;
    lock(true);
    try {
      if(!file.size||file.size>2000000) throw Error('Choose a nonempty file under 2 MB.');
      if(['image/png','image/jpeg'].includes(file.type)){
        const src=await new Promise<string>((resolve,reject)=>{
          const reader=new FileReader();
          reader.onload=()=>resolve(String(reader.result));
          reader.onerror=()=>reject(Error('Image read failed.'));
          reader.readAsDataURL(file);
        });
        const preview=new Image(); preview.src=src; await preview.decode(); setImage(src);
      } else {
        if(!/\.(csv|txt|md|json)$/i.test(file.name)) throw Error('Unsupported format. Choose a photo or plain text record.');
        const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
        if(!text.trim()||text.length>24000||/[\u0000-\u0008\u000e-\u001f\ufffd]/.test(text)) throw Error('Select up to 24,000 characters of readable text.');
        setNote(text);
      }
    } catch(e){show(e instanceof Error?e.message:'Cannot read file.');} finally {lock(false);}
  }
  return <form className="mx-auto max-w-3xl space-y-5 p-6 text-slate-900 bg-white" onSubmit={async e=>{
    e.preventDefault(); if(busy) return;
    const message=new FormData(e.currentTarget).get('question');
    lock(true); show('Reviewing evidence…');
    try {
      const res=await fetch('/api/agents/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({agentId,message,contextNote:note,imageDataUrl:image||undefined})});
      const data=await res.json(); show(data.ok?`${data.reply}\n\n${data.provider} · ${data.provenance}`:data.error);
    } catch {show('Review failed. Check your connection and retry.');} finally {lock(false);}
  }}>
    <header><small>TACTICA / EVIDENCE</small><h1 className="text-3xl font-semibold">Ask a specialist</h1></header>
    <fieldset disabled={busy} className="grid gap-4">
      <select aria-label="Specialist" value={agentId} onChange={e=>{select(e.target.value);show('');}}>{agentsRegistry.agents.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select>
      <label>JPEG, PNG, CSV, JSON, TXT or Markdown · 2 MB max<input className="block w-full" type="file" accept="image/jpeg,image/png,.csv,.json,.txt,.md" onChange={e=>void load(e.target.files?.[0])}/></label>
      {image && <img src={image} alt="Selected evidence" className="max-h-80 object-contain"/>}
      <textarea aria-label="Club notes" className="border p-3" rows={6} maxLength={24000} placeholder="Paste team notes or review your record here" value={note} onChange={e=>{setNote(e.target.value);show('');}}/>
      <textarea className="border p-3" name="question" aria-label="Question" required maxLength={12000} defaultValue="What can you verify, what remains uncertain, and what should we practise next?"/>
      <p>Review sends this evidence to a configured external AI provider. Only submit material you have permission to share.</p>
      <button disabled={!image&&!note.trim()} className="bg-slate-900 text-white p-3 disabled:opacity-50">Review evidence</button>
    </fieldset>
    <output aria-live="polite" className="block whitespace-pre-wrap break-words">{result}</output>
  </form>;
}
