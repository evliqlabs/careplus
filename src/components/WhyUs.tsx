import { ShieldCheck, MessageCircle, Truck, CreditCard } from "lucide-react";

const reasons = [
  {
    Icon: ShieldCheck,
    title: "SLMC Registered",
    description:
      "All physicians hold valid Sri Lanka Medical Council registration with verified credentials and ongoing CPD.",
  },
  {
    Icon: MessageCircle,
    title: "Trilingual Service",
    description:
      "We serve patients in Sinhala, Tamil, and English — ensuring clear communication for everyone.",
  },
  {
    Icon: Truck,
    title: "Ambulance Service",
    description:
      "Dedicated ambulance covering Kandy, Matale, Nuwara Eliya, and all hill-country routes 24/7.",
  },
  {
    Icon: CreditCard,
    title: "Arogya Accepted",
    description:
      "We accept Arogya, Ceylinco Health, AIA, Union Assurance and all major Sri Lankan insurance schemes.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-ocean-700 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-md border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
            Why CarePlus
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Healthcare You Can Count On
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ Icon, title, description }) => (
            <div key={title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
