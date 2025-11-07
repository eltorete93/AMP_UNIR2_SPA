import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const raw = localStorage.getItem('auth:user');
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem('auth:user');
      }
    }
  }, []);

  const login = async (email: string, _password: string) => {
    // Simulación de login: en un escenario real, llamaríamos a la API simulada
    // y validaríamos credenciales. Aquí aceptamos cualquier par email/password.
    const fakeUser: User = { id: crypto.randomUUID(), name: email.split('@')[0] || 'Usuario', email };
    setUser(fakeUser);
    localStorage.setItem('auth:user', JSON.stringify(fakeUser));
    navigate('/perfil');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth:user');
    navigate('/');
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext debe usarse dentro de AuthProvider');
  return ctx;
}


