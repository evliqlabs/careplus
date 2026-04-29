import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Details */}
          <div>
            <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
              Find Us
            </span>
            <h2 className="mb-2 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
              Location & Contact
            </h2>
            <p className="mb-8 text-sm text-stone-500">
              Conveniently located on Peradeniya Road, Kandy — minutes from the
              city centre and Kandy Teaching Hospital.
            </p>

            <div className="space-y-5">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Address
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500">
                    {siteConfig.fullAddress}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Opening Hours
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500">
                    {siteConfig.hours.weekday}
                    <br />
                    {siteConfig.hours.weekend}
                    <br />
                    {siteConfig.hours.emergency}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Telephone
                  </p>
                  <p className="text-xs leading-relaxed text-stone-500">
                    Clinic: {siteConfig.phone}
                    <br />
                    Emergency: {siteConfig.emergency}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    WhatsApp
                  </p>
                  <p className="text-xs text-stone-500">
                    {siteConfig.whatsapp}
                  </p>
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-green-600 hover:text-green-700"
                  >
                    wa.me/94757303821
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative overflow-hidden rounded-2xl border border-stone-100 shadow-lg">
            <iframe
              src={siteConfig.mapEmbedUrl}
              className="h-96 w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CarePlus Medical Centre — Kandy"
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
              <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-stone-800">
                  CarePlus Medical Centre
                </p>
                <p className="text-[11px] text-stone-400">
                  {siteConfig.address}
                </p>
              </div>
              <a
                href={siteConfig.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg bg-teal-700 px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span className="flex items-center gap-1">
                  Open Maps <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
