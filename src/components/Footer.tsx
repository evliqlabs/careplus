import Link from "next/link";
import { Plus } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-stone-900 pb-6 pt-12 text-stone-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-teal-600 to-ocean-600">
                <Plus className="h-3.5 w-3.5 text-white" strokeWidth={3} />
              </div>
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                CarePlus Medical Centre
              </span>
            </div>
            <p className="mb-4 max-w-xs text-xs leading-relaxed">
              Compassionate healthcare in Kandy since 2005. Serving Kandy,
              Matale, Nuwara Eliya, and the Central Province.
            </p>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-green-500 px-3 py-1.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {siteConfig.whatsapp}
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "General Medicine",
                "Dental Care",
                "Paediatrics",
                "Cardiology",
                "Gynaecology",
                "Emergency 24/7",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-xs transition-colors hover:text-teal-400"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Doctors */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              Our Doctors
            </h4>
            <ul className="space-y-2">
              {[
                "Dr. Thilak Jayasinghe",
                "Dr. Priya Weerasinghe",
                "Dr. Ruwan Bandara",
                "Dr. Kamani Perera",
                "Dr. Ashan Fernando",
                "Dr. Nadeesha Silva",
              ].map((d) => (
                <li key={d}>
                  <a
                    href="#doctors"
                    className="text-xs transition-colors hover:text-teal-400"
                  >
                    {d}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Book Appointment", href: "#appointment" },
                { label: "Find Us", href: "#contact" },
                { label: "Insurance Info", href: "#" },
                { label: "Dashboard", href: "/dashboard" },
                { label: "Privacy Policy", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px]">
          <span>
            &copy; 2026 CarePlus Medical Centre, Kandy, Sri Lanka. All rights
            reserved.
          </span>
          <span>
            Emergency 24/7:{" "}
            <a
              href={`tel:${siteConfig.emergency.replace(/\s/g, "")}`}
              className="font-semibold text-teal-400"
            >
              {siteConfig.emergency}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
