export const metadata = { title: "Terms & Conditions" };

const prohibitedUses = [
  "Attempt to gain unauthorized access to the Site or its systems",
  "Use the Site for fraudulent or unlawful activity",
  "Copy, reproduce, or distribute Site content without written permission",
  "Upload malicious code, viruses, or harmful material",
] as const;

export default function TermsPage() {
  return (
    <section className="w-full px-6 py-16 text-left md:px-10 md:py-20">
      <h1 className="max-w-[52rem] font-display text-4xl font-bold tracking-wide text-navy uppercase md:text-5xl">
        Terms and Conditions
      </h1>

      <div className="mt-8 max-w-[52rem] space-y-10 text-[16px] leading-[1.8] text-body md:mt-10 md:text-[17px]">
        <p>
          By accessing or using this Site, you agree to comply with and be bound
          by the following Terms &amp; Conditions. If you do not agree with these
          terms, please do not use this Site.
        </p>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            1. About Indie Pro
          </h2>
          <p>
            Indie Pro is an independent sports and athlete representation agency
            focused on career development, branding, marketing, and athlete
            support services.
          </p>
          <p>
            The information provided on this Site is intended for general
            informational purposes only and does not constitute legal,
            financial, or contractual advice.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            2. Use of This Website
          </h2>
          <p>
            You agree to use this Site only for lawful purposes and in a manner
            that does not infringe upon the rights of others or restrict their
            use of the Site.
          </p>
          <p>You may not:</p>
          <ul className="list-disc space-y-2 pl-6">
            {prohibitedUses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            We reserve the right to suspend or terminate access to the Site for
            violations of these Terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            3. Intellectual Property
          </h2>
          <p>
            All content on this Site — including text, graphics, branding,
            logos, images, videos, and design elements — is the property of
            Indie Pro or its licensors and is protected by applicable copyright,
            trademark, and intellectual property laws.
          </p>
          <p>
            No content may be reused or reproduced without prior written
            consent.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            4. Athlete &amp; Client Information
          </h2>
          <p>
            Any athlete profiles, testimonials, partnerships, or success stories
            displayed on this Site are for informational and promotional
            purposes only.
          </p>
          <p>
            Nothing on this Site guarantees athlete representation, sponsorship
            opportunities, career outcomes, or financial results.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            5. Third-Party Links
          </h2>
          <p>
            This Site may contain links to third-party websites or platforms.
            Indie Pro is not responsible for the content, policies, or practices
            of external websites and does not endorse third-party services
            unless explicitly stated.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            6. Disclaimer
          </h2>
          <p>
            This Site and its content are provided “as is” and “as available”
            without warranties of any kind, either express or implied.
          </p>
          <p>
            While we strive to keep information accurate and up to date, Indie
            Pro makes no guarantees regarding the completeness, accuracy,
            reliability, or availability of the Site or its content.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            7. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by law, Indie Pro shall not be
            liable for any indirect, incidental, consequential, or special
            damages arising from your use of this Site.
          </p>
          <p>Your use of the Site is at your own risk.</p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            8. Privacy
          </h2>
          <p>
            Any information submitted through contact forms or inquiries is
            subject to our Privacy Policy.
          </p>
          <p>
            We may collect limited information such as your name, email address,
            phone number, and website usage data for communication and business
            purposes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-navy md:text-2xl">
            9. Changes to These Terms
          </h2>
          <p>
            Indie Pro reserves the right to update or modify these Terms &amp;
            Conditions at any time without prior notice. Continued use of the
            Site following changes constitutes acceptance of the updated Terms.
          </p>
        </section>
      </div>
    </section>
  );
}
