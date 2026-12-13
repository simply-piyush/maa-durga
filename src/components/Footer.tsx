import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface FooterProps {
  onOpenQuoteModal?: () => void;
}

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const navLinks = [
    { label: "Home", href: "/#hero" },
    { label: "About Us", href: "/#about" },
    { label: "Products", href: "/#products" },
    { label: "Why Us", href: "/#why-choose-us" },
    { label: "Contact", href: "/#contact" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg
          className="h-4 w-4 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://x.com",
      icon: (
        <svg
          className="h-4 w-4 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg
          className="h-4 w-4 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg
          className="h-4 w-4 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      aria-label="Site Footer"
      className="bg-primary py-4 sm:py-12 border-t border-tint/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={200} distance={40} className="flex flex-col items-center justify-center text-center">
          
          {/* Centered Navigation Links */}
          <nav aria-label="Footer Navigation" className="mt-8 sm:mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm font-semibold text-slate-300">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 py-1 px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Buttons: White Outlines in Dark Background */}
          <div className="mt-8 flex items-center justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Maa Durga Chemicals on ${social.name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-sm transition-all duration-200 hover:bg-white hover:text-primary hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Business Details Summary */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city} - {SITE_CONFIG.address.postalCode}
            </a>
            <span className="hidden sm:inline text-slate-500" aria-hidden="true">&bull;</span>
            <a
              href={`tel:+91${SITE_CONFIG.landline.replace(/\D/g, "").replace(/^0/, "")}`}
              className="font-mono hover:text-white transition-colors"
            >
              Ph: {SITE_CONFIG.landline}
            </a>
            <span className="hidden sm:inline text-slate-500" aria-hidden="true">&bull;</span>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="font-mono hover:text-white transition-colors"
            >
              Mob: {SITE_CONFIG.phone.replace(/^\+91\s*/, "")}
            </a>
            <span className="hidden sm:inline text-slate-500" aria-hidden="true">&bull;</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          {/* Action Button: Get in touch */}
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm sm:text-base font-bold text-primary shadow-md border-2 border-transparent transition-all duration-200 hover:bg-slate-100 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              Get in touch
            </button>
          </div>

          {/* Copyright Line */}
          <p className="mt-10 text-xs sm:text-sm font-semibold text-slate-400">
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
