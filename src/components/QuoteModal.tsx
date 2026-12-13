"use client";

import { useMemo, useRef, useState } from "react";
import { CHEMICAL_PRODUCTS, SITE_CONFIG } from "@/lib/constants";
import { Mail, CheckCircle2, ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type BuyerType = "wholesale" | "retail" | "factory";

interface QuoteModalProps {
  isOpen: boolean;
  prefilledProduct?: string;
  onClose: () => void;
}

const BUYER_TYPE_LABELS: Record<BuyerType, string> = {
  wholesale: "Wholesaler / Stockist",
  retail: "Retail Shop / Dealer",
  factory: "End-User Factory",
};

const PACKAGING_OPTIONS = [
  "Standard Factory Pack",
  "25 kg / 50 kg HDPE Bags",
  "35 kg / 50 kg Carboys",
  "200 L / 250 kg Barrels & Drums",
  "Bulk Road Tanker Load",
] as const;

export default function QuoteModal({
  isOpen,
  prefilledProduct = "",
  onClose,
}: QuoteModalProps) {
  const chemicalTriggerRef = useRef<HTMLButtonElement>(null);
  const packagingTriggerRef = useRef<HTMLButtonElement>(null);

  const [buyerType, setBuyerType] = useState<BuyerType>("wholesale");
  const [selectedChemical, setSelectedChemical] = useState(prefilledProduct);
  const [quantity, setQuantity] = useState("");
  const [packaging, setPackaging] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [validationError, setValidationError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState("");

  const [prevPrefilledProduct, setPrevPrefilledProduct] =
    useState(prefilledProduct);
  if (prevPrefilledProduct !== prefilledProduct) {
    setPrevPrefilledProduct(prefilledProduct);
    if (prefilledProduct) {
      setSelectedChemical(prefilledProduct);
      setValidationError("");
    }
  }

  const inorganicProducts = useMemo(
    () => CHEMICAL_PRODUCTS.filter((p) => p.type === "inorganic"),
    []
  );
  const organicProducts = useMemo(
    () => CHEMICAL_PRODUCTS.filter((p) => p.type === "organic"),
    []
  );

  const selectedProductObj = useMemo(
    () => CHEMICAL_PRODUCTS.find((p) => p.name === selectedChemical),
    [selectedChemical]
  );

  const handleClose = () => {
    setSubmitted(false);
    setValidationError("");
    onClose();
  };

  const handleSelectBuyerType = (type: BuyerType) => {
    setBuyerType(type);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedChemical) {
      setValidationError("Please select a chemical product from the dropdown.");
      chemicalTriggerRef.current?.focus();
      return;
    }

    if (!packaging) {
      setValidationError("Please select a packaging type from the dropdown.");
      packagingTriggerRef.current?.focus();
      return;
    }

    if (!quantity.trim() || !name.trim() || !phone.trim() || !destination.trim()) {
      return;
    }

    setValidationError("");

    const buyerLabel = BUYER_TYPE_LABELS[buyerType] || buyerType;
    const emailSubject = "Quote request";
    const emailBody = `Quote Request Details:
------------------------------------------
• Chemical: ${selectedChemical}
• Purchasing As: ${buyerLabel}
• Quantity Needed: ${quantity.trim()}
• Packaging Type: ${packaging}
• Contact Name: ${name.trim()}
• Phone / WhatsApp: ${phone.trim()}
• Delivery Destination: ${destination.trim()}
------------------------------------------
Sent from Maa Durga Chemicals Website (${SITE_CONFIG.url})`;

    const generatedMailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    setMailtoUrl(generatedMailto);

    // Open user's default email client with prefilled Quote request
    window.location.href = generatedMailto;

    setSubmitted(true);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent className="max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border-slate-200">
        {submitted ? (
          <div className="py-6 text-center" role="status" aria-live="polite">
            <DialogHeader className="items-center text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <DialogTitle className="text-xl font-bold text-primary">
                Quote Request Email Prepared!
              </DialogTitle>
              <DialogDescription className="mt-2 text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                Your email client was opened with the subject{" "}
                <strong className="text-slate-900">&quot;Quote request&quot;</strong>{" "}
                and your selected fields addressed to{" "}
                <strong className="text-slate-900">{SITE_CONFIG.email}</strong>.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 flex flex-col gap-2.5">
              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-bold text-white hover:bg-tint transition-colors"
                >
                  <Mail className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>Click here if email didn&apos;t open automatically</span>
                </a>
              )}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Hello Maa Durga Chemicals, I have submitted a Quote request for ${selectedChemical} (${quantity}, ${packaging}, delivering to ${destination}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                Also Fast-Track via WhatsApp &rarr;
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-xl bg-slate-100 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-xl font-bold text-primary">
                Request Spot Chemical Price
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Select all required details to prepare your quotation email.
              </DialogDescription>
            </DialogHeader>

            {validationError && (
              <div
                id="quote-validation-error"
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {validationError}
              </div>
            )}

            {/* Field 1: Buyer Type Selection */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                I am purchasing as: <span className="text-tint">*</span>
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "wholesale", label: "Wholesaler / Stockist" },
                    { id: "retail", label: "Retail Shop / Dealer" },
                    { id: "factory", label: "End-User Factory" },
                  ] as const
                ).map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleSelectBuyerType(type.id)}
                    className={`rounded-xl border py-2 px-2 text-center text-xs font-semibold transition-all cursor-pointer ${
                      buyerType === type.id
                        ? "border-tint bg-tint/10 text-primary ring-1 ring-tint"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Field 2: Chemical Selector (Shadcn DropdownMenu) */}
            <div>
              <label
                htmlFor="modal-chemical-trigger"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Select Chemical <span className="text-tint">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    ref={chemicalTriggerRef}
                    id="modal-chemical-trigger"
                    type="button"
                    aria-describedby={
                      !selectedChemical && validationError
                        ? "quote-validation-error"
                        : undefined
                    }
                    className={`w-full rounded-xl border bg-white px-3 py-2 text-xs text-left flex items-center justify-between gap-2 transition-colors focus:border-tint focus:outline-none focus:ring-2 focus:ring-tint/20 cursor-pointer ${
                      !selectedChemical && validationError
                        ? "border-red-400"
                        : "border-slate-300"
                    } ${selectedChemical ? "text-slate-900 font-medium" : "text-slate-500"}`}
                  >
                    <span className="truncate">
                      {selectedProductObj
                        ? `${selectedProductObj.name} (HSN ${selectedProductObj.hsnCode})`
                        : selectedChemical || "Select an Organic or Inorganic Chemical *"}
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-64"
                >
                  <DropdownMenuRadioGroup
                    value={selectedChemical}
                    onValueChange={(value) => {
                      setSelectedChemical(value);
                      setValidationError("");
                    }}
                  >
                    {inorganicProducts.map((p) => (
                      <DropdownMenuRadioItem key={p.id} value={p.name}>
                        {p.name} (HSN {p.hsnCode})
                      </DropdownMenuRadioItem>
                    ))}
                    {organicProducts.map((p) => (
                      <DropdownMenuRadioItem key={p.id} value={p.name}>
                        {p.name} (HSN {p.hsnCode})
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Field 3 & 4: Quantity & Packaging Type (Shadcn DropdownMenu) */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-qty"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                >
                  Quantity Needed <span className="text-tint">*</span>
                </label>
                <input
                  id="modal-qty"
                  type="text"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 500 KG / 2 MT"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-tint focus:ring-2 focus:ring-tint/20"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-packaging-trigger"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                >
                  Packaging Type <span className="text-tint">*</span>
                </label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      ref={packagingTriggerRef}
                      id="modal-packaging-trigger"
                      type="button"
                      aria-describedby={
                        !packaging && validationError
                          ? "quote-validation-error"
                          : undefined
                      }
                      className={`w-full rounded-xl border bg-white px-3 py-2 text-xs text-left flex items-center justify-between gap-2 transition-colors focus:border-tint focus:outline-none focus:ring-2 focus:ring-tint/20 cursor-pointer ${
                        !packaging && validationError
                          ? "border-red-400"
                          : "border-slate-300"
                      } ${packaging ? "text-slate-900 font-medium" : "text-slate-500"}`}
                    >
                      <span className="truncate">
                        {packaging || "Select Packaging *"}
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-60"
                  >
                    <DropdownMenuRadioGroup
                      value={packaging}
                      onValueChange={(value) => {
                        setPackaging(value);
                        setValidationError("");
                      }}
                    >
                      {PACKAGING_OPTIONS.map((option) => (
                        <DropdownMenuRadioItem key={option} value={option}>
                          {option}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Field 5 & 6: Contact Name & Phone / WhatsApp */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                >
                  Contact Name <span className="text-tint">*</span>
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-tint focus:ring-2 focus:ring-tint/20"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                >
                  Phone / WhatsApp <span className="text-tint">*</span>
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 94330 XXXXX"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-tint focus:ring-2 focus:ring-tint/20"
                />
              </div>
            </div>

            {/* Field 7: Delivery Destination */}
            <div>
              <label
                htmlFor="modal-destination"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Delivery City / Pin Code <span className="text-tint">*</span>
              </label>
              <input
                id="modal-destination"
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Kolkata / Howrah / Patna / Asansol"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-tint focus:ring-2 focus:ring-tint/20"
              />
            </div>

            {/* Submit Action: "Get Quote" */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-white shadow-md hover:bg-tint transition-all hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer flex items-center justify-center gap-2"
              >
                <Mail className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Get Quote</span>
              </button>
              <p className="mt-2 text-center text-[11px] text-slate-500">
                Clicking &quot;Get Quote&quot; opens your email client with your quote request prefilled for our sales desk.
              </p>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
