import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import EventsProvider from "@/context/EventsProvider";
import PostsProvider from "@/context/PostsProvider";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <EventsProvider>
        <PostsProvider>
          <App />
        </PostsProvider>
      </EventsProvider>
    </BrowserRouter>
  </StrictMode>,
);
