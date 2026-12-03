import React, { useState } from 'react';
import { Briefcase, CalendarClock, RefreshCw, Search, ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import { AgentTask, Tender } from '../types';
import LiveActivity from './LiveActivity';
import ActiveTasks from './ActiveTasks';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  tenders: Tender[];
  tasks: AgentTask[];
  logs: { timestamp: string; level: string; message: string }[];
  streamStatus: 'connecting' | 'connected' | 'reconnecting' | 'disconnected';
  onTriggerDiscovery: () => void;
  isTriggering: boolean;
  onTenderSelect: (tender: Tender) => void;
  onRefreshTasks: () => void;
  onRefreshTenders: () => void;
  onForceSync: () => void;
  errorMessage?: string | null;
}

export default function Dashboard(props: DashboardProps) {
  const { tenders, tasks, logs, streamStatus, onTenderSelect, errorMessage } = props;
  const [dateFilter, setDateFilter] = useState('30');
  const activeTasks = tasks.filter(task => task.status === 'running' || task.status === 'pending').length;
  const today = new Date();
  const activeBids = tenders.filter(tender => tender.deadline && new Date(tender.deadline).getTime() >= today.getTime()).length;
  const newToday = tenders.filter(tender => new Date(tender.created_at).toDateString() === today.toDateString()).length;
  const closingSoon = tenders.filter(tender => {
    if (!tender.deadline) return false;
    const remaining = (new Date(tender.deadline).getTime() - today.getTime()) / 86400000;
    return remaining >= 0 && remaining <= 15;
  }).length;
  const eligible = tenders.filter(tender => tender.eligibility === 'eligible').length;
  const analyzed = tenders.filter(tender => tender.eligibility).length;

  const gem = tenders.filter(tender => tender.source_name?.toLowerCase().includes('gem')).length;
  const cppp = tenders.filter(tender => tender.source_name?.toLowerCase().includes('cppp')).length;
  const others = Math.max(0, tenders.length - gem - cppp);
  const barData = [{ name: 'GeM', value: gem }, { name: 'CPPP', value: cppp }, { name: 'Other', value: others }];
  const eligibilityData = [
    { name: 'Highly Eligible', value: eligible, color: '#16A34A' },
    { name: 'Partially Eligible', value: tenders.filter(tender => tender.eligibility === 'partially_eligible').length, color: '#F59E0B' },
    { name: 'Not Eligible', value: tenders.filter(tender => tender.eligibility === 'not_eligible').length, color: '#EF4444' },
  ];

  const cards = [
    { label: 'Total Tenders', value: tenders.length, icon: Briefcase, detail: 'Indexed records' },
    { label: 'Active Bids', value: activeBids, icon: CalendarClock, detail: 'Deadline has not passed' },
    { label: 'New Today', value: newToday, icon: TrendingUp, detail: 'Discovered today' },
    { label: 'Eligible Opportunities', value: eligible, icon: ShieldCheck, detail: analyzed ? 'From evaluations' : 'No evaluations yet' },
    { label: 'Closing Soon', value: closingSoon, icon: Zap, detail: 'Next 15 days' },
  ];

  return (
    <div className="min-h-screen px-4 py-6 lg:px-6 lg:py-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A07840]">Intelligence workspace</p><h1 className="mt-1 font-['Manrope'] text-3xl font-extrabold tracking-tight">Intelligence Overview</h1><p className="mt-2 text-sm text-slate-500">Monitor opportunities, procurement activity, and AI operations.</p></div>
        <div className="flex items-center gap-2">
          <select value={dateFilter} onChange={event => setDateFilter(event.target.value)} className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold outline-none focus:border-[#D4AF4A]" aria-label="Date filter"><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select>
          <button onClick={props.onForceSync} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50" aria-label="Refresh dashboard"><RefreshCw className="h-4 w-4"/></button>
        </div>
      </div>

      {errorMessage && <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>}

      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-3 xl:grid-cols-5" aria-label="Tender metrics">
        {cards.map(({label,value,icon:Icon,detail}) => (
          <article key={label} className="min-h-36 bg-white p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-500">{label}</span><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#D4AF4A]/10 text-[#A07840]"><Icon className="h-4 w-4"/></span></div>
            <div className="mt-4 font-['JetBrains_Mono'] text-3xl font-bold">{value}</div><p className="mt-2 text-[11px] text-slate-400">{detail}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4"><div><h2 className="font-['Manrope'] text-base font-extrabold">Portal Intelligence</h2><p className="mt-1 text-xs text-slate-400">Indexed tender volume by source</p></div><span className="rounded-md border border-slate-200 px-2 py-1 font-mono text-[10px] text-slate-500">{dateFilter}D</span></div>
          <div className="mt-5 grid gap-5 md:grid-cols-[1fr_180px]">
            <div className="h-52"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData}><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:11}}/><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{fontSize:10}}/><Tooltip/><Bar dataKey="value" fill="#D4AF4A" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div>
            <div className="space-y-3">{barData.map(portal => <div key={portal.name} className="rounded-lg border border-slate-200 p-3"><div className="flex justify-between text-xs"><span className="font-bold">{portal.name}</span><span className="font-mono">{portal.value}</span></div><div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#D4AF4A]" style={{width:tenders.length?`${portal.value/tenders.length*100}%`:'0%'}}/></div></div>)}</div>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-['Manrope'] text-base font-extrabold">AI Eligibility Intelligence</h2>
          {analyzed === 0 ? <div className="mt-5 flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 text-center"><ShieldCheck className="h-6 w-6 text-slate-300"/><p className="mt-3 text-sm font-bold">No eligibility evaluations yet</p><p className="mt-1 max-w-xs text-xs text-slate-400">Run analysis on a tender to populate this view.</p></div> : <div className="mt-4 grid grid-cols-[130px_1fr] items-center gap-4"><div className="h-36"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={eligibilityData} dataKey="value" innerRadius={42} outerRadius={58} stroke="none">{eligibilityData.map(entry=><Cell key={entry.name} fill={entry.color}/>)}</Pie></PieChart></ResponsiveContainer></div><div className="space-y-2">{eligibilityData.map(entry=><div key={entry.name} className="flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-slate-500"><span className="h-2 w-2 rounded-full" style={{background:entry.color}}/>{entry.name}</span><span className="font-mono font-bold">{entry.value}</span></div>)}</div></div>}
        </article>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_.8fr]">
        <LiveActivity logs={logs} status={streamStatus}/>
        <ActiveTasks tasks={tasks} onTriggerDiscovery={props.onTriggerDiscovery} isTriggering={props.isTriggering} onRefreshTasks={props.onRefreshTasks} onRefreshTenders={props.onRefreshTenders} onForceSync={props.onForceSync}/>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-['Manrope'] text-base font-extrabold">Recently Discovered Tenders</h2><p className="mt-1 text-xs text-slate-400">Latest indexed procurement records</p></div><Search className="h-4 w-4 text-slate-400"/></div>
        {tenders.length===0?<div className="px-5 py-12 text-center"><p className="text-sm font-bold">No tenders available</p><p className="mt-1 text-xs text-slate-400">Trigger discovery or wait for the backend to index records.</p></div>:<div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400"><th className="px-5 py-3">Tender</th><th className="px-4 py-3">Portal</th><th className="px-4 py-3">Published</th><th className="px-4 py-3">Closing</th><th className="px-4 py-3">Status</th><th className="px-5 py-3 text-right">Action</th></tr></thead><tbody>{tenders.slice(0,8).map(tender=><tr key={tender.id} className="border-b border-slate-100 text-xs last:border-0 hover:bg-slate-50"><td className="max-w-md px-5 py-3"><button onClick={()=>onTenderSelect(tender)} className="block text-left"><span className="block font-mono text-[10px] text-[#A07840]">{tender.tender_id}</span><span className="mt-1 block max-w-md truncate font-bold">{tender.title}</span></button></td><td className="px-4 py-3 text-slate-500">{tender.source_name}</td><td className="px-4 py-3 text-slate-500">{tender.created_at?new Date(tender.created_at).toLocaleDateString():'-'}</td><td className="px-4 py-3 text-slate-500">{tender.deadline?new Date(tender.deadline).toLocaleDateString():'-'}</td><td className="px-4 py-3"><span className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-bold uppercase">{tender.status}</span></td><td className="px-5 py-3 text-right"><button onClick={()=>onTenderSelect(tender)} className="text-xs font-bold text-[#A07840]">View details</button></td></tr>)}</tbody></table></div>}
      </section>
    </div>
  );
}
