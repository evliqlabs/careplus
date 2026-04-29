import {
  ShieldCheck,
  Clock,
  Truck,
  CreditCard,
  Languages,
} from "lucide-react";

const items = [
  { label: "SLMC Registered", Icon: ShieldCheck },
  { label: "Open 7 Days · 7AM-9PM", Icon: Clock },
  { label: "Ambulance Service", Icon: Truck },
  { label: "Arogya & Insurance", Icon: CreditCard },
  { label: "Sinhala · Tamil · English", Icon: Languages },
];

export default function TrustBar() {
  return (
    <div className="bg-teal-700">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-3.5 sm:px-6">
        {items.map(({ label, Icon }) => (
          <div
            key={label}
            className="flex items-center gap-2 text-xs font-medium text-white/90 sm:text-sm"
          >
            <Icon className="h-3.5 w-3.5 text-white/70" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
