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

      {/* THE FOUNDERS */}
      <section className="mx-auto max-w-[1120px] px-8 pb-24 md:px-16 md:pb-28 lg:px-20">
        <SectionLabel align="left">The founders</SectionLabel>

        <div className="grid gap-12 md:grid-cols-2 md:gap-x-[4.5rem] lg:gap-x-20">
          {founders.map((person) => (
            <article key={person.name} className="min-w-0 text-left">
              <h2 className="font-display text-[1.7rem] font-bold tracking-[0.04em] text-navy uppercase md:text-[1.95rem]">
                {person.name}
              </h2>
              <p className="mt-7 text-[15.5px] leading-[1.85] text-body md:mt-8 md:text-[16.5px] md:leading-[1.9]">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
