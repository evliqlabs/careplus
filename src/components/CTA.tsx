import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-teal-700 via-teal-600 to-ocean-600 py-20 text-center sm:py-24">
      <div className="mx-auto max-w-xl px-4">
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mb-8 text-sm text-white/80 sm:text-base">
          Book your appointment today and experience compassionate healthcare in
          the heart of Kandy.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#appointment"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-700 transition-transform hover:-translate-y-0.5"
          >
            Book Appointment
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/5"
          >
            <Phone className="h-4 w-4" />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
