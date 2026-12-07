import { SectionLabel } from "@/components/ui/SectionLabel";
import { founders } from "@/lib/content";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      {/* OUR APPROACH */}
      <section className="mx-auto max-w-[900px] px-6 pb-20 pt-[4.5rem] text-center md:px-12 md:pb-24 md:pt-28">
        <SectionLabel>Our approach</SectionLabel>

        <h1 className="mx-auto max-w-[780px] font-display text-[2.5rem] leading-[1.12] font-bold tracking-[-0.01em] text-navy md:text-[3.4rem] lg:text-[3.85rem]">
          We elevate athletes beyond the game.
        </h1>

        <div className="mx-auto mt-10 max-w-[420px] space-y-6 text-[16px] leading-[1.85] font-normal text-body md:mt-12 md:text-[17px]">
          <p>
            Indie Pro represents a small number of athletes. On the field, off
            the field, and beyond the game itself.
          </p>
          <p>Founded by the people who have lived the game, not just managed it.</p>
        </div>
      </section>

      {/* THE FOUNDERS */}
      <section className="mx-auto max-w-[1180px] px-8 pb-28 md:px-14 md:pb-32 lg:px-16">
        <SectionLabel align="left">The founders</SectionLabel>

        <div className="grid gap-14 md:grid-cols-2 md:gap-x-20 lg:gap-x-24">
          {founders.map((person) => (
            <article key={person.name} className="min-w-0">
              <h2 className="font-display text-[1.75rem] font-bold tracking-[0.06em] text-navy uppercase md:text-[2rem]">
                {person.name}
              </h2>
              <p className="mt-8 text-[16px] leading-[1.9] font-normal text-body md:mt-9 md:text-[17px]">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
