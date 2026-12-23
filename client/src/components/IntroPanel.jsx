// A photo on one side, and a heading with text and buttons on the other side.
export default function IntroPanel({ title, photo, alt, children }) {
  return (
    <section className="py-2xl">
      <div className="container-page grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-xl lg:gap-3xl items-center">
        <div className="flex flex-col items-start gap-md font-body text-body-md">
          <h2 className="heading text-primary">{title}</h2>
          {children}
        </div>
        <img src={`/images/${photo}.webp`} alt={alt} loading="lazy" className="w-full aspect-[1.6/1] object-cover rounded-lg" />
      </div>
    </section>
  );
}
