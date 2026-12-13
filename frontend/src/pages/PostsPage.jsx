import { useEffect, useState } from "react";
import { createPost, getPosts } from "@/services/api";
import PostList from "@/components/PostList";
import PostForm from "@/components/PostForm";

function PostsPage() {
  // Aquí guardamos lo que necesita esta página:
  // los posts que llegaron, si todavía estamos esperando y si hubo algún error.
  const [state, setState] = useState({
    posts: [],
    cargando: true,
    error: null,
  });
  const { posts, cargando, error } = state;

  // Al abrir esta página, pedimos los posts reales al servidor.
  // El [] indica que esta carga se hace una vez, al entrar en la página.
  useEffect(() => {
    const controller = new AbortController();

    getPosts({ signal: controller.signal })
      .then((data) => {
        // Si todo va bien, guardamos los posts recibidos para que React los muestre.
        setState((currentState) => ({ ...currentState, posts: data }));
      })
      .catch((requestError) => {
        // Si algo falla, guardamos el mensaje para poder enseñárselo a la persona usuaria.
        // Si salimos de la página y cancelamos la petición, no mostramos un error.
        if (requestError.name !== "AbortError") {
          setState((currentState) => ({
            ...currentState,
            error: requestError.message,
          }));
        }
      })
      .finally(() => {
        // Tanto si funciona como si falla, dejamos de mostrar "cargando".
        // Si la petición se canceló al salir, ya no hace falta actualizar la página.
        if (!controller.signal.aborted) {
          setState((currentState) => ({ ...currentState, cargando: false }));
        }
      });

    // Si nos vamos de esta página antes de recibir respuesta, cancelamos la petición.
    return () => controller.abort();
  }, []);

  // Esta función se la pasamos al formulario.
  // Primero guarda el post en el servidor y, cuando vuelve creado, lo añade a la lista.
  async function handleCreate(newPost) {
    const createdPost = await createPost(newPost);
    setState((currentState) => ({
      ...currentState,
      // Conservamos los posts que ya teníamos y ponemos el nuevo al principio.
      posts: [createdPost, ...currentState.posts],
    }));
  }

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

        {cargando && (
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

        {!cargando && !error && <PostList posts={posts} />}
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
          <summary className="w-fit cursor-pointer list-none rounded-md bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark [&::-webkit-details-marker]:hidden">
            Crear publicación
          </summary>
          <PostForm onCreate={handleCreate} disabled={cargando} />
        </details>
      </section>
    </main>
  );
}

export default PostsPage;
