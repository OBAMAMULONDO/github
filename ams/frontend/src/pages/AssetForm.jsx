import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import toast from 'react-hot-toast';

export default function AssetForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ asset_tag:'', barcode_number:'', asset_name:'', description:'', status:'active', condition:'good', purchase_cost:0 });
  const { data: cats=[] } = useQuery({ queryKey:['categories'], queryFn:()=>api.get('/categories').then(r=>r.data) });
  const { data: locs=[] } = useQuery({ queryKey:['locations'], queryFn:()=>api.get('/locations').then(r=>r.data) });
  const { data: deps=[] } = useQuery({ queryKey:['departments'], queryFn:()=>api.get('/departments').then(r=>r.data) });

  useEffect(() => {
    if (id) api.get('/assets/'+id).then(r=>setForm(r.data));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (id) await api.put('/assets/'+id, form);
      else await api.post('/assets', form);
      toast.success('Saved'); nav('/assets');
    } catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };

  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  return (
    <form onSubmit={submit} className="card max-w-3xl space-y-4">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{id?'Edit':'New'} Asset</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">Asset Tag</label><input className="input" value={form.asset_tag||''} onChange={e=>set('asset_tag',e.target.value)} /></div>
        <div><label className="label">Barcode</label><input className="input" value={form.barcode_number||''} onChange={e=>set('barcode_number',e.target.value)} placeholder="Auto if blank" /></div>
        <div className="md:col-span-2"><label className="label">Name</label><input className="input" value={form.asset_name||''} onChange={e=>set('asset_name',e.target.value)} required /></div>
        <div className="md:col-span-2"><label className="label">Description</label><textarea className="input" rows="3" value={form.description||''} onChange={e=>set('description',e.target.value)} /></div>
        <div><label className="label">Category</label><select className="input" value={form.category_id||''} onChange={e=>set('category_id',e.target.value)}><option value="">—</option>{cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div><label className="label">Location</label><select className="input" value={form.location_id||''} onChange={e=>set('location_id',e.target.value)}><option value="">—</option>{locs.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div><label className="label">Department</label><select className="input" value={form.department_id||''} onChange={e=>set('department_id',e.target.value)}><option value="">—</option>{deps.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div><label className="label">Status</label><select className="input" value={form.status} onChange={e=>set('status',e.target.value)}>{['active','assigned','maintenance','retired','lost','damaged'].map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className="label">Condition</label><select className="input" value={form.condition} onChange={e=>set('condition',e.target.value)}>{['new','good','fair','poor'].map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className="label">Purchase Cost</label><input type="number" className="input" value={form.purchase_cost||0} onChange={e=>set('purchase_cost',e.target.value)} /></div>
      </div>
      <div className="flex gap-3"><button className="btn-primary">Save</button><button type="button" className="btn-ghost" onClick={()=>nav(-1)}>Cancel</button></div>
    </form>
  );
}
