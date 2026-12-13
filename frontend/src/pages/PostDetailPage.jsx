import Markdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import usePageMetadata from "@/hooks/usePageMetadata";
import usePosts from "@/hooks/usePosts";

const MARKDOWN_COMPONENTS = {
  h1: ({ children }) => (
    <h2 className="mb-4 mt-10 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mb-4 mt-10 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-3 mt-8 text-xl font-extrabold tracking-tight text-ink">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-5 text-base leading-8 text-ink/85">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-ink/85">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-6 list-decimal space-y-2 pl-6 text-base leading-7 text-ink/85">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-8 border-l-4 border-brand bg-soft px-5 py-4 text-lg font-semibold leading-relaxed text-ink">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => (
    <a
      className="font-semibold text-brand-dark underline decoration-brand/40 underline-offset-2 hover:decoration-brand active:text-brand"
      href={href}
      rel="noreferrer"
      target={href?.startsWith("http") ? "_blank" : undefined}
    >
      {children}
    </a>
  ),
  img: ({ src, alt }) => (
    <img
      alt={alt || ""}
      className="my-8 h-auto max-h-[34rem] w-full rounded-xl object-cover"
      loading="lazy"
      src={src}
    />
  ),
  hr: () => <hr className="my-8 border-line" />,
};

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(date);
}

function PostDetailPage() {
  const { slug } = useParams();
  const { posts, loading, error } = usePosts();
  const post = posts.find(
    (item) => item.slug === slug || String(item._id) === slug,
  );
  const notFound = !loading && !error && !post;
  usePageMetadata(
    post?.titulo || "Publicación",
    post?.extracto ||
      "Lee ideas, historias y reflexiones de la comunidad TEDxGranada.",
  );

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-dashed border-line bg-white p-6 text-center text-muted" role="status">
          Cargando publicación...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-red-200 bg-white p-6 text-red-800" role="alert">
          No se pudo cargar la publicación: {error}
        </p>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          El Journal de TEDxGranada
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">
          No encontramos esta publicación
        </h1>
        <p className="mt-3 text-muted">
          Puede que el enlace haya cambiado o que la publicación ya no esté disponible.
        </p>
        <Link className="mt-6 inline-flex font-bold text-brand-dark active:text-brand" to="/posts">
          Volver al Journal
        </Link>
      </main>
    );
  }

  const publishedDate = formatDate(post.fechaPublicacion);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Ruta de navegación" className="mb-5 text-sm text-muted">
        <Link className="text-brand-dark no-underline hover:underline" to="/posts">
          Journal
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span className="line-clamp-1">{post.titulo}</span>
      </nav>

      <article>
        <header className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-extrabold uppercase tracking-[0.1em] text-brand-dark">
            {post.categoria && <span>{post.categoria}</span>}
            <span
              className={post.publicado ? "text-emerald-700" : "text-muted"}
            >
              {post.publicado ? "Publicado" : "Borrador"}
            </span>
          </div>
          <h1 className="mb-0 mt-4 text-4xl font-extrabold leading-[1.03] tracking-[-0.06em] text-ink sm:text-6xl">
            {post.titulo}
          </h1>
          {post.extracto && (
            <p className="mb-0 mt-5 text-lg leading-relaxed text-muted sm:text-xl">
              {post.extracto}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-4 text-sm text-muted">
            {publishedDate && (
              <time dateTime={post.fechaPublicacion}>{publishedDate}</time>
            )}
            <span>{post.publicado ? "Artículo" : "Borrador editorial"}</span>
          </div>
        </header>

        {post.imagen && (
          <figure className="mx-auto my-8 max-w-5xl">
            <img
              alt={`Imagen de ${post.titulo}`}
              className="aspect-[16/9] max-h-[34rem] w-full rounded-xl bg-soft object-cover shadow-card"
              fetchPriority="high"
              loading="eager"
              src={post.imagen}
            />
          </figure>
        )}

        <div className="mx-auto mt-8 max-w-3xl">
          <Markdown components={MARKDOWN_COMPONENTS}>
            {post.contenido || post.extracto || ""}
          </Markdown>
          <footer className="mt-10 border-t border-line pt-6">
            <Link
              className="inline-flex min-h-11 items-center rounded-md border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink no-underline transition-colors hover:border-brand hover:text-brand-dark active:bg-soft"
              to="/posts"
            >
              <span aria-hidden="true" className="mr-2">←</span>
              Volver al Journal
            </Link>
          </footer>
        </div>
      </article>
    </main>
  );
}

export default PostDetailPage;
