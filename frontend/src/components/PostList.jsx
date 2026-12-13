import PostCard from "@/components/PostCard";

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
      {posts.map(({ _id: postId, ...post }) => (
        <PostCard key={postId} postId={postId} {...post} />
      ))}
    </ul>
  );
}

export default PostList;
