import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

type Book = { id: number; title: string; author: string; description?: string };

export default function BookDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch<Book>(`/libros/${id}`, [id]);

  if (loading) return <main className="container section">Cargando libro...</main>;
  if (error) return <main className="container section">Error: {error}</main>;
  if (!data) return <main className="container section">No encontrado</main>;

  return (
    <main className="container section">
      <article className="card">
        <h2 style={{ marginTop: 0 }}>{data.title}</h2>
        <p className="muted">Autor: {data.author}</p>
        {data.description && <p>{data.description}</p>}
        <div style={{ marginTop: 8 }}>
          <Link className="btn" to="/catalogo">Volver al catálogo</Link>
        </div>
      </article>
    </main>
  );
}


