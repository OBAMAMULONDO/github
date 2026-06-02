import { useEffect, useState } from 'react';
import api from '../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Analytics() {
  const [rev, setRev] = useState([]);
  const [traffic, setTraffic] = useState([]);
  useEffect(() => {
    api.get('/analytics/revenue').then(r => setRev(r.data.reverse()));
    api.get('/analytics/traffic').then(r => setTraffic(r.data.reverse()));
  }, []);
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
        <h3 className="font-bold mb-2">Revenue (last 30 days)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={rev}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="day"/><YAxis/><Tooltip/>
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6"/>
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white dark:bg-slate-800 p-4 rounded shadow">
        <h3 className="font-bold mb-2">Vehicle Traffic</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={traffic}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="day"/><YAxis/><Tooltip/>
            <Bar dataKey="reservations" fill="#10b981"/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
