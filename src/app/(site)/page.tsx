export default function HomePage() {
  return (
    <section className="flex min-h-[calc(100vh-5.5rem)] flex-col items-center justify-center px-5 pb-24 pt-10 text-center md:px-10">
      <p className="mb-5 flex items-center gap-3 text-[12px] font-medium tracking-[0.28em] text-gold uppercase md:mb-7">
        <span className="inline-block h-px w-8 bg-gold" aria-hidden />
        Player-first representation
      </p>
      <h1 className="max-w-[1100px] font-display text-[clamp(2.75rem,8.5vw,7.25rem)] leading-[0.9] font-bold tracking-[-0.02em] text-navy uppercase">
        <span className="block">One athlete</span>
        <span className="block">at a time.</span>
        <span className="mt-1 block text-gold md:mt-2">For as long</span>
        <span className="block text-gold">as it takes.</span>
      </h1>
    </section>
  );
}
