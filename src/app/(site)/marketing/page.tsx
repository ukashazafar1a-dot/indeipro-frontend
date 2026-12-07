import { GoldButton } from "@/components/ui/GoldButton";
import { images, marketingServices } from "@/lib/content";

export const metadata = { title: "Marketing" };

export default function MarketingPage() {
  return (
    <>
      <div
        className="relative flex min-h-[360px] items-center justify-center px-5 py-20 text-center md:min-h-[420px]"
        style={{
          backgroundImage: `url(${images.marketingHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-navy/65" aria-hidden />
        <div className="relative z-10 max-w-3xl">
          <h1 className="font-display text-4xl leading-tight font-bold text-white md:text-5xl lg:text-6xl">
            Introducing <span className="text-gold">you</span> to the world...
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
            Indie Pro believes in success both on and off the field. We offer a
            full-service marketing team to take your career and brand to the
            next level.
          </p>
        </div>
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
            Marketing Services
          </h2>
          <div className="mt-8">
            <GoldButton href="/contact">Get in touch</GoldButton>
          </div>
        </div>
        <ul className="space-y-4">
          {marketingServices.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 border-b border-navy/10 pb-3 text-base text-navy"
            >
              <span className="text-gold" aria-hidden>
                →
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
