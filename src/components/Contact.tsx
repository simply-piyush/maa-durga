"use client";

import Image from "next/image";
import { SITE_CONFIG, TRANSPORT_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Phone, Mail, MapPin, User } from "lucide-react";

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
        <span className="block text-sm sm:text-base font-bold transition-colors break-words mt-0.5 text-primary group-hover:text-tint">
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
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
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

interface PhoneNumbersCardProps {
  title: string;
  landline?: string;
  mobileNumbers: readonly string[];
}

function PhoneNumbersCard({
  title,
  landline,
  mobileNumbers,
}: PhoneNumbersCardProps) {
  const formatDisplay = (num: string) => num.replace(/^\+91\s*/, "");

  return (
    <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white"
        aria-hidden="true"
      >
        <Phone className="h-5 w-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="block text-xs uppercase font-bold tracking-wider text-slate-500">
            {title}
          </span>
          {landline && (
            <a
              href={`tel:+91${landline.replace(/\D/g, "").replace(/^0/, "")}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-primary hover:border-tint hover:text-tint hover:bg-tint/5 transition-all"
              title={`Call landline ${landline}`}
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Office:
              </span>
              <span className="font-mono tabular-nums whitespace-nowrap">{landline}</span>
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mobileNumbers.map((num, idx) => (
            <a
              key={num}
              href={`tel:${num.replace(/\s+/g, "")}`}
              className="group/phone flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-xs sm:text-sm font-bold text-primary hover:border-tint hover:text-tint hover:bg-tint/5 transition-all shadow-2xs"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-mono font-semibold text-slate-400 group-hover/phone:text-tint">
                  0{idx + 1}
                </span>
                <span className="font-mono tabular-nums whitespace-nowrap">
                  {formatDisplay(num)}
                </span>
              </span>
              <Phone
                className="h-3 w-3 text-slate-300 group-hover/phone:text-tint shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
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
               
                {/* Title */}
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  {SITE_CONFIG.name}
                </h3>

                {/* Proprietors / Contacts */}
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-primary">
                    <User className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                    {SITE_CONFIG.proprietors[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-primary">
                    <User className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                    {SITE_CONFIG.proprietors[1]}
                  </span>
                </div>

                {/* Contact Items */}
                <div className="mt-6 space-y-3.5 text-sm">
                  {/* Office Landline & All 5 Mobile Numbers (in card order) */}
                  <PhoneNumbersCard
                    title="Phone & Mobile"
                    landline={SITE_CONFIG.landline}
                    mobileNumbers={SITE_CONFIG.mobileNumbers}
                  />

                  {/* Email */}
                  <ContactCard
                    href={`mailto:${SITE_CONFIG.email}`}
                    title="Email Address"
                    details={SITE_CONFIG.email}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={<Mail className="h-5 w-5" />}
                  />

                  {/* Address */}
                  <ContactCard
                    href={SITE_CONFIG.mapsUrl}
                    title="Office & Warehouse Address"
                    details={`${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.city} - ${SITE_CONFIG.address.postalCode}`}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={<MapPin className="h-5 w-5" />}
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
            {/* QUADRANT 2: CONTACT FACILITY IMAGE (Top-Right)           */}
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
                alt="Akash Road Carriers specialized industrial chemical tanker truck for bulk transport"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* ======================================================== */}
            {/* QUADRANT 4: AKASH ROAD CARRIERS DETAILS (Bottom-Right)   */}
            {/* Mobile: 3rd | Desktop: Row 2 Col 2                       */}
            {/* ======================================================== */}
            <div className="order-3 md:order-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white border-b md:border-b-0 border-slate-200">
              <div>
                

                {/* Title */}
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  <a
                    href={`tel:${TRANSPORT_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="group/title inline-flex items-center gap-2 hover:text-tint transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                    aria-label="Akash Road Carriers - Call transport desk"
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
                  Dedicated acid tanker &amp; liquid chemical carrier partner providing safe, hazmat-compliant bulk logistics across India.
                </p>

                {/* Contact Items */}
                <div className="mt-6 space-y-3.5 text-sm">
                  {/* All 5 Mobile Numbers (in card order) */}
                  <PhoneNumbersCard
                    title="Mobile Numbers"
                    mobileNumbers={TRANSPORT_CONFIG.mobileNumbers}
                  />

                  {/* Address */}
                  <ContactCard
                    href={SITE_CONFIG.mapsUrl}
                    title="Transport Office Address"
                    details={TRANSPORT_CONFIG.address}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={<MapPin className="h-5 w-5" />}
                  />

                  {/* Email */}
                  <ContactCard
                    href={`mailto:${TRANSPORT_CONFIG.email}`}
                    title="Freight & Inquiry Email"
                    details={TRANSPORT_CONFIG.email}
                    className="bg-slate-50/80 hover:bg-slate-100/90 border border-slate-100 transition-colors"
                    icon={<Mail className="h-5 w-5" />}
                  />
                </div>
              </div>

              {/* Bottom Transport CTA */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href={`tel:${TRANSPORT_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-white shadow-md hover:bg-tint hover:shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-center"
                >
                  <Phone className="h-5 w-5 text-white" aria-hidden="true" />
                  <span>Call {TRANSPORT_CONFIG.name} for Freight Rates</span>
                </a>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
