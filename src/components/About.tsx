"use client";

import Image from "next/image";
import { SITE_CONFIG, TRANSPORT_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface AboutProps {
  onOpenQuoteModal?: (productName?: string) => void;
}

export default function About({ onOpenQuoteModal }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-section-heading"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-20 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
          
          {/* ======================================================== */}
          {/* LEFT 50%: SIMPLE, SHORT & CONCISE BUSINESS OVERVIEW      */}
          {/* ======================================================== */}
          <ScrollReveal direction="left" delay={200} distance={50} className="w-full lg:w-1/2 flex flex-col justify-center">
            

            {/* Clean Punchy H2 */}
            <h2
              id="about-section-heading"
              className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl leading-tight"
            >
              Chemical Supply &amp; Fleet Transport
            </h2>

            <p className="mt-2 text-base text-slate-600">
              Two specialized businesses working as one seamless supply chain in Kolkata.
            </p>

            {/* Two Business Cards: Short, Clear & Distinct */}
            <div className="mt-6 space-y-4">
              {/* Business 1: Maa Durga Chemicals */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-primary">
                    {SITE_CONFIG.name}
                  </h3>
                  
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Managed by {SITE_CONFIG.proprietors.join(" & ")} at {SITE_CONFIG.address.street}, Kolkata - {SITE_CONFIG.address.postalCode}. Bulk stockist &amp; distributor of pure Chapter 28 &amp; 29 industrial acids and chemicals with genuine COA, MSDS, and 18% GST invoices.
                </p>
              </div>

              {/* Business 2: Akash Road Carriers */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-primary">
                    {TRANSPORT_CONFIG.name}
                  </h3>
                 
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Based at {TRANSPORT_CONFIG.address}, operating specialized stainless steel acid tankers, rubber-lined carriers, and heavy multi-axle trucks for safe bulk deliveries across Eastern India and nationwide.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenQuoteModal?.()}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3 text-sm sm:text-base font-bold text-white shadow-md hover:bg-tint transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                Inquire for Chemicals &amp; Freight
                <svg className="ml-2 h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </ScrollReveal>

          {/* ======================================================== */}
          {/* RIGHT 50VW: TANKER TRUCK PICTURE                         */}
          {/* ======================================================== */}
          <ScrollReveal direction="right" delay={380} distance={50} className="w-full lg:w-1/2 flex items-center justify-center">
            <div className="relative w-full max-w-xl lg:max-w-none h-[340px] sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xl flex items-center justify-center">
              <Image
                src="/images/tanker-truck.jpg"
                alt="Akash Road Carriers specialized industrial chemical tanker truck for liquid and bulk road transport"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority={false}
              />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
