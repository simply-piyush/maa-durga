import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Catalogue | Maa Durga Chemicals - Industrial Chemicals Kolkata",
  description:
    "Explore our complete inventory of Chapter 28 (Inorganic) and Chapter 29 (Organic) industrial chemicals. Search by chemical name, HSN code, and chemical formula.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

