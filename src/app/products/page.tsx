"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";

export default function ProductsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalPrefillProduct, setModalPrefillProduct] = useState("");

  const handleOpenQuoteModal = (productName?: string) => {
    setModalPrefillProduct(productName || "");
    setQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setQuoteModalOpen(false);
    setModalPrefillProduct("");
  };

  return (
    <>
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none pt-24 pb-12 bg-slate-50 min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-2">
            <ol className="flex items-center space-x-2 text-sm text-slate-500">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </li>
              <li>
                <span className="text-slate-300">/</span>
              </li>
              <li className="font-semibold text-primary">Products Catalogue</li>
            </ol>
          </nav>
        </div>

        {/* Existing Products table section with search, tabs, pagination, and detail modals */}
        <Products onOpenQuoteModal={handleOpenQuoteModal} />
      </main>

      <Footer onOpenQuoteModal={handleOpenQuoteModal} />

      <QuoteModal
        isOpen={quoteModalOpen}
        prefilledProduct={modalPrefillProduct}
        onClose={handleCloseQuoteModal}
      />
    </>
  );
}

