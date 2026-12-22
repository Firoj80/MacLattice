import { createContext, useContext, type ReactNode } from "react";
import { SITE } from "@/data/site";
import { type LocalPrice } from "@/lib/local-pricing";

const base = {
  lifetimePrice: SITE.lifetimePrice as string,
  regularPrice: SITE.regularPrice as string,
  family: SITE.familyPrice as string,
  familyCompare: SITE.familyComparePrice as string,
  familySavings: SITE.familySavings as string,
  localized: false,
  currency: "USD",
};

const PricingContext = createContext(base);

export function LocalPricingProvider({ children }: { children: ReactNode; initial?: LocalPrice }) {
  return <PricingContext.Provider value={base}>{children}</PricingContext.Provider>;
}

export function useLocalPricing() {
  return useContext(PricingContext);
}

export function PricingNote() {
  return (
    <p className="mt-3 text-center text-xs leading-relaxed text-muted">
      Prices in USD ($6.99 Single / $9.99 Family Pack). One-time payment. Taxes confirmed at checkout.
    </p>
  );
}
