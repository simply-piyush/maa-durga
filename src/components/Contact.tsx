"use client";

import Image from "next/image";
import { SITE_CONFIG, TRANSPORT_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ContactCardProps {
  title: string;
  details: string;
  href?: string;
  icon?: React.ReactNode;
  subtitle?: string;
  className?: string;
}

function ContactCard({
  title,
  details,
  href,
  icon,
  subtitle,
  className = "",
}: ContactCardProps) {
  const content = (
    <>
      {icon && (
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 bg-primary text-white"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <span className="block text-xs uppercase font-bold tracking-wider text-slate-500">
          {title}
        </span>
        <span className="block text-base sm:text-lg font-bold transition-colors truncate mt-0.5 text-primary group-hover:text-tint">
          {details}
        </span>
        {subtitle && (
          <span className="block text-xs mt-0.5 text-slate-500">
            {subtitle}
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`group flex items-start gap-3.5 p-4 rounded-2xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 text-primary ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className={`group flex items-start gap-3.5 p-4 rounded-2xl transition-all text-primary ${className}`}
    >
      {content}
    </div>
  );
}

interface ContactProps {
  onOpenQuoteModal?: () => void;
}

export default function Contact({ onOpenQuoteModal }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-section-heading"
      className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="up" delay={150} distance={40} className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <h2
            id="contact-section-heading"
            className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl"
          >
            Contact Us
          </h2>
          
        </ScrollReveal>

        {/* 2x2 Joint Checkerboard Layout */}
        <ScrollReveal direction="up" delay={250} distance={40}>
          <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            
            {/* ======================================================== */}
            {/* QUADRANT 1: MAA DURGA CHEMICALS DETAILS (Top-Left)       */}
            {/* Mobile: 1st | Desktop: Row 1 Col 1                       */}
            {/* ======================================================== */}
            <div className="order-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white border-b md:border-b md:border-r border-slate-200">
              <div>
                
                {/* Title & Description */}
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  {SITE_CONFIG.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Direct wholesale stockist &amp; supplier with standard GST invoicing and COA/MSDS documentation.
                </p>

                {/* Contact Items */}
                <div className="mt-6 sm:mt-8 space-y-3.5 text-sm">
                  {/* Phone */}
                  <ContactCard
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    title="Phone Number"
                    details={SITE_CONFIG.phone}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                      </svg>
                    }
                  />

                  {/* Email */}
                  <ContactCard
                    href={`mailto:${SITE_CONFIG.email}`}
                    title="Email Address"
                    details={SITE_CONFIG.email}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    }
                  />

                  {/* Address */}
                  <ContactCard
                    href={SITE_CONFIG.mapsUrl}
                    title="Office &amp; Warehouse Address"
                    details={`${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.state} - ${SITE_CONFIG.address.postalCode}`}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Bottom Quotation CTA */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-white shadow-md hover:bg-tint hover:shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                >
                  <span>Request Chemical Wholesale Quotation</span>
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            {/* ======================================================== */}
            {/* QUADRANT 2: SHAKING HANDS IMAGE (Top-Right)              */}
            {/* Mobile: 2nd | Desktop: Row 1 Col 2                       */}
            {/* ======================================================== */}
            <div className="order-2 relative w-full h-full min-h-[300px] sm:min-h-[360px] md:min-h-[460px] overflow-hidden bg-slate-100 border-b border-slate-200 group">
              <Image
                src="/images/contact-storage.png"
                alt="Chemical engineers discussing and shaking hands at chemical facility"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* ======================================================== */}
            {/* QUADRANT 3: TRUCK IMAGE (Bottom-Left)                    */}
            {/* Mobile: 4th | Desktop: Row 2 Col 1                       */}
            {/* ======================================================== */}
            <div className="order-4 md:order-3 relative w-full h-full min-h-[300px] sm:min-h-[360px] md:min-h-[460px] overflow-hidden bg-slate-100 md:border-r border-slate-200 group">
              <Image
                src="/images/truck.png"
                alt="Akash Road Carrier specialized industrial chemical tanker truck for bulk transport"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* ======================================================== */}
            {/* QUADRANT 4: AKASH ROAD CARRIER DETAILS (Bottom-Right)    */}
            {/* Mobile: 3rd | Desktop: Row 2 Col 2                       */}
            {/* ======================================================== */}
            <div className="order-3 md:order-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white border-b md:border-b-0 border-slate-200">
              <div>
                

                {/* Title */}
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  <a
                    href={`tel:${TRANSPORT_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="group/title inline-flex items-center gap-2 hover:text-tint transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                    aria-label="Akash Road Carrier - Call transport desk"
                  >
                    <span>{TRANSPORT_CONFIG.name}</span>
                    <svg
                      className="h-5 w-5 text-primary group-hover/title:text-tint group-hover/title:translate-x-1 group-hover/title:-translate-y-1 transition-all"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </a>
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Dedicated chemical transport partner for bulk liquids, specialized tankers, and bagged consignments safely dispatched across India.
                </p>

                {/* Contact Items */}
                <div className="mt-6 sm:mt-8 space-y-3.5 text-sm">
                  {/* Phone */}
                  <ContactCard
                    href={`tel:${TRANSPORT_CONFIG.phone.replace(/\s+/g, "")}`}
                    title="Phone Number"
                    details={TRANSPORT_CONFIG.phone}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                      </svg>
                    }
                  />

                  {/* Email */}
                  <ContactCard
                    href={`mailto:${TRANSPORT_CONFIG.email}`}
                    title="Email Address"
                    details={TRANSPORT_CONFIG.email}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    }
                  />

                  {/* Address */}
                  <ContactCard
                    title="Logistics Yard &amp; Office Address"
                    details={TRANSPORT_CONFIG.address}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Bottom Transport CTA */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href={`tel:${TRANSPORT_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-white shadow-md hover:bg-tint hover:shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-center"
                >
                  <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                  </svg>
                  <span>Call Akash Road Carrier for Freight Rates</span>
                </a>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
