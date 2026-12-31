import { siteData } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-border py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <h2 className="md:col-span-4 font-display font-bold text-section text-text">
            About
          </h2>
          <p className="md:col-span-8 text-base sm:text-lg text-muted leading-relaxed max-w-[60ch]">
            {siteData.about}
          </p>
        </div>
      </div>
    </section>
  );
}
