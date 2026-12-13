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
      {posts.map((post) => (
        <li
          className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card sm:p-6"
          key={post._id}
        >
          {post.imagen && (
            <img
              className="-mx-5 mb-5 aspect-video w-[calc(100%+2.5rem)] bg-soft object-cover sm:-mx-6 sm:w-[calc(100%+3rem)]"
              src={post.imagen}
              alt=""
              loading="lazy"
            />
          )}
          <div className="flex flex-wrap justify-between gap-2 text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-brand-dark">
            {/* Indicamos de qué tipo es y si está publicado o sigue como borrador. */}
            <span>{post.categoria}</span>
            <span className="text-muted">
              {post.publicado ? "Publicado" : "Borrador"}
            </span>
          </div>
          <h3 className="mb-2 mt-3 text-xl font-extrabold leading-tight tracking-[-0.035em] text-ink">
            {post.titulo}
          </h3>
          {/* Preferimos el texto corto; si no existe, enseñamos el contenido del post. */}
          <p className="mb-4 line-clamp-4 text-sm text-muted">
            {post.extracto || post.contenido}
          </p>
          {/* Mostramos la fecha con el formato habitual en español. */}
          <time
            className="mt-auto text-xs text-muted"
            dateTime={post.fechaPublicacion}
          >
            {new Date(post.fechaPublicacion).toLocaleDateString("es-ES")}
          </time>
        </li>
      ))}
    </ul>
  );
}

export default PostList;
