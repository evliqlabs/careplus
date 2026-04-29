"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-md border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-500">
            FAQ
          </span>
          <h2 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-lg text-sm text-stone-500 sm:text-base">
            Answers to common questions about our services in Kandy.
          </p>
        </div>

        <div className="mx-auto max-w-2xl space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-stone-100 bg-white shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-stone-50"
              >
                <span className="pr-4 text-sm font-medium text-stone-800">
                  {faq.question}
                </span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-stone-400 transition-transform duration-200 ${
                    openIndex === i ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40 pb-4" : "max-h-0"
                }`}
              >
                <p className="px-5 text-sm leading-relaxed text-stone-500">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
