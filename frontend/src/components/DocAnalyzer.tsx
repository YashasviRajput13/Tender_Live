import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FileText, RotateCw, Sparkles, Upload } from 'lucide-react';
import { AgentTask } from '../types';
import { API_BASE_URL } from '../api';

interface DocAnalyzerProps {
  onAnalyzeComplete: (taskId: string) => void;
  activeUploadTask: AgentTask | null;
}

export default function DocAnalyzer({ onAnalyzeComplete, activeUploadTask }: DocAnalyzerProps) {
  const [file, setFile] = useState<File|null>(null);
  const [title,setTitle]=useState(''); const [department,setDepartment]=useState(''); const [budget,setBudget]=useState(''); const [deadline,setDeadline]=useState('');
  const [uploading,setUploading]=useState(false); const [errorMsg,setErrorMsg]=useState('');

  useEffect(() => {
    if (activeUploadTask?.status==='failed') {
      const errorLog=activeUploadTask.log_messages?.slice().reverse().find(log=>log.level==='ERROR');
      setErrorMsg(errorLog?.message || 'Document analysis failed. Please try again.');
    }
  }, [activeUploadTask]);

  const submit=async(event:React.FormEvent)=>{
    event.preventDefault(); if(!file)return;
    setUploading(true); setErrorMsg('');
    const formData=new FormData();
    formData.append('title',title); formData.append('department',department); formData.append('budget',budget); formData.append('deadline',deadline?new Date(deadline).toISOString():''); formData.append('file',file);
    try {
      const response=await axios.post(`${API_BASE_URL}/api/documents/analyze`,formData,{headers:{'Content-Type':'multipart/form-data','Authorization':`Bearer ${localStorage.getItem('token')}`}});
      onAnalyzeComplete(response.data.id); setFile(null); setTitle(''); setDepartment(''); setBudget(''); setDeadline('');
    } catch(error:any){setErrorMsg(error.response?.data?.detail || 'Failed to submit document.');} finally {setUploading(false);}
  };

  return (
    <div className="min-h-screen px-4 py-6 lg:px-6 lg:py-8">
      <div className="mb-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A07840]">AI workspace</p><h1 className="mt-1 font-['Manrope'] text-3xl font-extrabold tracking-tight">Document Analyzer</h1><p className="mt-2 text-sm text-slate-500">Upload a tender document and connect to the existing document intelligence pipeline.</p></div>
      <div className="grid gap-6 xl:grid-cols-[.95fr_1.05fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          {!activeUploadTask ? (
            <form onSubmit={submit} className="space-y-5">
              <label className={`flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed ${file?'border-[#D4AF4A] bg-[#D4AF4A]/5':'border-slate-300 bg-slate-50'} text-center`} onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();const dropped=event.dataTransfer.files[0];if(dropped)setFile(dropped);}}>
                <input type="file" accept=".pdf" required className="sr-only" onChange={event=>setFile(event.target.files?.[0]||null)}/>
                {file?<><FileText className="h-7 w-7 text-[#A07840]"/><span className="mt-3 max-w-xs truncate text-sm font-bold">{file.name}</span><span className="mt-1 text-xs text-slate-400">PDF ready to analyze</span></>:<><Upload className="h-7 w-7 text-slate-400"/><span className="mt-3 text-sm font-bold">Drag and drop a tender PDF</span><span className="mt-1 text-xs text-slate-400">or click to choose a file</span></>}
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-xs font-bold text-slate-600">Tender name<input required value={title} onChange={event=>setTitle(event.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#D4AF4A]" placeholder="Tender title"/></label>
                <label className="text-xs font-bold text-slate-600">Organization<input required value={department} onChange={event=>setDepartment(event.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#D4AF4A]" placeholder="Procuring organization"/></label>
                <label className="text-xs font-bold text-slate-600">Budget (₹)<input required type="number" value={budget} onChange={event=>setBudget(event.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#D4AF4A]" placeholder="0"/></label>
                <label className="text-xs font-bold text-slate-600">Deadline<input required type="datetime-local" value={deadline} onChange={event=>setDeadline(event.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#D4AF4A]"/></label>
              </div>
              {errorMsg&&<p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{errorMsg}</p>}
              <button type="submit" disabled={!file||uploading} className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#111827] text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50">{uploading?<><RotateCw className="h-4 w-4 animate-spin"/>Uploading...</>:<><Sparkles className="h-4 w-4 text-[#D4AF4A]"/>Start AI analysis</>}</button>
            </form>
          ) : (
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#A07840]">Processing status</p><h2 className="mt-1 text-sm font-extrabold">{activeUploadTask.status==='failed'?'Analysis failed':activeUploadTask.status==='completed'?'Analysis complete':'Document processing in progress'}</h2></div><span className="font-mono text-lg font-bold text-[#A07840]">{activeUploadTask.progress}%</span></div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#D4AF4A] transition-all" style={{width:`${activeUploadTask.progress}%`}}/></div>
              <div className="mt-5 max-h-72 overflow-y-auto rounded-lg bg-[#111827] p-4 font-mono text-xs text-slate-300">{activeUploadTask.log_messages?.length?activeUploadTask.log_messages.map((log,index)=><div key={index} className="py-1"><span className="text-slate-500">[{new Date(log.timestamp).toLocaleTimeString()}]</span> {log.message}</div>):<div className="text-slate-500">Waiting for processing events...</div>}</div>
              {errorMsg&&<p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{errorMsg}</p>}
            </div>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="border-b border-slate-100 pb-4"><h2 className="font-['Manrope'] text-base font-extrabold">AI Analysis Output</h2><p className="mt-1 text-xs text-slate-400">Extracted insights will appear here after backend processing.</p></div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {['Tender summary','Technical requirements','Financial requirements','Important deadlines','Eligibility conditions','Risk indicators'].map((item,index)=><div key={item} className="min-h-24 rounded-lg border border-dashed border-slate-200 p-4"><span className="font-mono text-[10px] text-slate-400">0{index+1}</span><h3 className="mt-2 text-sm font-bold">{item}</h3><p className="mt-1 text-xs text-slate-400">No extracted data yet</p></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
