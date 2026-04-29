"use client";
import Image from "next/image";
import {
  MapPin,
  Award,
  CalendarDays,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";
import { siteConfig, stats } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-50/80 via-sky-50/30 to-stone-50 pb-20 pt-16 sm:pb-28 sm:pt-20">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-ocean-100/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left content */}
        <div className="animate-fade-up">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold-200/60 bg-gold-50 px-3 py-1.5 text-xs font-semibold text-gold-600">
              <MapPin className="h-3 w-3" />
              Kandy, Central Province, Sri Lanka
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-500">
              <Award className="h-3 w-3" />
              SLMC Registered · Since 2005
            </span>
          </div>

          <h1 className="mb-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.15] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem]">
            Your Health,
            <br />
            <span className="text-gradient italic">Our Commitment.</span>
          </h1>

          <p className="mb-7 max-w-md text-base leading-relaxed text-stone-500 sm:text-lg">
            CarePlus Medical Centre delivers compassionate, specialist-led
            healthcare in the heart of Kandy — serving the Central Province with
            board-certified doctors and modern facilities.
          </p>

          <div className="mb-8 flex flex-wrap gap-3">
            <a
              href="#appointment"
              className="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-900/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <CalendarDays className="h-4 w-4" />
              Book Appointment
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-500/25 transition-all hover:-translate-y-0.5 hover:bg-green-600"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>

          <div className="flex gap-8 sm:gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-teal-700 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-stone-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative hidden lg:block">
          <div className="animate-fade-up delay-200">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-teal-900/15">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=700&q=80&fit=crop"
                alt="CarePlus Medical Centre interior"
                width={600}
                height={400}
                className="h-[380px] w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent" />
            </div>
          </div>

          {/* Float card - Next Available */}
          <div className="animate-float delay-100 absolute -left-12 bottom-16 flex items-center gap-3 rounded-xl border border-stone-100 bg-white px-4 py-3 shadow-xl shadow-stone-900/10">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-800">
                Next Available
              </p>
              <p className="text-[11px] text-stone-400">Today, 2:30 PM</p>
            </div>
          </div>

          {/* Float card - Rating */}
          <div className="animate-float delay-300 absolute -right-8 top-10 flex items-center gap-3 rounded-xl border border-stone-100 bg-white px-4 py-3 shadow-xl shadow-stone-900/10">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Star className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-800">
                Rated 4.9 / 5
              </p>
              <p className="text-[11px] text-stone-400">1,800+ reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
