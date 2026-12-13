import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "@/components/Header";

const HomePage = lazy(() => import("@/pages/HomePage"));
const EventsPage = lazy(() => import("@/pages/EventsPage"));
const PostsPage = lazy(() => import("@/pages/PostsPage"));
const CreateEventPage = lazy(() => import("@/pages/CreateEventPage"));
const EventDetailPage = lazy(() => import("@/pages/EventDetailPage"));
const PostDetailPage = lazy(() => import("@/pages/PostDetailPage"));

function App() {
  return (
    <>
      <Header />
      <Suspense
        fallback={
          <p
            className="mx-auto my-6 w-full max-w-7xl px-4 text-center text-muted"
            role="status"
          >
            Cargando página...
          </p>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/new" element={<CreateEventPage />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/:slug" element={<PostDetailPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
