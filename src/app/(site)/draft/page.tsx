import { PageHero } from "@/components/ui/PageHero";
import { GoldButton } from "@/components/ui/GoldButton";
import { images } from "@/lib/content";

export const metadata = { title: "Draft" };

export default function DraftPage() {
  return (
    <>
      <PageHero title="Draft" imageUrl={images.draftHero} />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-start md:gap-16 md:px-8">
        <div>
          <h2 className="font-display text-4xl leading-tight font-bold text-navy md:text-5xl">
            We put your talent on{" "}
            <span className="text-gold">blast.</span>
          </h2>
          <div className="mt-8">
            <GoldButton href="/contact">Get in touch</GoldButton>
          </div>
        </div>
        <p className="text-base leading-relaxed text-muted md:pt-2 md:text-lg">
          Indie Pro uses our powerful network and vast resources to ensure your
          talent is recognized. We’re here to assist with draft management and
          to help you build your future with your best interests in mind.
        </p>
      </section>
    </>
  );
}
