import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

export default function NavBar() {
  const { isAuthenticated, logout } = useAuthContext();
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <Link to="/">Nexus</Link>
        </div>
        <nav className="nav-links">
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/coworking">Co-working</Link>
          <Link to="/cafeteria">Cafetería</Link>
          <Link to="/perfil">Perfil</Link>
        </nav>
        <div className="spacer" />
        {!isAuthenticated ? (
          <Link className="btn" to="/login">Login</Link>
        ) : (
          <button className="btn" onClick={logout}>Salir</button>
        )}
      </div>
    </header>
  );
}


