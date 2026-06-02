import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { vehicles, categories } from '../../api';
import { toast } from 'react-toastify';

export default function VehicleForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [cats, setCats] = useState([]);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    defaultValues: { transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 4, status: 'available' },
  });

  useEffect(() => { categories.list().then((d) => setCats(d.data)); }, []);
  useEffect(() => {
    if (!isEdit) return;
    vehicles.get(id).then(({ data }) => reset({
      ...data, category: data.category?._id,
      'location.city': data.location?.city, 'location.address': data.location?.address, 'location.country': data.location?.country,
    }));
  }, [id, isEdit, reset]);

  const submit = async (vals) => {
    const fd = new FormData();
    const flat = { ...vals,
      location: { city: vals['location.city'], address: vals['location.address'], country: vals['location.country'] } };
    delete flat['location.city']; delete flat['location.address']; delete flat['location.country'];
    Object.entries(flat).forEach(([k, v]) => {
      if (k === 'images' && v?.length) [...v].forEach((f) => fd.append('images', f));
      else if (k === 'location') fd.append('location', JSON.stringify(v));
      else if (v !== '' && v != null) fd.append(k, v);
    });
    try {
      if (isEdit) await vehicles.update(id, fd); else await vehicles.create(fd);
      toast.success(isEdit ? 'Updated' : 'Created'); navigate('/admin/vehicles');
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">{isEdit ? 'Edit Vehicle' : 'New Vehicle'}</h1>
      <form className="card p-6 space-y-4" onSubmit={handleSubmit(submit)}>
        <div className="grid grid-cols-2 gap-3">
          <F label="Name"><input className="input" {...register('name', { required: true })}/></F>
          <F label="License plate"><input className="input" {...register('licensePlate', { required: true })}/></F>
          <F label="Make"><input className="input" {...register('make', { required: true })}/></F>
          <F label="Model"><input className="input" {...register('model', { required: true })}/></F>
          <F label="Year"><input type="number" className="input" {...register('year', { required: true, valueAsNumber: true })}/></F>
          <F label="VIN"><input className="input" {...register('vin')}/></F>
          <F label="Category">
            <select className="input" {...register('category', { required: true })}>
              <option value="">Select…</option>
              {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </F>
          <F label="Status">
            <select className="input" {...register('status')}>
              <option>available</option><option>rented</option><option>maintenance</option><option>inactive</option>
            </select>
          </F>
          <F label="Transmission"><select className="input" {...register('transmission')}><option>automatic</option><option>manual</option></select></F>
          <F label="Fuel"><select className="input" {...register('fuelType')}><option>petrol</option><option>diesel</option><option>electric</option><option>hybrid</option></select></F>
          <F label="Seats"><input type="number" className="input" {...register('seats', { valueAsNumber: true })}/></F>
          <F label="Doors"><input type="number" className="input" {...register('doors', { valueAsNumber: true })}/></F>
          <F label="Price/day"><input type="number" step="0.01" className="input" {...register('pricePerDay', { required: true, valueAsNumber: true })}/></F>
          <F label="Deposit"><input type="number" step="0.01" className="input" {...register('deposit', { valueAsNumber: true })}/></F>
          <F label="City"><input className="input" {...register('location.city')}/></F>
          <F label="Country"><input className="input" {...register('location.country')}/></F>
        </div>
        <F label="Address"><input className="input" {...register('location.address')}/></F>
        <F label="Description"><textarea className="input" rows="3" {...register('description')}/></F>
        <F label="Images (multiple)"><input type="file" multiple accept="image/*" {...register('images')}/></F>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
          <button className="btn-primary" disabled={isSubmitting}>{isEdit ? 'Save changes' : 'Create vehicle'}</button>
        </div>
      </form>
    </div>
  );
}
function F({ label, children }) {
  return <label className="block"><span className="text-xs text-slate-500">{label}</span><div className="mt-1">{children}</div></label>;
}
