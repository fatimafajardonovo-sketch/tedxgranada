import PostList from "@/components/PostList";
import PostForm from "@/components/PostForm";
import usePageMetadata from "@/hooks/usePageMetadata";
import usePosts from "@/hooks/usePosts";

function PostsPage() {
  const { posts, loading, error, addPost } = usePosts();
  usePageMetadata(
    "El Journal",
    "Ideas, historias y reflexiones de la comunidad TEDxGranada.",
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <section
        aria-labelledby="posts-title"
        className="border-b border-line py-8 sm:py-12"
      >
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          Publicaciones &amp; ensayos
        </p>
        <h1
          className="m-0 text-[2.7rem] font-extrabold leading-none tracking-[-0.07em] text-ink sm:text-6xl lg:text-7xl"
          id="posts-title"
        >
          El Journal de TEDxGranada
        </h1>
        <p className="mt-5 max-w-3xl text-base text-muted sm:text-lg">
          Ideas, historias y reflexiones de nuestra comunidad. Lee las
          publicaciones y descubre nuevas perspectivas desde Granada.
        </p>
      </section>

      <section
        aria-labelledby="posts-list-title"
        className="mt-14 scroll-mt-28 sm:mt-20"
      >
        <div className="mb-6">
          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
              Lecturas para compartir
            </p>
            <h2
              className="m-0 text-3xl font-extrabold leading-tight tracking-[-0.055em] text-ink sm:text-4xl"
              id="posts-list-title"
            >
              Publicaciones recientes
            </h2>
          </div>
        </div>

        {loading && (
          <p
            className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted"
            role="status"
          >
            Cargando publicaciones...
          </p>
        )}

        {error && (
          <p
            className="rounded-lg border border-red-200 bg-white p-6 text-center text-red-800"
            role="alert"
          >
            Error: {error}
          </p>
        )}

        {!loading && !error && <PostList posts={posts} />}
      </section>

      <section
        aria-labelledby="post-create-title"
        className="mt-14 grid gap-6 rounded-xl bg-ink p-6 text-white sm:mt-16 sm:p-10"
      >
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-rose-300">
            Comunidad TEDxGranada
          </p>
          <h2
            className="m-0 text-3xl font-extrabold tracking-[-0.055em] text-white sm:text-4xl"
            id="post-create-title"
          >
            ¿Tienes una idea que compartir?
          </h2>
          <p className="mt-3 text-white/75">
            Prepara una publicación para añadirla al Journal.
          </p>
        </div>
        <details className="min-w-0">
          <summary className="w-fit cursor-pointer list-none rounded-md bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark active:bg-brand-dark [&::-webkit-details-marker]:hidden">
            Crear publicación
          </summary>
          <PostForm onCreate={addPost} disabled={loading} />
        </details>
      </section>
    </main>
  );
}

export default PostsPage;
