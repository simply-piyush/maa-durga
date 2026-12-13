"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import Marquee from "@/components/Marquee";
import { ArrowRight, Phone } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface HeroProps {
  onOpenQuoteModal: (productName?: string) => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  return (
    <section
      id="hero"
      aria-label="Introduction to Maa Durga Chemicals"
      className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-white text-slate-900"
    >
      {/* ======================================================== */}
      {/* DESKTOP VIEW: ENLARGE TO COVER ENTIRE RIGHT SIDE OF SCREEN */}
      {/* With 3-sided vignette (Left, Top, Bottom)               */}
      {/* ======================================================== */}
      <ScrollReveal
        direction="right"
        delay={300}
        distance={45}
        duration={900}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-[50vw] h-full pointer-events-none overflow-hidden z-0"
      >
        <Image
          src="/images/chemical-storage-area.png"
          alt="Industrial Acid Tank Factory & Bulk Storage Area"
          fill
          priority
          sizes="50vw"
          className="object-cover object-left"
        />

        {/* 3-Sided Vignette on Desktop (Left, Top, Bottom) */}
        {/* 1. Left Fade: Seamlessly feathers into left white text content */}
        <div className="absolute inset-y-0 left-0 w-48 xl:w-64 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none z-10" />

        {/* 2. Top Fade: Seamlessly feathers under fixed top navbar */}
        <div className="absolute top-0 inset-x-0 h-36 xl:h-44 bg-gradient-to-b from-white via-white/70 to-transparent pointer-events-none z-10" />

        {/* 3. Bottom Fade: Seamlessly feathers into bottom white marquee */}
        <div className="absolute bottom-0 inset-x-0 h-44 xl:h-52 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none z-10" />

        {/* Soft edge radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(255,255,255,0.4)_100%)] pointer-events-none z-10" />
      </ScrollReveal>

      {/* Top Spacer for fixed navigation bar */}
      <div className="h-20 sm:h-24 w-full shrink-0" aria-hidden="true" />

      {/* Hero Content: Centered on mobile, Left-aligned on desktop */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-12 lg:py-14">
        <div className="max-w-2xl text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Primary Punchy H1 with Brand Emblem */}
          <ScrollReveal direction="left" delay={300} distance={45}>
            <div className="flex flex-row items-center justify-center lg:justify-start gap-3 sm:gap-5">
              <Image
                src="/mdc-nobg.svg"
                alt="Maa Durga Chemicals Logo"
                width={361}
                height={343}
                priority
                className="h-16 sm:h-28 xl:h-36 w-auto aspect-[361/343] object-contain shrink-0"
              />
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-6xl xl:text-7xl text-primary leading-[1.12] text-left">
                MAA DURGA{" "}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-tint via-tint-light to-primary">
                  CHEMICALS
                </span>
              </h1>
            </div>
          </ScrollReveal>

          {/* Clear, Minimal Subtitle */}
          <ScrollReveal direction="left" delay={450} distance={40}>
            <p className="mt-5 sm:mt-6 font-semibold sm:text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
              Quality Chemicals. Reliable Transport. Trusted Service.
            </p>
          </ScrollReveal>

          {/* Action CTAs */}
          <ScrollReveal direction="up" delay={600} distance={36} className="w-full sm:w-auto">
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Button
                type="button"
                variant="heroPrimary"
                size="xl"
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto"
              >
                Get Wholesale Price Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <a href="#products" className="w-full sm:w-auto">
                <Button
                  type="button"
                  variant="heroOutline"
                  size="xl"
                  className="w-full sm:w-auto"
                >
                  Browse Chemicals Catalog
                </Button>
              </a>
            </div>
          </ScrollReveal>

          {/* Direct Contact Option */}
          <ScrollReveal direction="up" delay={750} distance={30} className="w-full sm:w-auto">
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-2 text-sm text-slate-500">
              <span>Need urgent bulk dispatch or sample specs?</span>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-4 py-2 sm:px-3 sm:py-1 text-sm font-bold text-primary hover:border-tint hover:text-tint hover:bg-tint/5 active:scale-95 transition-all whitespace-nowrap shadow-2xs"
              >
                <Phone className="h-3.5 w-3.5 text-tint shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {SITE_CONFIG.phone}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* ======================================================== */}
          {/* MOBILE VIEW: PICTURE DOWN FROM HERO TEXT                 */}
          {/* With vignette on ALL 4 SIDES                             */}
          {/* ======================================================== */}
          <ScrollReveal
            direction="up"
            delay={400}
            distance={35}
            duration={850}
            className="block lg:hidden w-full mt-8 sm:mt-10"
          >
            <div className="relative w-full max-w-lg mx-auto h-[260px] sm:h-[340px] rounded-2xl overflow-hidden bg-white">
              <Image
                src="/images/chemical-storage-area.png"
                alt="Industrial Acid Tank Factory & Bulk Storage Area"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              {/* All-4-Sides Vignette Scrims on Mobile */}
              {/* 1. Top Fade */}
              <div className="absolute top-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-10" />

              {/* 2. Bottom Fade */}
              <div className="absolute bottom-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />

              {/* 3. Left Fade */}
              <div className="absolute inset-y-0 left-0 w-16 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none z-10" />

              {/* 4. Right Fade */}
              <div className="absolute inset-y-0 right-0 w-16 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-10" />

              {/* Soft Radial Vignette for seamless feathered corners on mobile */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(255,255,255,0.95)_100%)] pointer-events-none z-10" />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* White Marquee at the very bottom of the hero section */}
      <div className="relative z-20 w-full shrink-0">
        <ScrollReveal direction="up" delay={250} distance={30} rootMargin="0px 0px -40px 0px">
          <Marquee variant="white" className="border-t border-slate-200/80 bg-white/95" />
        </ScrollReveal>
      </div>
    </section>
  );
}
