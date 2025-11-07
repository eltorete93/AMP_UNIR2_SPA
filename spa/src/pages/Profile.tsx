import { useAuthContext } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuthContext();
  return (
    <main className="container section">
      <article className="card" style={{ maxWidth: 520 }}>
        <h2 style={{ marginTop: 0 }}>Perfil</h2>
        {user ? (
          <>
            <p><strong>Nombre:</strong> {user.name}</p>
            <p className="muted"><strong>Email:</strong> {user.email}</p>
            <button className="btn" onClick={logout}>Cerrar sesión</button>
          </>
        ) : (
          <p>Sin datos de usuario</p>
        )}
      </article>
    </main>
  );
}


