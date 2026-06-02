import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../api';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) { setLoading(false); return; }
    auth.me().then((d) => setUser(d.user)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const login = async (creds) => {
    const { token, user } = await auth.login(creds);
    localStorage.setItem('token', token); setUser(user); return user;
  };
  const register = async (d) => {
    const { token, user } = await auth.register(d);
    localStorage.setItem('token', token); setUser(user); return user;
  };
  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, register, logout, setUser }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
