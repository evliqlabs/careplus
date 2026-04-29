"use client";
import { useState } from "react";
import {
  Phone,
  AlertOctagon,
  Mail,
  MapPin,
  CalendarDays,
  Lock,
  Check,
} from "lucide-react";
import { siteConfig, doctors } from "@/lib/data";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="appointment" className="bg-warm-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-5">
          {/* Left info */}
          <div className="lg:col-span-2">
            <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
              Book a Visit
            </span>
            <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
              Request an Appointment
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-stone-500">
              Schedule your visit in minutes. We confirm within 30 minutes via
              WhatsApp or SMS. Walk-ins always welcome.
            </p>

            <div className="space-y-4">
              {[
                {
                  Icon: Phone,
                  label: "Appointments Line",
                  value: `${siteConfig.phone} · Mon-Sat 7AM-8PM`,
                  iconBg: "bg-teal-50",
                  iconColor: "text-teal-700",
                },
                {
                  Icon: AlertOctagon,
                  label: "Emergency Hotline",
                  value: `${siteConfig.emergency} · 24 Hours / 7 Days`,
                  iconBg: "bg-red-50",
                  iconColor: "text-red-500",
                },
                {
                  Icon: Mail,
                  label: "Email",
                  value: siteConfig.email,
                  iconBg: "bg-gold-50",
                  iconColor: "text-gold-600",
                },
                {
                  Icon: MapPin,
                  label: "Address",
                  value: siteConfig.address,
                  iconBg: "bg-ocean-50",
                  iconColor: "text-ocean-600",
                },
              ].map(({ Icon, label, value, iconBg, iconColor }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-800">
                      {label}
                    </p>
                    <p className="text-xs text-stone-400">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp box */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200/50 bg-green-50 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500">
                <svg
                  className="h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-stone-800">
                  Prefer WhatsApp?
                </p>
                <p className="text-xs text-stone-500">
                  Chat instantly at {siteConfig.whatsapp}
                </p>
              </div>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Chat Now
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-8 lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-stone-900">
              Book Your Visit
            </h3>
            <p className="mb-6 text-xs text-stone-400">
              Confirmed via WhatsApp / SMS within 30 minutes.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sunil"
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Perera"
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Phone (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+94 7X XXX XXXX"
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="sunil@gmail.com"
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Preferred Doctor
                  </label>
                  <select className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10">
                    <option value="">Any Available Doctor</option>
                    {doctors.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name} — {d.specialty}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Service Needed
                  </label>
                  <select className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10">
                    <option value="">Select a Service</option>
                    <option>General Check-Up</option>
                    <option>Dental Care</option>
                    <option>Paediatrics</option>
                    <option>Cardiology</option>
                    <option>Gynaecology & OB</option>
                    <option>Diagnostics / Lab</option>
                    <option>Neurology</option>
                    <option>Emergency</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-700">
                    Preferred Time
                  </label>
                  <select className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10">
                    <option value="">Select Time</option>
                    <option>Morning (7 - 11 AM)</option>
                    <option>Midday (11 AM - 1 PM)</option>
                    <option>Afternoon (1 - 5 PM)</option>
                    <option>Evening (5 - 9 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">
                  Concern (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe your symptoms or reason for visit..."
                  className="w-full resize-none rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-ocean-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <CalendarDays className="h-4 w-4" />
                Confirm Appointment Request
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-stone-400">
                <Lock className="h-3 w-3" />
                Your details are private and secure.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-medium text-white shadow-2xl transition-all duration-500 ${
          submitted
            ? "translate-y-0 opacity-100"
            : "translate-y-20 opacity-0"
        }`}
      >
        <Check className="h-4 w-4" />
        Appointment request sent! We&apos;ll WhatsApp you within 30 minutes.
      </div>
    </section>
  );
}
