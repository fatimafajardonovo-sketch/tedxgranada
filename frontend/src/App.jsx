import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "@/components/Header";
import "./App.css";

const EventsPage = lazy(() => import("@/pages/EventsPage"));

function App() {
  return (
    <BrowserRouter>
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
          </Routes>
        </Suspense>
      </>
    </BrowserRouter>
  );
}

export default App;
