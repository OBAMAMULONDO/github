import { useEffect, useState } from 'react';
export default function useCountdown(expiresAt) {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setLeft(Math.max(0, new Date(expiresAt) - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);
  const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
  return `${m}:${String(s).padStart(2,'0')}`;
}
