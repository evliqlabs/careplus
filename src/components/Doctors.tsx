"use client";
import Image from "next/image";
import { Star, Trophy, ClipboardList } from "lucide-react";
import { doctors } from "@/lib/data";

export default function Doctors() {
  return (
    <section id="doctors" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
            Our Team
          </span>
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
            Meet Our Specialists
          </h2>
          <p className="mx-auto max-w-lg text-sm text-stone-500 sm:text-base">
            SLMC-registered doctors with specialist training from Sri Lanka and
            abroad.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc) => (
            <div
              key={doc.name}
              className="group overflow-hidden rounded-xl border border-stone-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/8"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-teal-50 to-ocean-50">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute bottom-3 right-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white ${
                      doc.availableToday ? "bg-green-500" : "bg-teal-600"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    {doc.availableToday ? "Available Today" : "Tomorrow AM"}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-stone-900">
                  {doc.name}
                </h3>
                <p className="mb-2 text-xs font-semibold text-teal-700">
                  {doc.qualifications} — {doc.specialty}
                </p>

                <div className="mb-2 flex gap-4">
                  <span className="flex items-center gap-1 text-[11px] text-stone-400">
                    <Trophy className="h-3 w-3" />
                    {doc.experience}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-stone-400">
                    <ClipboardList className="h-3 w-3" />
                    {doc.hospital}
                  </span>
                </div>

                <div className="mb-4 flex items-center gap-1.5">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3"
                        fill="currentColor"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">
                    {doc.rating} ({doc.reviews} reviews)
                  </span>
                </div>

                <a
                  href="#appointment"
                  className="block w-full rounded-lg border border-stone-200 py-2.5 text-center text-xs font-semibold text-stone-700 transition-all hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
