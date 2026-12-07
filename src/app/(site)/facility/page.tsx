import Image from "next/image";
import { facilityFeatures, images } from "@/lib/content";
import { GoldButton } from "@/components/ui/GoldButton";

export const metadata = { title: "Facility" };

export default function FacilityPage() {
  const gallery = [images.facility1, images.facility2, images.facility3];

  return (
    <>
      <div className="flex items-center justify-between bg-navy px-5 py-8 md:px-12">
        {["Train", "With", "Us"].map((word) => (
          <span
            key={word}
            className="font-display text-2xl font-bold tracking-wide text-white uppercase md:text-4xl lg:text-5xl"
          >
            {word}
          </span>
        ))}
      </div>

      <div className="grid gap-1 md:grid-cols-3">
        {gallery.map((src, i) => (
          <div key={src} className="relative aspect-[4/3] bg-navy-mid">
            <Image
              src={src}
              alt={`Indie Pro facility ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-y-8 text-center sm:grid-cols-3">
          {facilityFeatures.map((feature, index) => (
            <div
              key={feature}
              className={`px-4 py-2 text-sm font-medium text-navy md:text-base ${
                index % 3 !== 2 ? "sm:border-r sm:border-gold/40" : ""
              }`}
            >
              {feature}
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative flex min-h-[260px] items-center justify-center px-5 py-16"
        style={{
          backgroundImage: `url(${images.facilityHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: undefined,
        }}
      >
        <div className="absolute inset-0 bg-navy/50 grayscale" aria-hidden />
        <div className="relative z-10">
          <GoldButton href="/contact">Book the facility</GoldButton>
        </div>
      </section>
    </>
  );
}
