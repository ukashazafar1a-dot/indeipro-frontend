import { SectionLabel } from "@/components/ui/SectionLabel";
import { founders } from "@/lib/content";

export const metadata = { title: "About" };

/** Live Elementor uses Helvetica weight 100 / #182C52 for approach body */
const approachBody =
  "mx-auto mt-8 max-w-[970px] space-y-8 text-center font-[Helvetica,Arial,sans-serif] text-[20px] leading-[34px] font-thin text-[#182c52] md:mt-10 md:space-y-[30px] md:text-[34px] md:leading-[57.8px]";

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto w-full px-5 pb-[4.5rem] pt-16 text-center sm:px-6 md:px-10 md:pb-24 md:pt-20">
        <SectionLabel>Our approach</SectionLabel>

        {/* Live: Oswald 600 / #0E192D / 74px / ls 1.7px — one line on desktop */}
        <h1 className="mx-auto font-display text-[37px] leading-none font-semibold tracking-[1.7px] text-[#0e192d] md:text-[74px] md:whitespace-nowrap">
          We elevate athletes beyond the game.
        </h1>

        <div className={approachBody}>
          <p>
            Indie Pro represents a small number of athletes. On the field, off
            the field, and beyond the game itself.
          </p>
          <p>Founded by the people who have lived the game, not just managed it.</p>
        </div>
      </section>

      <section className="w-full px-5 pb-24 sm:px-6 md:px-10 md:pb-28">
        <SectionLabel align="left">The founders</SectionLabel>

        <div className="grid grid-cols-1 items-start gap-y-14 md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
          {founders.map((person) => (
            <article key={person.name} className="min-w-0 text-left">
              {/* Live: Oswald 500 / pure black / 40px desktop */}
              <h2 className="font-display text-[30px] leading-none font-medium text-black uppercase md:text-[40px]">
                {person.name}
              </h2>
              {/* Live: Helvetica 400 / #182C52 / 19px */}
              <p className="mt-5 font-[Helvetica,Arial,sans-serif] text-[18px] leading-[1.7] font-normal text-[#182c52] md:mt-6 md:text-[19px] md:leading-[30.6px]">
                {person.bio}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
