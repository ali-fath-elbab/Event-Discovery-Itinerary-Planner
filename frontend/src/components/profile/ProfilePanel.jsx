export default function ProfilePanel({ id, category, title, compact, children }) {
  return (
    <section id={id} aria-label={title} className={`min-w-0 scroll-mt-24 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${compact ? '' : 'lg:p-8'}`}>
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{category}</p>
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      </header>
      {children}
    </section>
  )
}
