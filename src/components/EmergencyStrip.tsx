"use client";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function EmergencyStrip() {
  return (
    <div className="sticky top-0 z-50 bg-gradient-to-r from-red-800 to-red-600 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-xs font-medium sm:gap-5 sm:text-sm">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
        </span>
        <span className="font-semibold tracking-wide">
          24/7 Emergency Care — Kandy, Sri Lanka
        </span>
        <span className="hidden text-white/40 sm:inline">|</span>
        <a
          href={`tel:${siteConfig.emergency.replace(/\s/g, "")}`}
          className="flex items-center gap-1.5 font-bold transition-opacity hover:opacity-80"
        >
          <Phone className="h-3 w-3" />
          Emergency: {siteConfig.emergency}
        </a>
        <span className="hidden text-white/40 sm:inline">|</span>
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className="hidden font-bold transition-opacity hover:opacity-80 sm:inline"
        >
          Clinic: {siteConfig.phone}
        </a>
      </div>
    </div>
  );
}
