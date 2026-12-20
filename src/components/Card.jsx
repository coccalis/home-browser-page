function Card({ icon: Icon, title, meta, children }) {
  return (
    <section className="flex flex-col rounded-2xl border border-cafe-card-border bg-cafe-card p-5 shadow-cafe backdrop-blur-md">
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-cafe-control text-cafe-accent">
            <Icon size={18} />
          </span>
          <h2 className="text-lg font-medium text-cafe-ink">{title}</h2>
        </div>
        {meta && (
          <span className="font-mono text-[11px] uppercase tracking-widest text-cafe-muted">
            {meta}
          </span>
        )}
      </header>
      {children}
    </section>
  );
}

export default Card;
