import { Link } from 'react-router-dom';
import { Search, Shield, Clock, Star } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-600 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Rent the perfect car for your journey</h1>
          <p className="mt-4 text-brand-50 max-w-xl mx-auto">Hundreds of vehicles, instant booking, transparent pricing.</p>
          <Link to="/vehicles" className="mt-8 inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-lg font-semibold hover:bg-brand-50">
            <Search size={18}/> Browse vehicles
          </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: Shield, title: 'Fully Insured', text: 'Every rental includes comprehensive insurance.' },
          { icon: Clock,  title: 'Instant Booking', text: 'Reserve in seconds, drive away today.' },
          { icon: Star,   title: 'Top-rated Fleet', text: 'Well-maintained vehicles from trusted brands.' },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-6 text-center">
            <Icon className="mx-auto mb-3 text-brand-600" />
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-slate-600 mt-1">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
