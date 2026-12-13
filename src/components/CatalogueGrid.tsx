"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProductsCornerSvgs from "@/components/ui/ProductsCornerSvgs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ChemicalCompoundTile {
  name: string;
  formula: string;
  fillClass: string;
  fontSize: string;
}

// Mathematically smooth pointy-topped hexagon with rounded corners (r=12px curve radius)
const ROUNDED_HEX_PATH =
  "M 39.6 10.0 Q 50.0 4.0, 60.4 10.0 L 86.1 24.8 Q 96.5 30.8, 96.5 42.8 L 96.5 72.3 Q 96.5 84.3, 86.1 90.2 L 60.4 105.0 Q 50.0 111.0, 39.6 105.0 L 13.9 90.2 Q 3.5 84.3, 3.5 72.3 L 3.5 42.8 Q 3.5 30.8, 13.9 24.8 Z";

// 18 core compounds arranged in 5 rows: 3 - 4 - 5 - 4 - 3
// with the laboratory chemical flask at the exact center (Row 3, item 3)
const ROW_1: ChemicalCompoundTile[] = [
  { name: "Caustic Soda", formula: "NaOH", fillClass: "fill-primary", fontSize: "text-xs sm:text-sm" },
  { name: "Hydrochloric Acid", formula: "HCl", fillClass: "fill-tint", fontSize: "text-xs sm:text-sm" },
  { name: "Sulphuric Acid", formula: "H₂SO₄", fillClass: "fill-primary-deep", fontSize: "text-[11px] sm:text-xs" },
];

const ROW_2: ChemicalCompoundTile[] = [
  { name: "Nitric Acid", formula: "HNO₃", fillClass: "fill-tint", fontSize: "text-[11px] sm:text-xs" },
  { name: "Glacial Acetic Acid", formula: "CH₃COOH", fillClass: "fill-primary", fontSize: "text-[9.5px] sm:text-[10.5px]" },
  { name: "Hydrogen Peroxide", formula: "H₂O₂", fillClass: "fill-tint-light", fontSize: "text-[11px] sm:text-xs" },
  { name: "Soda Ash", formula: "Na₂CO₃", fillClass: "fill-primary-deep", fontSize: "text-[11px] sm:text-xs" },
];

const ROW_3_LEFT: ChemicalCompoundTile[] = [
  { name: "Methanol", formula: "CH₃OH", fillClass: "fill-primary-deep", fontSize: "text-[11px] sm:text-xs" },
  { name: "Isopropyl Alcohol", formula: "C₃H₈O", fillClass: "fill-primary", fontSize: "text-[11px] sm:text-xs" },
];

const ROW_3_RIGHT: ChemicalCompoundTile[] = [
  { name: "Acetone", formula: "C₃H₆O", fillClass: "fill-tint", fontSize: "text-[11px] sm:text-xs" },
  { name: "Citric Acid", formula: "C₆H₈O₇", fillClass: "fill-tint-light", fontSize: "text-[9.5px] sm:text-[10.5px]" },
];

const ROW_4: ChemicalCompoundTile[] = [
  { name: "Sodium Hypochlorite", formula: "NaOCl", fillClass: "fill-primary", fontSize: "text-[11px] sm:text-xs" },
  { name: "Potassium Hydroxide", formula: "KOH", fillClass: "fill-primary-deep", fontSize: "text-xs sm:text-sm" },
  { name: "Calcium Chloride", formula: "CaCl₂", fillClass: "fill-tint-light", fontSize: "text-[11px] sm:text-xs" },
  { name: "Phosphoric Acid", formula: "H₃PO₄", fillClass: "fill-tint", fontSize: "text-[11px] sm:text-xs" },
];

const ROW_5: ChemicalCompoundTile[] = [
  { name: "Zinc Sulphate", formula: "ZnSO₄", fillClass: "fill-primary-deep", fontSize: "text-[11px] sm:text-xs" },
  { name: "Copper Sulphate", formula: "CuSO₄", fillClass: "fill-primary", fontSize: "text-[11px] sm:text-xs" },
  { name: "Ferrous Sulphate", formula: "FeSO₄", fillClass: "fill-tint", fontSize: "text-[11px] sm:text-xs" },
];

function HexagonCompound({ item }: { item: ChemicalCompoundTile }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href="/products"
          className="relative group cursor-pointer transition-transform duration-200 hover:scale-115 hover:z-30 block select-none focus:outline-none"
          aria-label={`${item.name} (${item.formula})`}
        >
          {/* Hexagon Shape Container with Rounded Corners */}
          <div className="relative w-[54px] h-[62px] sm:w-[68px] sm:h-[78px] flex items-center justify-center">
            <svg
              viewBox="0 0 100 115"
              className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-sm transition-all duration-200 group-hover:drop-shadow-md"
            >
              <path
                d={ROUNDED_HEX_PATH}
                strokeWidth="2.5"
                className={`${item.fillClass} stroke-white/25 transition-all duration-200 group-hover:stroke-white/80`}
              />
            </svg>

            {/* Compound Formula */}
            <div className="relative z-10 flex items-center justify-center text-center px-1">
              <span
                className={`font-mono font-black text-white tracking-tight leading-none select-none ${item.fontSize}`}
              >
                {item.formula}
              </span>
            </div>
          </div>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="top">
        <span>{item.name} • {item.formula}</span>
      </TooltipContent>
    </Tooltip>
  );
}

