import { Plus } from 'lucide-react';
import { money } from '../lib/format';

export default function ProductGrid({ products, onAdd }) {
  if (products.length === 0)
    return <p className="p-8 text-center text-slate-500 text-sm">No products match your search.</p>;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4">
      {products.map(p => {
        const oos = p.current_stock <= 0;
        const low = p.current_stock > 0 && p.current_stock < 10;
        return (
          <button
            key={p.id}
            disabled={oos}
            onClick={() => onAdd(p)}
            className={`text-left rounded-xl border p-3 transition group ${oos
              ? 'border-slate-200 opacity-50 cursor-not-allowed'
              : 'border-slate-200 hover:border-rose-400 hover:shadow-sm'}`}
          >
            <div className="flex justify-between items-start">
              <span className="font-medium text-sm leading-tight">{p.name}</span>
              {!oos && (
                <span className="opacity-0 group-hover:opacity-100 text-rose-500 transition">
                  <Plus size={16}/>
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 mt-1">{p.SKU}</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-semibold">{money(p.retail_price)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                oos ? 'bg-rose-100 text-rose-700'
                  : low ? 'bg-amber-100 text-amber-700'
                  : 'bg-emerald-100 text-emerald-700'}`}>
                {oos ? 'Out' : `${p.current_stock} in stock`}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
