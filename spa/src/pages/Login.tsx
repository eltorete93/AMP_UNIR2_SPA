import type { FormEvent } from 'react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation() as { state?: { from?: Location } };
  const navigate = useNavigate();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      const redirectTo = (location.state?.from as any)?.pathname ?? '/perfil';
      navigate(redirectTo, { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error en login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container section">
      <article className="card form-card">
        <h2 style={{ marginTop: 0 }}>Login</h2>
        <form className="form" onSubmit={onSubmit}>
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="input"
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="button" disabled={loading} type="submit">{loading ? 'Entrando...' : 'Entrar'}</button>
          {error && <p className="muted" style={{ color: '#b91c1c' }}>{error}</p>}
        </form>
      </article>
    </main>
  );
}


