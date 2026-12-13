"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface CornerSvgConfig {
  id: string;
  src: string;
  width: number;
  height: number;
  side: "left" | "right";
  edge: "top" | "bottom";
  positionClass: string;
  compactSizeClass: string;
  pageSizeClass: string;
}

const CORNER_SVGS: CornerSvgConfig[] = [
  {
    id: "top-left",
    src: "/bg-svg/top-left.svg",
    width: 220,
    height: 266,
    side: "left",
    edge: "top",
    positionClass: "top-2 -left-3 sm:top-4 sm:-left-1 lg:left-0",
    compactSizeClass: "w-20 sm:w-28 md:w-32 lg:w-40 xl:w-44",
    pageSizeClass: "w-24 sm:w-32 md:w-40 lg:w-44 xl:w-52",
  },
  {
    id: "top-right",
    src: "/bg-svg/top-right.svg",
    width: 316,
    height: 618,
    side: "right",
    edge: "top",
    positionClass: "top-0 -right-3 sm:-right-1 lg:right-0",
    compactSizeClass: "w-20 sm:w-28 md:w-32 lg:w-36 xl:w-44",
    pageSizeClass: "w-24 sm:w-32 md:w-40 lg:w-44 xl:w-52",
  },
  {
    id: "bottom-left",
    src: "/bg-svg/bottom-left.svg",
    width: 191,
    height: 248,
    side: "left",
    edge: "bottom",
    positionClass: "bottom-0 -left-3 sm:-left-1 lg:left-0",
    compactSizeClass: "w-20 sm:w-28 md:w-32 lg:w-40 xl:w-44",
    pageSizeClass: "w-24 sm:w-32 md:w-40 lg:w-44 xl:w-52",
  },
  {
    id: "bottom-right",
    src: "/bg-svg/bottom-right.svg",
    width: 257,
    height: 337,
    side: "right",
    edge: "bottom",
    positionClass: "bottom-0 -right-3 sm:-right-1 lg:right-0",
    compactSizeClass: "w-20 sm:w-28 md:w-32 lg:w-40 xl:w-44",
    pageSizeClass: "w-24 sm:w-32 md:w-40 lg:w-44 xl:w-52",
  },
];

interface CornerSvgItemProps {
  item: CornerSvgConfig;
  textRevealed: boolean;
  variant: "compact" | "page";
}

function CornerSvgItem({ item, textRevealed, variant }: CornerSvgItemProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rootMargin =
      item.edge === "top"
        ? "0px 0px 0px 0px"
        : variant === "compact"
          ? "0px 0px 80px 0px"
          : "0px 0px -40px 0px";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (wrapperRef.current) {
            observer.unobserve(wrapperRef.current);
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin,
      }
    );

    const el = wrapperRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, [item.edge, variant]);

  const shouldShow = textRevealed && inView;

  const delayMs =
    item.edge === "top"
      ? 450
      : variant === "compact"
        ? 600
        : 150;

  const sizeClass =
    variant === "compact" ? item.compactSizeClass : item.pageSizeClass;

  return (
    <div
      ref={wrapperRef}
      className={`pointer-events-none select-none absolute ${item.positionClass} ${sizeClass}`}
    >
      <div
        className="bg-svg-swoop w-full"
        style={{
          opacity: shouldShow ? 0.3 : 0,
          transform: shouldShow
            ? "translate3d(0, 0, 0)"
            : item.side === "left"
              ? "translate3d(-115%, 0, 0)"
              : "translate3d(115%, 0, 0)",
          transitionProperty: "opacity, transform",
          transitionDuration: "950ms",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          transitionDelay: `${delayMs}ms`,
          willChange: shouldShow ? "auto" : "opacity, transform",
        }}
      >
        <Image
          src={item.src}
          alt=""
          width={item.width}
          height={item.height}
          unoptimized
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}

export interface ProductsCornerSvgsProps {
  textRevealed: boolean;
  variant?: "compact" | "page";
}

/**
 * Decorative corner chemical structure & glassware SVGs that swoop in from
 * the left and right edges on scroll after the section text appears.
 */
export default function ProductsCornerSvgs({
  textRevealed,
  variant = "compact",
}: ProductsCornerSvgsProps) {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {CORNER_SVGS.map((item) => (
        <CornerSvgItem
          key={item.id}
          item={item}
          textRevealed={textRevealed}
          variant={variant}
        />
      ))}
    </div>
  );
}
