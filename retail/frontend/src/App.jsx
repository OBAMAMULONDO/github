import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingCart, DollarSign, TrendingUp, PackageX, Store } from 'lucide-react';
import api from './lib/api';
import { money, pct } from './lib/format';
import MetricCard from './components/MetricCard';
import ProductGrid from './components/ProductGrid';
import CheckoutPanel from './components/CheckoutPanel';
import ProfitTable from './components/ProfitTable';

const TAX_RATE = 0.08;

export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [metrics, setMetrics] = useState({ daily_sales:0, profit_margin_pct:0, out_of_stock:0, total_profit:0 });
  const [profit, setProfit] = useState([]);
  const [basket, setBasket] = useState([]); // [{product, qty}]
  const [toast, setToast] = useState(null);

  const refresh = async () => {
    const [p, m, pr] = await Promise.all([
      api.get('/products'),
      api.get('/dashboard/metrics'),
      api.get('/dashboard/profit-by-product'),
    ]);
    setProducts(p.data); setMetrics(m.data); setProfit(pr.data);
  };
  useEffect(() => { refresh().catch(console.error); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.SKU.toLowerCase().includes(q) ||
      (p.barcode || '').includes(q)
    );
  }, [products, query]);

  const addToBasket = (product) => {
    if (product.current_stock <= 0) return;
    setBasket(b => {
      const existing = b.find(i => i.product.id === product.id);
      if (existing) {
        if (existing.qty >= product.current_stock) return b;
        return b.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...b, { product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    setBasket(b => b.flatMap(i => {
      if (i.product.id !== id) return [i];
      const n = Math.max(0, Math.min(qty, i.product.current_stock));
      return n === 0 ? [] : [{ ...i, qty: n }];
    }));
  };

  const removeItem = (id) => setBasket(b => b.filter(i => i.product.id !== id));

  const checkout = async (payment_method) => {
    if (basket.length === 0) return;
    try {
      const { data } = await api.post('/sales/checkout', {
        payment_method,
        items: basket.map(i => ({ product_id: i.product.id, quantity: i.qty })),
      });
      setBasket([]);
      setToast(`Sale ${data.transaction_uid} · ${money(data.total)}`);
      setTimeout(() => setToast(null), 3500);
      refresh();
    } catch (e) {
      setToast(e.response?.data?.error || 'Checkout failed');
      setTimeout(() => setToast(null), 3500);
    }
  };

  return (
    <div className="min-h-screen text-slate-800">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 grid place-items-center text-white">
              <Store size={20}/>
            </div>
            <div>
              <h1 className="text-lg font-semibold">Retail Inventory Portal</h1>
              <p className="text-xs text-slate-500">Point-of-sale dashboard</p>
            </div>
          </div>
          <div className="relative w-80 max-w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={query} onChange={e=>setQuery(e.target.value)}
              placeholder="Search by name, SKU or barcode…"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-rose-500 bg-slate-50"/>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MetricCard icon={<DollarSign/>}  label="Daily Sales" value={money(metrics.daily_sales)}  tone="emerald"/>
            <MetricCard icon={<TrendingUp/>}  label="Profit Margin" value={pct(metrics.profit_margin_pct)} sub={money(metrics.total_profit)+' profit'} tone="indigo"/>
            <MetricCard icon={<PackageX/>}    label="Out of Stock"  value={metrics.out_of_stock} tone="rose"/>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold">Catalog</h2>
              <span className="text-xs text-slate-500">{filtered.length} of {products.length}</span>
            </div>
            <ProductGrid products={filtered} onAdd={addToBasket}/>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold">Profit Margin by Product</h2>
              <span className="text-xs text-slate-500">All-time</span>
            </div>
            <ProfitTable rows={profit}/>
          </section>
        </div>

        <aside className="lg:sticky lg:top-6 self-start">
          <CheckoutPanel basket={basket} taxRate={TAX_RATE}
            onQty={updateQty} onRemove={removeItem} onCheckout={checkout}/>
        </aside>
      </main>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
