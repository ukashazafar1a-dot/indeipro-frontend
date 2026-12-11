export default function HomePage() {
  return (
    <section className="flex min-h-[calc(100vh-5.5rem)] flex-col items-center px-5 pb-24 pt-16 text-center sm:px-6 md:px-10 md:pt-20">
      {/* Text centered; gold rule hangs left of the label */}
      <div className="relative mb-5 inline-block">
        <span
          className="absolute top-1/2 right-full mr-3 h-[1.6px] w-[39px] -translate-y-1/2 bg-gold md:mr-4 md:w-[60px]"
          aria-hidden
        />
        <p className="font-display text-[21px] leading-[1.3] font-medium tracking-[5px] text-gold uppercase md:text-[30px] md:leading-none md:tracking-[2.6px]">
          Player-first representation
        </p>
      </div>

      {/* Exact live line breaks:
          ONE ATHLETE
          AT A TIME.
          FOR AS LONG
          AS IT TAKES. */}
      <h1 className="font-display text-[55px] leading-[1.2] font-bold text-navy uppercase md:text-[120px]">
        <span className="block">One athlete</span>
        <span className="block">at a time.</span>
        <span className="mt-5 block text-gold">For as long</span>
        <span className="block text-gold">as it takes.</span>
      </h1>
    </section>
  );
}
