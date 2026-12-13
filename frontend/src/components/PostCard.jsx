import { Link } from "react-router-dom";

function PostCard({
  postId,
  slug,
  imagen,
  categoria,
  publicado,
  titulo,
  extracto,
  contenido,
  fechaPublicacion,
}) {
  return (
    <li className="min-w-0 overflow-hidden rounded-xl border border-line/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card active:bg-soft">
      <Link
        aria-label={`Leer publicación: ${titulo}`}
        className="flex h-full flex-col p-5 text-ink no-underline sm:p-6"
        to={`/posts/${slug || postId}`}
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
          <time className="text-xs text-muted" dateTime={fechaPublicacion}>
            {new Date(fechaPublicacion).toLocaleDateString("es-ES")}
          </time>
          <span className="text-sm font-bold text-brand-dark">
            Leer artículo <span aria-hidden="true">↗</span>
          </span>
        </div>
      </Link>
    </li>
  );
}

export default PostCard;
