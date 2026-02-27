function ComponentCard({ item }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-soft backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <header className="mb-3 flex items-center gap-3">
        <span className="text-2xl" aria-hidden="true">
          {item.emoji}
        </span>
        <h3 className="text-base font-semibold text-slate-900">{item.label}</h3>
      </header>

      <p className="mb-3 break-all rounded-lg bg-slate-100 px-3 py-2 font-mono text-sm text-slate-800">{item.value}</p>
      <p className="text-sm leading-6 text-slate-600">{item.explanation}</p>
    </article>
  );
}

export default ComponentCard;
