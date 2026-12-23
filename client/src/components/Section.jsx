export default function Section({ id, title, tinted, children }) {
  return (
    <section id={id} className={`py-2xl ${tinted ? 'bg-neutral border-y border-border' : ''}`}>
      <div className="container-page flex flex-col gap-xl">
        <h2 className="heading text-primary">{title}</h2>
        {children}
      </div>
    </section>
  );
}
