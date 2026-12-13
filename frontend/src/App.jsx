import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "@/components/Header";
import "./App.css";

const EventsPage = lazy(() => import("@/pages/EventsPage"));
const PostsPage = lazy(() => import("@/pages/PostsPage"));
const CreateEventPage = lazy(() => import("@/pages/CreateEventPage"));

function App() {
  return (
    <>
      <Header />
      <Suspense
        fallback={
          <p className="events-message" role="status">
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
