import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import api from '../api/client';
import toast from 'react-hot-toast';

export default function Scan() {
  const ref = useRef(null);
  const [asset, setAsset] = useState(null);
  const [manual, setManual] = useState('');

  useEffect(() => {
    let scanner;
    const start = async () => {
      scanner = new Html5Qrcode('reader');
      try {
        await scanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 250 }, async (code) => {
          await lookup(code);
          await scanner.stop();
        });
      } catch (e) { /* no camera */ }
    };
    start();
    return () => { scanner && scanner.getState() === 2 && scanner.stop().catch(()=>{}); };
  }, []);

  const lookup = async (code) => {
    try {
      const { data } = await api.post('/barcode/scan', { barcode: code, device_info: navigator.userAgent });
      setAsset(data.asset);
      toast.success('Asset found: ' + data.asset.asset_name);
    } catch { toast.error('Asset not found for ' + code); }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card">
        <h2 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Scan Barcode</h2>
        <div id="reader" ref={ref} className="w-full"></div>
        <div className="mt-4 flex gap-2">
          <input className="input" placeholder="Or type barcode" value={manual} onChange={e=>setManual(e.target.value)} />
          <button className="btn-primary" onClick={()=>lookup(manual)}>Lookup</button>
        </div>
      </div>
      <div className="card">
        <h2 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Result</h2>
        {!asset && <p className="text-slate-500">Scan or enter a barcode to view asset details.</p>}
        {asset && (
          <div className="space-y-2 text-sm">
            <div><b>Name:</b> {asset.asset_name}</div>
            <div><b>Tag:</b> {asset.asset_tag}</div>
            <div><b>Barcode:</b> {asset.barcode_number}</div>
            <div><b>Status:</b> {asset.status}</div>
            <div><b>Condition:</b> {asset.condition}</div>
          </div>
        )}
      </div>
    </div>
  );
}
