"use client";
import {
  Activity,
  Smile,
  Baby,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Brain,
  Siren,
  ArrowRight,
} from "lucide-react";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  activity: Activity,
  smile: Smile,
  baby: Baby,
  "heart-pulse": HeartPulse,
  microscope: Microscope,
  "shield-check": ShieldCheck,
  brain: Brain,
  siren: Siren,
};

export default function Services() {
  return (
    <section id="services" className="bg-warm-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
            Our Services
          </span>
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
            Comprehensive Medical Services
          </h2>
          <p className="mx-auto max-w-lg text-sm text-stone-500 sm:text-base">
            All specialties under one roof in Kandy. No referral needed —
            walk-ins always welcome.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Activity;
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-xl border border-stone-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-900/5"
              >
                {/* Top accent line */}
                <div className="absolute left-0 right-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-teal-600 to-ocean-600 transition-transform duration-300 group-hover:scale-x-100" />

                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: service.bgColor,
                    color: service.color,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mb-2 font-[family-name:var(--font-display)] text-base font-semibold text-stone-900">
                  {service.title}
                </h3>
                <p className="mb-4 text-[13px] leading-relaxed text-stone-500">
                  {service.description}
                </p>
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 transition-all group-hover:gap-2"
                >
                  Learn More
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
