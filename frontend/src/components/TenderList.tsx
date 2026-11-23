import React, { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, Filter, Search, SlidersHorizontal } from 'lucide-react';
import { Tender } from '../types';

interface TenderListProps {
  tenders: Tender[];
  onTenderSelect: (tender: Tender) => void;
  onRunAnalysis: (tenderId: number) => void;
  analyzingTenderId: number | null;
}

export default function TenderList({ tenders, onTenderSelect, onRunAnalysis, analyzingTenderId }: TenderListProps) {
  const [search, setSearch] = useState('');
  const [source, setSource] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [sort, setSort] = useState('recent');

  const filtered = useMemo(() => {
    const result = tenders.filter(tender => {
      const haystack = `${tender.title} ${tender.tender_id} ${tender.department || ''}`.toLowerCase();
      return haystack.includes(search.toLowerCase())
        && (source === 'ALL' || tender.source_name?.toUpperCase() === source)
        && (status === 'ALL' || tender.status === status);
    });
    if (sort === 'score') return [...result].sort((a,b) => (b.opportunity_score || 0) - (a.opportunity_score || 0));
    if (sort === 'deadline') return [...result].sort((a,b) => new Date(a.deadline || 0).getTime() - new Date(b.deadline || 0).getTime());
    return result;
  }, [tenders, search, source, status, sort]);

  return (
    <div className="min-h-screen px-4 py-6 lg:px-6 lg:py-8">
      <div className="mb-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A07840]">Procurement workspace</p><h1 className="mt-1 font-['Manrope'] text-3xl font-extrabold tracking-tight">Tender Explorer</h1><p className="mt-2 text-sm text-slate-500">Search, filter, evaluate, and open indexed tender records.</p></div>

      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="grid gap-2 lg:grid-cols-[minmax(260px,1fr)_180px_180px_170px]">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3"><Search className="h-4 w-4 text-slate-400"/><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search tender ID, title, agency..." className="min-w-0 flex-1 bg-transparent text-sm outline-none"/></label>
          <select value={source} onChange={event=>setSource(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold outline-none"><option value="ALL">All portals</option><option value="GEM">GeM</option><option value="CPPP">CPPP</option><option value="MANUAL UPLOAD">Uploads</option></select>
          <select value={status} onChange={event=>setStatus(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold outline-none"><option value="ALL">All statuses</option><option value="discovered">Discovered</option><option value="processing">Processing</option><option value="analyzed">Analyzed</option></select>
          <select value={sort} onChange={event=>setSort(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold outline-none"><option value="recent">Most recent</option><option value="score">Highest score</option><option value="deadline">Closing soon</option></select>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between"><div className="flex items-center gap-2 text-xs text-slate-500"><Filter className="h-3.5 w-3.5"/><span><strong className="text-[#172033]">{filtered.length}</strong> records</span></div><button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold"><SlidersHorizontal className="h-3.5 w-3.5"/>Filters</button></div>

      <section className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {filtered.length===0?<div className="py-16 text-center"><Briefcase className="mx-auto h-6 w-6 text-slate-300"/><p className="mt-3 text-sm font-bold">No matching tenders</p><p className="mt-1 text-xs text-slate-400">Adjust the search or portal filter.</p></div>:<div className="divide-y divide-slate-100">
          {filtered.map(tender=>{
            const eligibility = tender.eligibility;
            const eligible = eligibility === 'eligible';
            const partial = eligibility === 'partially_eligible';
            return (
              <article key={tender.id} className="grid gap-4 px-4 py-4 transition hover:bg-slate-50 md:grid-cols-[minmax(0,1fr)_120px_130px_150px] md:items-center lg:px-5">
                <button onClick={()=>onTenderSelect(tender)} className="min-w-0 text-left"><div className="flex items-center gap-2"><span className="font-mono text-[10px] font-bold text-[#A07840]">{tender.tender_id}</span>{eligible&&<CheckCircle2 className="h-3.5 w-3.5 text-emerald-600"/>}</div><h2 className="mt-1 truncate font-['Manrope'] text-sm font-extrabold">{tender.title}</h2><p className="mt-1 truncate text-xs text-slate-500">{tender.department || 'Procuring organization unavailable'}{tender.location?` · ${tender.location}`:''}</p></button>
                <div><div className="text-[10px] uppercase tracking-wider text-slate-400">Portal</div><div className="mt-1 text-xs font-bold">{tender.source_name}</div><div className="mt-1 text-[10px] text-slate-400">{tender.budget?`₹${tender.budget.toLocaleString()}`:'Value unavailable'}</div></div>
                <div><div className="text-[10px] uppercase tracking-wider text-slate-400">Deadline</div><div className="mt-1 text-xs font-bold">{tender.deadline?new Date(tender.deadline).toLocaleDateString(): 'Not available'}</div></div>
                <div className="flex items-center justify-end gap-2"><div className="hidden text-right xl:block"><div className="font-mono text-sm font-bold">{tender.opportunity_score ?? '—'}<span className="text-[10px] text-slate-400"> /100</span></div><div className={`mt-1 text-[10px] font-bold ${eligible?'text-emerald-600':partial?'text-amber-600':'text-slate-400'}`}>{eligible?'Eligible':partial?'Partial':eligibility?'Not eligible':'Not evaluated'}</div></div><button onClick={()=>onRunAnalysis(tender.id)} disabled={analyzingTenderId===tender.id} className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold hover:border-[#D4AF4A] disabled:opacity-50">{analyzingTenderId===tender.id?'Analyzing':'Analyze'}</button><button onClick={()=>onTenderSelect(tender)} className="h-9 rounded-lg bg-[#111827] px-3 text-xs font-bold text-white">View</button></div>
              </article>
            );
          })}
        </div>}
      </section>
    </div>
  );
}
