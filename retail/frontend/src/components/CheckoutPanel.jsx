import { useState } from 'react';
import { ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import { money } from '../lib/format';

export default function CheckoutPanel({ basket, taxRate, onQty, onRemove, onCheckout }) {
  const [method, setMethod] = useState('CASH');
  const subtotal = basket.reduce((s, i) => s + Number(i.product.retail_price) * i.qty, 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex items-center gap-2">
        <ShoppingCart size={18} className="text-rose-500"/>
        <h2 className="font-semibold">Quick Checkout</h2>
        <span className="ml-auto text-xs text-slate-500">{basket.length} items</span>
      </div>

      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
        {basket.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">Click a product to add it.</p>
        ) : basket.map(({ product, qty }) => (
          <div key={product.id} className="p-3 flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{product.name}</div>
              <div className="text-xs text-slate-500">{money(product.retail_price)} × {qty}</div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={()=>onQty(product.id, qty-1)}
                className="w-7 h-7 grid place-items-center rounded border border-slate-200 hover:bg-slate-50">
                <Minus size={12}/>
              </button>
              <span className="w-7 text-center text-sm font-mono">{qty}</span>
              <button onClick={()=>onQty(product.id, qty+1)} disabled={qty>=product.current_stock}
                className="w-7 h-7 grid place-items-center rounded border border-slate-200 hover:bg-slate-50 disabled:opacity-40">
                <Plus size={12}/>
              </button>
              <button onClick={()=>onRemove(product.id)} className="ml-1 text-slate-400 hover:text-rose-500">
                <Trash2 size={14}/>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 space-y-2 border-t border-slate-200 bg-slate-50">
        <Row k="Subtotal" v={money(subtotal)}/>
        <Row k={`Tax (${(taxRate*100).toFixed(0)}%)`} v={money(tax)}/>
        <Row k="Total" v={money(total)} bold/>

        <div className="grid grid-cols-3 gap-1 pt-2">
          {['CASH','CARD','MOBILE'].map(m => (
            <button key={m} onClick={()=>setMethod(m)}
              className={`text-xs py-1.5 rounded-md border ${method===m
                ? 'border-rose-500 bg-rose-50 text-rose-600 font-medium'
                : 'border-slate-200 text-slate-600 hover:bg-white'}`}>
              {m}
            </button>
          ))}
        </div>

        <button onClick={()=>onCheckout(method)} disabled={basket.length===0}
          className="w-full mt-2 py-2.5 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 text-white font-medium disabled:opacity-40">
          Complete Sale
        </button>
      </div>
    </div>
  );
}
function Row({ k, v, bold }) {
  return (
    <div className={`flex justify-between text-sm ${bold ? 'font-semibold text-base text-slate-900' : 'text-slate-600'}`}>
      <span>{k}</span><span>{v}</span>
    </div>
  );
}
