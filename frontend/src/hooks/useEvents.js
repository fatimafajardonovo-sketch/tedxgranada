import { useContext } from "react";
import { EventsContext } from "@/context/EventsContext";

function useEvents() {
  const context = useContext(EventsContext);

  if (context === null) {
    throw new Error("useEvents debe utilizarse dentro de EventsProvider.");
  }

  return context;
}

export default useEvents;
