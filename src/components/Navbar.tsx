"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, Phone, FileText, ArrowRight } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { Tabs, type Tab } from "@/components/ui/vercel-tabs";
import { cn } from "@/lib/utils";

export interface NavbarProps {
  onOpenQuoteModal?: (productName?: string) => void;
  tabs?: Tab[];
}

const DEFAULT_TABS: Tab[] = NAV_LINKS.map((link) => ({
  id: link.href.replace("#", ""),
  label: link.label,
}));

export default function Navbar({ onOpenQuoteModal, tabs }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const currentTabs = tabs || DEFAULT_TABS;
  const [activeTab, setActiveTab] = useState<string>(
    pathname === "/products" || pathname === "/product" ? "products" : currentTabs[0]?.id || "hero"
  );

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Close mobile menu on window resize to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  // Smooth scroll helper with header offset
  const scrollToSection = useCallback((tabId: string, smooth: boolean = true) => {
    const element = document.getElementById(tabId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: smooth ? "smooth" : "auto",
      });
      return true;
    }
    return false;
  }, []);

  // Handle smooth scrolling or page navigation when a tab or mobile nav item is selected
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);

    if (pathname !== "/") {
      // If we are on a detailed view (e.g. /products or /product), go back to home page & section
      try {
        sessionStorage.setItem("pendingNavSection", tabId);
      } catch {
        // Fallback if sessionStorage is not accessible
      }
      router.push(`/#${tabId}`);
      return;
    }

    // If already on the home page, smoothly scroll to the section
    scrollToSection(tabId, true);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `/#${tabId}`);
    }
  };

  // Cross-page navigation handler: when landing on "/" with a target section or hash, scroll to it
  useEffect(() => {
    if (pathname === "/") {
      let targetId: string | null = null;
      try {
        targetId = sessionStorage.getItem("pendingNavSection");
        if (targetId) {
          sessionStorage.removeItem("pendingNavSection");
        }
      } catch {
        // ignore
      }

      if (!targetId && typeof window !== "undefined" && window.location.hash) {
        targetId = window.location.hash.replace("#", "");
      }

      if (targetId) {
        const attempt = () => {
          scrollToSection(targetId!);
          setActiveTab(targetId!);
        };

        const raf = requestAnimationFrame(() => {
          attempt();
        });
        const t1 = setTimeout(attempt, 80);
        const t2 = setTimeout(attempt, 250);
        const t3 = setTimeout(attempt, 500);

        return () => {
          cancelAnimationFrame(raf);
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      }
    } else if (pathname === "/products" || pathname === "/product") {
      const raf = requestAnimationFrame(() => {
        setActiveTab("products");
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname, scrollToSection]);

  // Listen to hash changes while on the home page
  useEffect(() => {
    if (pathname !== "/") return;

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        scrollToSection(hash, true);
        setActiveTab(hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [pathname, scrollToSection]);

  // Scroll spy to update active tab and shadow as user scrolls on the home page
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      if (pathname === "/") {
        const sectionIds = currentTabs.map((t) => t.id);
        const scrollPosition = window.scrollY + 120;
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const id = sectionIds[i];
          const el = document.getElementById(id);
          if (el) {
            const top = el.offsetTop;
            if (scrollPosition >= top) {
              setActiveTab(id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentTabs, pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      <nav
        aria-label="Primary"
        className={cn(
          "w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-slate-200",
          isScrolled ? "shadow-md" : "shadow-xs"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8 gap-4">
          {/* Logo / Brand with app icon */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                handleTabChange("hero");
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3 focus-visible:ring-2 focus-visible:ring-primary rounded-lg group flex-shrink-0"
            aria-label="Maa Durga Chemicals - Return to Home"
          >
            <Image
              src="/icon.svg"
              alt="Maa Durga Chemicals Logo"
              width={40}
              height={40}
              priority
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-contain shadow-xs group-hover:scale-105 transition-transform flex-shrink-0"
            />
            <div>
              <span className="block font-bold text-lg sm:text-xl tracking-tight text-primary leading-tight">
                Maa Durga <span className="text-tint">Chemicals</span>
              </span>
              <span className="hidden xl:block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Wholesaler &bull; Distributor &bull; Kolkata
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Tabs (Vercel Style) */}
          <div className="hidden lg:flex items-center overflow-x-auto scrollbar-none py-1">
            <Tabs
              tabs={currentTabs}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuoteModal?.()}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-tint transition-all hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <FileText className="mr-1.5 h-4 w-4 text-white" aria-hidden="true" />
              Request Quote
            </button>
          </div>

          {/* Mobile Right Controls: Quick Quote Button + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenQuoteModal?.()}
              className="inline-flex sm:hidden items-center justify-center rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-tint transition-colors"
            >
              Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-primary transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-slate-900 transition-transform duration-200" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6 text-slate-900 transition-transform duration-200" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[61px] bg-slate-950/40 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Dropdown / Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed top-[61px] left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-2xl lg:hidden max-h-[calc(100dvh-61px)] overflow-y-auto"
        >
          <div className="p-4 sm:p-6 space-y-4">
            {/* Navigation Links List */}
            <div className="space-y-1" role="list">
              {currentTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="listitem"
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                      "w-full text-left rounded-xl px-4 py-3 text-base font-medium transition-all flex items-center justify-between cursor-pointer",
                      isActive
                        ? "bg-primary/5 text-primary font-bold border-l-4 border-primary"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <span>{tab.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-slate-400 opacity-60" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Actions Card */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal?.();
                }}
                className="w-full inline-flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-md hover:bg-tint transition-all cursor-pointer"
              >
                <FileText className="mr-2 h-4 w-4 text-white" aria-hidden="true" />
                Request Wholesale Quote
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-tint" aria-hidden="true" />
                  Call Trade Desk
                </a>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}?text=Hello%20Maa%20Durga%20Chemicals,%20I%20am%20interested%20in%20wholesale%20chemical%20pricing.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500 bg-emerald-50 py-2.5 text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
