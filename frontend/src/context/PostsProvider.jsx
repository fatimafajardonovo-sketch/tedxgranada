import { useEffect, useState } from "react";
import { createPost, getPosts } from "@/services/api";
import { PostsContext } from "@/context/PostsContext";

function PostsProvider({ children }) {
  const [state, setState] = useState({
    posts: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    getPosts({ signal: controller.signal })
      .then((posts) => {
        setState((currentState) => ({ ...currentState, posts }));
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setState((currentState) => ({
            ...currentState,
            error: requestError.message,
          }));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setState((currentState) => ({ ...currentState, loading: false }));
        }
      });

    return () => controller.abort();
  }, []);

  async function addPost(newPost) {
    const createdPost = await createPost(newPost);
    setState((currentState) => ({
      ...currentState,
      posts: [createdPost, ...currentState.posts],
      error: null,
    }));
    return createdPost;
  }

  return (
    <PostsContext.Provider value={{ ...state, addPost }}>
      {children}
    </PostsContext.Provider>
  );
}

export default PostsProvider;
