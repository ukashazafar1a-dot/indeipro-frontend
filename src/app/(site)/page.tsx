export default function HomePage() {
  return (
    <section className="flex min-h-[calc(100vh-5.5rem)] flex-col items-center justify-center px-6 pb-24 pt-10 text-center md:px-10">
      <p className="mb-6 flex items-center gap-3 text-[15px] font-medium tracking-[0.28em] text-gold uppercase md:mb-8 md:text-[16px]">
        <span className="inline-block h-px w-8 bg-gold" aria-hidden />
        Player-first representation
      </p>
      <h1 className="max-w-[1100px] font-display text-[clamp(2.75rem,8.5vw,7.25rem)] leading-[1.08] font-bold tracking-[0.02em] text-navy uppercase">
        <span className="block">One athlete</span>
        <span className="mt-1 block md:mt-2">at a time.</span>
        <span className="mt-4 block text-gold md:mt-5">For as long</span>
        <span className="mt-1 block text-gold md:mt-2">as it takes.</span>
      </h1>
    </section>
  );
}
