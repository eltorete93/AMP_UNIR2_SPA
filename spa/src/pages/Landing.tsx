import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <main className="container hero">
      <h1>Librería universitaria Nexus</h1>
      <p className="muted">Venta de libros, zona de co-working y cafetería.</p>
      <div className="actions" style={{ marginTop: 12 }}>
        <Link className="btn btn-primary" to="/catalogo">Ver catálogo</Link>
        <Link className="btn" to="/coworking">Co-working</Link>
        <Link className="btn" to="/cafeteria">Cafetería</Link>
      </div>
    </main>
  );
}


