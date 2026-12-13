import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "@/components/Header";

const EventsPage = lazy(() => import("@/pages/EventsPage"));
const PostsPage = lazy(() => import("@/pages/PostsPage"));
const CreateEventPage = lazy(() => import("@/pages/CreateEventPage"));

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
          <Route path="/" element={<EventsPage />} />
          <Route path="/events/new" element={<CreateEventPage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
