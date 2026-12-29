import { SectionLabel } from "@/components/ui/SectionLabel";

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
    </>
  );
}