function HexagonCenterFlask() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href="/products"
          className="relative group cursor-pointer transition-transform duration-300 hover:scale-120 hover:z-30 block select-none focus:outline-none"
          aria-label="Chemical Quality Testing Laboratory"
        >
          {/* Hexagon Frame with Outline Style and Rounded Corners */}
          <div className="relative w-[54px] h-[62px] sm:w-[68px] sm:h-[78px] flex items-center justify-center">
            <svg
              viewBox="0 0 100 115"
              className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md transition-all duration-200 group-hover:drop-shadow-lg"
            >
              <path
                d={ROUNDED_HEX_PATH}
                strokeWidth="3.5"
                className="fill-white stroke-primary transition-all duration-200 group-hover:fill-slate-50 group-hover:stroke-tint"
              />
            </svg>

            {/* Outline-style Experiment Chemical Flask Icon */}
            <div className="relative z-10 flex flex-col items-center justify-center text-primary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 sm:h-7 sm:w-7 text-primary transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                {/* Conical Flask Outline */}
                <path d="M10 2v5.5L4.5 19.5A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-2.5L14 7.5V2" />
                <path d="M8.5 2h7" />
                {/* Liquid Level Line */}
                <path d="M7 16h10" strokeDasharray="2 1" />
                {/* Reaction Bubbles */}
                <circle cx="10" cy="18" r="0.75" fill="currentColor" />
                <circle cx="14" cy="18.5" r="0.5" fill="currentColor" />
                <circle cx="12" cy="14" r="0.6" fill="currentColor" />
              </svg>
            </div>
          </div>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="top">
        <span>Quality Testing Lab • 100% Pure Specs</span>
      </TooltipContent>
    </Tooltip>
  );
}

export default function CatalogueGrid() {
  const [textRevealed, setTextRevealed] = useState(false);

  return (
    <section
      id="products"
      aria-labelledby="catalogue-heading"
      className="relative w-full bg-slate-50 py-16 sm:py-20 lg:py-24 border-t border-slate-200 overflow-hidden"
    >
      <ProductsCornerSvgs textRevealed={textRevealed} variant="compact" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* ======================================================== */}
          {/* LEFT COLUMN: TITLE, DESCRIPTION & "SEE MORE" BUTTON       */}
          {/* ======================================================== */}
          <ScrollReveal
            direction="left"
            delay={150}
            distance={40}
            onReveal={() => setTextRevealed(true)}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            
            {/* Clear Headline */}
            <h2
              id="catalogue-heading"
              className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl leading-tight"
            >
              Browse Our <span className="text-tint">Product Catalogue</span>
            </h2>

            {/* Description */}
            <div className="mt-4 max-w-xl">
              <p className="text-base font-semibold text-slate-700">
                Our best selling chemicals:
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm sm:text-base text-slate-600">
                {[
                  { formula: "HCl", name: "Hydrochloric Acid" },
                  { formula: "H₂SO₄", name: "Sulphuric Acid" },
                  { formula: "NaOH", name: "Caustic Soda" },
                  { formula: "CaCl₂", name: "Calcium Chloride" },
                  { formula: "H₂O₂", name: "Hydrogen Peroxide" },
                ].map((item) => (
                  <li key={item.formula} className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-tint shrink-0" aria-hidden="true" />
                    <span className="font-mono font-bold text-primary">{item.formula}</span>
                    <span className="text-slate-500">&mdash; {item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feature Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                30+ Verified Chemicals
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-tint" aria-hidden="true" />
                100% GST Compliant
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                Dedicated Bulk Fleet
              </span>
            </div>

            {/* See More Button */}
            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white shadow-md hover:bg-tint hover:shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span>See More</span>
                <ArrowRight className="h-5 w-5 text-white" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: HEXAGONAL HONEYCOMB GRID (3-4-5-4-3)       */}
          {/* With Chemical Experiment Flask at dead center            */}
          {/* ======================================================== */}
          <ScrollReveal
            direction="right"
            delay={250}
            distance={40}
            className="w-full lg:w-1/2 flex items-center justify-center"
          >
            <div
              className="flex flex-col items-center select-none py-2"
              role="region"
              aria-label="Hexagonal Chemical Compounds Grid"
            >
              {/* Row 1: 3 Hexagons */}
              <div className="flex justify-center items-center gap-2 sm:gap-2.5 z-10">
                {ROW_1.map((item, idx) => (
                  <HexagonCompound key={`r1-${idx}`} item={item} />
                ))}
              </div>

              {/* Row 2: 4 Hexagons (Interlocking) */}
              <div className="flex justify-center items-center gap-2 sm:gap-2.5 -mt-3 sm:-mt-4 z-10">
                {ROW_2.map((item, idx) => (
                  <HexagonCompound key={`r2-${idx}`} item={item} />
                ))}
              </div>

              {/* Row 3: 5 Hexagons (2 Left + Center Chemical Flask + 2 Right) */}
              <div className="flex justify-center items-center gap-2 sm:gap-2.5 -mt-3 sm:-mt-4 z-20">
                {ROW_3_LEFT.map((item, idx) => (
                  <HexagonCompound key={`r3-left-${idx}`} item={item} />
                ))}

                {/* THE CENTER CHEMICAL EXPERIMENT FLASK (OUTLINE STYLE) */}
                <HexagonCenterFlask />

                {ROW_3_RIGHT.map((item, idx) => (
                  <HexagonCompound key={`r3-right-${idx}`} item={item} />
                ))}
              </div>

              {/* Row 4: 4 Hexagons (Interlocking) */}
              <div className="flex justify-center items-center gap-2 sm:gap-2.5 -mt-3 sm:-mt-4 z-10">
                {ROW_4.map((item, idx) => (
                  <HexagonCompound key={`r4-${idx}`} item={item} />
                ))}
              </div>

              {/* Row 5: 3 Hexagons */}
              <div className="flex justify-center items-center gap-2 sm:gap-2.5 -mt-3 sm:-mt-4 z-10">
                {ROW_5.map((item, idx) => (
                  <HexagonCompound key={`r5-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
