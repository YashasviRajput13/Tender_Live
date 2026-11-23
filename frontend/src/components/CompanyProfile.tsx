import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { Company, Project } from '../types';

interface CompanyProfileProps { company: Company|null; onSaveProfile:(profile:any)=>Promise<boolean>; saving:boolean }

export default function CompanyProfile({company,onSaveProfile,saving}:CompanyProfileProps){
  const [name,setName]=useState(company?.name||''); const [industry,setIndustry]=useState(company?.industry||''); const [turnover,setTurnover]=useState(company?.turnover||0);
  const [registration,setRegistration]=useState(company?.registration_numbers||''); const [certifications,setCertifications]=useState(company?.certifications||''); const [gst,setGst]=useState(company?.gst_details||'');
  const [msme,setMsme]=useState(company?.msme_status||false); const [team,setTeam]=useState(company?.team_strength||1);
  const [geo,setGeo]=useState(company?.geographic_coverage||[]); const [categories,setCategories]=useState(company?.required_categories||[]); const [projects,setProjects]=useState<Project[]>(company?.past_projects||[]);
  const [geoInput,setGeoInput]=useState(''); const [categoryInput,setCategoryInput]=useState(''); const [saveError,setSaveError]=useState('');

  useEffect(()=>{if(company){setName(company.name||'');setIndustry(company.industry||'');setTurnover(company.turnover||0);setRegistration(company.registration_numbers||'');setCertifications(company.certifications||'');setGst(company.gst_details||'');setMsme(company.msme_status||false);setTeam(company.team_strength||1);setGeo(company.geographic_coverage||[]);setCategories(company.required_categories||[]);setProjects(company.past_projects||[]);} },[company]);

  const submit=async(event:React.FormEvent)=>{event.preventDefault();setSaveError('');const ok=await onSaveProfile({name,industry,turnover:Number(turnover),registration_numbers:registration,certifications,gst_details:gst,msme_status:msme,team_strength:Number(team),geographic_coverage:geo,required_categories:categories,past_projects:projects});if(!ok)setSaveError('Unable to save company profile.');};
  const completeness=[name,industry,turnover,registration,certifications,gst,team>0,geo.length>0,categories.length>0,projects.length>0].filter(Boolean).length;
  const percent=Math.round(completeness/10*100);
  const addTag=(value:string,list:string[],setList:(value:string[])=>void,clear:()=>void)=>{if(value.trim()&&!list.includes(value.trim())){setList([...list,value.trim()]);clear();}};

  return (
    <form onSubmit={submit} className="min-h-screen px-4 py-6 lg:px-6 lg:py-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A07840]">Enterprise profile</p><h1 className="mt-1 font-['Manrope'] text-3xl font-extrabold tracking-tight">Company Profile</h1><p className="mt-2 text-sm text-slate-500">Maintain capabilities used for eligibility evaluation.</p></div><button disabled={saving} className="h-10 rounded-lg bg-[#111827] px-5 text-sm font-extrabold text-white disabled:opacity-50">{saving?'Saving...':'Save profile'}</button></div>
      {saveError&&<p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{saveError}</p>}
      <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-center gap-2 border-b border-slate-100 pb-4"><Building2 className="h-4 w-4 text-[#A07840]"/><h2 className="font-['Manrope'] text-base font-extrabold">Business information</h2></div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[{label:'Company name',value:name,set:setName},{label:'Industry sector',value:industry,set:setIndustry},{label:'Annual turnover (₹ lakhs)',value:String(turnover),set:(v:string)=>setTurnover(Number(v)),number:true},{label:'Registration numbers',value:registration,set:setRegistration},{label:'GST registration',value:gst,set:setGst},{label:'Team strength',value:String(team),set:(v:string)=>setTeam(Number(v)),number:true},{label:'Certifications',value:certifications,set:setCertifications}].map(field=><label key={field.label} className="text-xs font-bold text-slate-600">{field.label}<input required={field.label==='Company name'} type={field.number?'number':'text'} value={field.value} onChange={event=>field.set(event.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#D4AF4A]"/></label>)}
            </div>
            <label className="mt-4 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-bold"><input type="checkbox" checked={msme} onChange={event=>setMsme(event.target.checked)} className="h-4 w-4 accent-[#D4AF4A]"/>Registered as MSME Enterprise</label>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-['Manrope'] text-base font-extrabold">Geographic coverage</h2><div className="mt-4 flex gap-2"><input value={geoInput} onChange={event=>setGeoInput(event.target.value)} placeholder="Add location" className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm outline-none"/><button type="button" onClick={()=>addTag(geoInput,geo,setGeo,()=>setGeoInput(''))} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200"><Plus className="h-4 w-4"/></button></div><div className="mt-3 flex flex-wrap gap-2">{geo.map((item,index)=><span key={item} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs">{item}<button type="button" onClick={()=>setGeo(geo.filter((_,i)=>i!==index))}><Trash2 className="h-3 w-3 text-slate-400"/></button></span>)}</div></div>
            <div className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-['Manrope'] text-base font-extrabold">Business categories</h2><div className="mt-4 flex gap-2"><input value={categoryInput} onChange={event=>setCategoryInput(event.target.value)} placeholder="Add category" className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm outline-none"/><button type="button" onClick={()=>addTag(categoryInput,categories,setCategories,()=>setCategoryInput(''))} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200"><Plus className="h-4 w-4"/></button></div><div className="mt-3 flex flex-wrap gap-2">{categories.map((item,index)=><span key={item} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs">{item}<button type="button" onClick={()=>setCategories(categories.filter((_,i)=>i!==index))}><Trash2 className="h-3 w-3 text-slate-400"/></button></span>)}</div></div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-['Manrope'] text-base font-extrabold">Past experience</h2>
              <span className="text-xs text-slate-400">{projects.length} projects</span>
            </div>
            <div className="mt-4 space-y-3">
              {projects.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 py-8 text-center text-xs text-slate-400">No past projects recorded.</p>
              ) : projects.map((project,index)=>(
                <div key={`${project.title}-${index}`} className="grid gap-2 rounded-lg border border-slate-200 p-3 md:grid-cols-[1fr_180px_120px_32px] md:items-center">
                  <div><div className="text-sm font-bold">{project.title}</div><div className="mt-1 text-xs text-slate-500">{project.client}</div></div>
                  <div className="text-xs text-slate-500">{project.value ? `₹${project.value.toLocaleString()}` : 'Value unavailable'}</div>
                  <div className="text-xs text-slate-500">{project.year}</div>
                  <button type="button" onClick={()=>setProjects(projects.filter((_,i)=>i!==index))} className="grid h-8 w-8 place-items-center text-slate-400 hover:text-red-500"><Trash2 className="h-4 w-4"/></button>
                </div>
              ))}
            </div>
          </section>
        </div>
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><h2 className="font-['Manrope'] text-sm font-extrabold">Profile completeness</h2><CheckCircle2 className="h-4 w-4 text-emerald-600"/></div><div className="mt-5 flex items-end gap-2"><span className="font-['JetBrains_Mono'] text-4xl font-bold">{percent}%</span><span className="pb-1 text-xs text-slate-400">complete</span></div><div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#D4AF4A]" style={{width:`${percent}%`}}/></div><div className="mt-5 space-y-2 text-xs text-slate-500"><p>• Company identity</p><p>• Registration and GST</p><p>• Categories and geography</p><p>• Past project experience</p></div></aside>
      </div>
    </form>
  );
}
