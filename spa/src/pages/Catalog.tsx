import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

type Book = { id: number; title: string; author: string };

export default function Catalog() {
  const { data, loading, error } = useFetch<Book[]>('/libros', []);

  if (loading) return <main className="container section">Cargando libros...</main>;
  if (error) return <main className="container section">Error: {error}</main>;

  return (
    <main className="container section">
      <h2 style={{ marginTop: 0 }}>Catálogo</h2>
      <div className="grid">
        {(data ?? []).map((b) => (
          <article className="card" key={b.id}>
            <h3>{b.title}</h3>
            <p className="muted">{b.author}</p>
            <div style={{ marginTop: 8 }}>
              <Link className="btn" to={`/libro/${b.id}`}>Ver detalle</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}


