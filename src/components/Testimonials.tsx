import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-teal-50/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
            Testimonials
          </span>
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mx-auto max-w-lg text-sm text-stone-500 sm:text-base">
            Real stories from patients across the Central Province who trust us
            with their care.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-stone-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 flex text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
                ))}
              </div>
              <p className="mb-5 text-[13px] italic leading-relaxed text-stone-500">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="36px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-stone-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
