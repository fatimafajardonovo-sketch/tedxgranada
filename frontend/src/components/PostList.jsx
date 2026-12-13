import { Link } from "react-router-dom";

// Este componente recibe los posts de PostsPage y se encarga de enseñarlos.
function PostList({ posts }) {
  // Si el servidor no ha devuelto ningún post, mostramos un mensaje en vez de tarjetas vacías.
  if (posts.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted">
        Todavía no hay publicaciones.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Recorremos los posts y hacemos una tarjeta para cada uno.
          El _id identifica cada post y ayuda a React a reconocerlo. */}
      {posts.map(
        ({
          _id,
          slug,
          imagen,
          categoria,
          publicado,
          titulo,
          extracto,
          contenido,
          fechaPublicacion,
        }) => (
          <li
            className="min-w-0 overflow-hidden rounded-xl border border-line/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card active:bg-soft"
            key={_id}
          >
            <Link
              aria-label={`Leer publicación: ${titulo}`}
              className="flex h-full flex-col p-5 text-ink no-underline sm:p-6"
              to={`/posts/${slug || _id}`}
            >
              {imagen && (
                <img
                  className="-mx-5 mb-5 aspect-video w-[calc(100%+2.5rem)] bg-soft object-cover sm:-mx-6 sm:w-[calc(100%+3rem)]"
                  src={imagen}
                  alt=""
                  loading="lazy"
                />
              )}
              <div className="flex flex-wrap justify-between gap-2 text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-brand-dark">
                <span>{categoria}</span>
                <span className="text-muted">
                  {publicado ? "Publicado" : "Borrador"}
                </span>
              </div>
              <h3 className="mb-2 mt-3 text-xl font-extrabold leading-tight tracking-[-0.035em]">
                {titulo}
              </h3>
              <p className="mb-4 line-clamp-4 text-sm text-muted">
                {extracto || contenido}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <time
                  className="text-xs text-muted"
                  dateTime={fechaPublicacion}
                >
                  {new Date(fechaPublicacion).toLocaleDateString("es-ES")}
                </time>
                <span className="text-sm font-bold text-brand-dark">
                  Leer artículo <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

export default PostList;
