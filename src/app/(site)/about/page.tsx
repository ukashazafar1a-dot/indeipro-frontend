import { SectionLabel } from "@/components/ui/SectionLabel";
import { founders } from "@/lib/content";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      {/* OUR APPROACH — layout sampled against live indiepro.com/about */}
      <section className="mx-auto max-w-[980px] px-6 pb-[4.5rem] pt-16 text-center md:px-10 md:pb-24 md:pt-20">
        <SectionLabel>Our approach</SectionLabel>

        <h1 className="mx-auto max-w-[820px] font-display text-[2.6rem] leading-[1.1] font-bold text-navy md:text-[3.5rem] lg:text-[4rem]">
          We elevate athletes beyond the game.
        </h1>

        <div className="mx-auto mt-9 max-w-[520px] space-y-5 text-[16px] leading-[1.75] text-body md:mt-11 md:text-[17px] md:leading-[1.8]">
          <p>
            Indie Pro represents a small number of athletes. On the field, off
            the field, and beyond the game itself.
          </p>
          <p>Founded by the people who have lived the game, not just managed it.</p>
        </div>
      </section>

      {/* THE FOUNDERS — two equal columns, aligned with header edges */}
      <section className="w-full px-6 pb-24 md:px-10 md:pb-28">
        <SectionLabel align="left">The founders</SectionLabel>

        <div className="grid grid-cols-1 items-start gap-y-14 md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
          {founders.map((person) => (
            <article key={person.name} className="min-w-0 text-left">
              <h2 className="font-display text-[1.55rem] leading-none font-bold tracking-[0.02em] text-navy uppercase md:text-[1.85rem] lg:text-[2rem]">
                {person.name}
              </h2>
              <p className="mt-6 text-[15.5px] leading-[1.85] text-body md:mt-7 md:text-[16.5px] md:leading-[1.9]">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
