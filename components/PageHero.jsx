export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="grid-bg relative overflow-hidden bg-ink text-white">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>}
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-24 bg-ember" />
    </section>
  );
}
