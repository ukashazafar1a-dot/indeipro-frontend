import { ContactForm } from "@/components/ContactForm";
import { images } from "@/lib/content";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section
      className="relative flex min-h-[78vh] items-center justify-center px-3 py-20 md:px-4"
      style={{
        backgroundImage: `url(${images.contactHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-navy/55" aria-hidden />
      <div className="relative z-10 w-full max-w-md">
        <ContactForm />
      </div>
    </section>
  );
}
