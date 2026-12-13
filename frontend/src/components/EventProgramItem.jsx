function EventProgramItem({
  titulo,
  horaInicio,
  duracionMinutos,
  tipo,
}) {
  return (
    <li className="grid gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-[6rem_1fr] sm:p-5">
      <div className="text-sm font-extrabold text-brand-dark">
        {horaInicio || "En agenda"}
        {duracionMinutos ? ` · ${duracionMinutos} min` : ""}
      </div>
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">
          {(tipo || "actividad").replaceAll("_", " ")}
        </p>
        <h3 className="m-0 text-lg font-bold text-ink">{titulo}</h3>
      </div>
    </li>
  );
}

export default EventProgramItem;
