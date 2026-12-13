import { Link } from "react-router-dom";
import PostList from "@/components/PostList";
import useEvents from "@/hooks/useEvents";
import usePageMetadata from "@/hooks/usePageMetadata";
import usePosts from "@/hooks/usePosts";

function getEventTimestamp(event) {
  const timestamp = Date.parse(event.fecha || "");
  if (!Number.isNaN(timestamp)) {
    return timestamp;
  }

  return Number(event.anio) ? new Date(Number(event.anio), 0, 1).getTime() : 0;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(date);
}

function HomePage() {
  const { events, loading: eventsLoading, error: eventsError } = useEvents();
  const { posts, loading: postsLoading, error: postsError } = usePosts();
  usePageMetadata(
    "Ideas que merece la pena difundir",
    "Descubre eventos, ideas y publicaciones de la comunidad TEDxGranada.",
  );

  const orderedEvents = [...events].sort(
    (first, second) => getEventTimestamp(second) - getEventTimestamp(first),
  );
  const featuredEvent = orderedEvents[0];
  const recentEvents = orderedEvents.slice(0, 3);
  const recentPosts = posts
    .filter((post) => post.publicado)
    .sort(
      (first, second) =>
        Date.parse(second.fechaPublicacion || "") -
        Date.parse(first.fechaPublicacion || ""),
    )
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <section
        aria-labelledby="home-title"
        className="grid gap-8 rounded-2xl bg-soft p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14 lg:p-14"
      >
        <div className="min-w-0">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
            TEDxGranada · Ideas que merece la pena difundir
          </p>
          <h1
            className="m-0 text-[1.85rem] font-extrabold leading-[0.98] tracking-[-0.065em] text-ink sm:text-5xl md:text-6xl lg:text-7xl"
            id="home-title"
          >
            Ideas que se sienten,{" "}
            <span className="text-brand">conversaciones que transforman.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Desde Granada compartimos ideas que inspiran, conectan y abren nuevas
            conversaciones.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white no-underline shadow-[var(--shadow-cta)] transition-colors hover:bg-brand-dark active:bg-brand-dark"
              to="/events"
            >
              Explorar ediciones
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-5 py-3 text-sm font-bold text-ink no-underline transition-colors hover:border-brand hover:text-brand-dark active:bg-soft"
              to="/posts"
            >
              Leer el Journal
            </Link>
          </div>
        </div>

        {eventsLoading && (
          <p
            className="grid min-h-72 place-items-center rounded-xl bg-white text-muted sm:min-h-96"
            role="status"
          >
            Cargando la edición destacada...
          </p>
        )}
        {eventsError && (
          <p className="rounded-xl border border-red-200 bg-white p-6 text-red-800" role="alert">
            No se pudo cargar la edición destacada: {eventsError}
          </p>
        )}
        {!eventsLoading && !eventsError && featuredEvent && (
          <article className="relative isolate flex min-h-72 items-end overflow-hidden rounded-xl bg-ink shadow-card sm:min-h-96">
            {featuredEvent.imagenPortada ? (
              <img
                alt={`Imagen de ${featuredEvent.nombre}`}
                className="absolute inset-0 z-0 h-full w-full object-cover"
                fetchPriority="high"
                src={featuredEvent.imagenPortada}
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 grid place-items-center bg-gradient-to-br from-ink to-brand text-3xl font-extrabold text-white"
              >
                TEDxGranada
              </div>
            )}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="relative z-20 w-full p-5 text-white sm:p-7">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.1em] text-rose-200">
                Edición destacada
                {featuredEvent.anio ? ` · ${featuredEvent.anio}` : ""}
              </p>
              <h2 className="m-0 text-2xl font-extrabold leading-tight tracking-[-0.04em] sm:text-3xl">
                {featuredEvent.nombre}
              </h2>
              {featuredEvent.tematica && (
                <p className="mb-0 mt-2 text-sm text-white/85">
                  {featuredEvent.tematica}
                </p>
              )}
              <Link
                className="mt-5 inline-flex min-h-10 items-center rounded-md bg-white px-4 py-2 text-sm font-bold text-ink no-underline transition-colors hover:bg-rose-100 active:bg-rose-100"
                to={`/events/${featuredEvent.slug || featuredEvent._id}`}
              >
                Descubrir la edición <span aria-hidden="true" className="ml-2">↗</span>
              </Link>
            </div>
          </article>
        )}
      </section>

      <section
        aria-label="TEDxGranada en cifras"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">
            Ediciones
          </p>
          <p className="m-0 text-3xl font-extrabold tracking-tight text-ink">
            {eventsLoading ? "—" : events.length}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">
            Publicaciones
          </p>
          <p className="m-0 text-3xl font-extrabold tracking-tight text-ink">
            {postsLoading ? "—" : posts.length}
          </p>
        </div>
        <div className="col-span-2 rounded-xl border border-line bg-white p-5 sm:col-span-1">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">
            Ideas desde Granada
          </p>
          <p className="m-0 text-lg font-extrabold tracking-tight text-brand-dark">
            Para compartir
          </p>
        </div>
      </section>

      <section
        aria-labelledby="home-events-title"
        className="mt-14 scroll-mt-28 sm:mt-20"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
              Archivo de ideas
            </p>
            <h2
              className="m-0 text-3xl font-extrabold leading-tight tracking-[-0.055em] text-ink sm:text-4xl"
              id="home-events-title"
            >
              Ediciones TEDxGranada
            </h2>
          </div>
          <Link
            className="text-sm font-bold text-brand-dark no-underline hover:underline active:text-brand"
            to="/events"
          >
            Ver todas las ediciones <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {eventsLoading && (
          <p className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted" role="status">
            Cargando eventos...
          </p>
        )}
        {eventsError && (
          <p className="rounded-lg border border-red-200 bg-white p-6 text-center text-red-800" role="alert">
            Error: {eventsError}
          </p>
        )}
        {!eventsLoading && !eventsError && recentEvents.length === 0 && (
          <p className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted">
            Todavía no hay eventos publicados.
          </p>
        )}
        {!eventsLoading && !eventsError && recentEvents.length > 0 && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentEvents.map(
              ({
                _id,
                nombre,
                slug,
                imagenPortada,
                tipo,
                anio,
                tematica,
                fecha,
                lugar,
              }) => (
                <li
                  className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card"
                  key={_id}
                >
                  <Link
                    aria-label={`Ver evento ${nombre}`}
                    className="flex h-full flex-col text-ink no-underline focus-visible:outline-offset-[-3px]"
                    to={`/events/${slug || _id}`}
                  >
                    {imagenPortada ? (
                      <img
                        alt={`Imagen de ${nombre}`}
                        className="aspect-[16/9] w-full bg-soft object-cover"
                        loading="lazy"
                        src={imagenPortada}
                      />
                    ) : (
                      <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-ink to-brand text-xl font-extrabold text-white">
                        TEDxGranada
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.08em] text-brand-dark">
                        {tipo || "Evento TEDx"}
                        {anio ? ` · ${anio}` : ""}
                      </p>
                      <h3 className="m-0 text-xl font-extrabold leading-tight tracking-[-0.035em]">
                        {nombre}
                      </h3>
                      {tematica && (
                        <p className="mb-0 mt-2 text-sm text-muted">
                          {tematica}
                        </p>
                      )}
                      <p className="mb-0 mt-auto pt-5 text-sm font-bold text-brand-dark">
                        {formatDate(fecha) || lugar?.ciudad || "Ver edición"}
                        <span aria-hidden="true" className="ml-2">↗</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ),
            )}
          </ul>
        )}
      </section>

      <section
        aria-labelledby="home-posts-title"
        className="mt-14 scroll-mt-28 sm:mt-20"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
              Conversaciones que continúan
            </p>
            <h2
              className="m-0 text-3xl font-extrabold leading-tight tracking-[-0.055em] text-ink sm:text-4xl"
              id="home-posts-title"
            >
              Blog &amp; reflexiones
            </h2>
          </div>
          <Link
            className="text-sm font-bold text-brand-dark no-underline hover:underline active:text-brand"
            to="/posts"
          >
            Ver todas las publicaciones <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {postsLoading && (
          <p className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted" role="status">
            Cargando publicaciones...
          </p>
        )}
        {postsError && (
          <p className="rounded-lg border border-red-200 bg-white p-6 text-center text-red-800" role="alert">
            Error: {postsError}
          </p>
        )}
        {!postsLoading && !postsError && <PostList posts={recentPosts} />}
      </section>

      <section className="mt-14 rounded-2xl bg-ink px-6 py-10 text-center text-white sm:mt-20 sm:px-10 sm:py-14">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-rose-300">
          Comunidad TEDxGranada
        </p>
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-[-0.05em] sm:text-5xl">
          ¿Tienes una idea que merece ser compartida?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/75">
          Descubre las historias de nuestra comunidad y únete a la conversación.
        </p>
        <Link
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-brand-dark active:bg-brand-dark"
          to="/posts"
        >
          Explorar el Journal
        </Link>
      </section>
    </main>
  );
}

export default HomePage;
