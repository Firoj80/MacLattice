import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { useLocalPricing } from "@/components/local-pricing";
import { SITE, availabilitySentence } from "@/data/site";
import { BUY_HREF } from "@/lib/buy";

export function BlogCta() {
  const price = useLocalPricing();
  return (
    <footer className="mt-16 border-t border-border pt-8">
      <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center md:p-12 md:text-left">
        <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:gap-10">
          <div className="flex-1 min-w-0">
            <h3 className="font-display mb-4 text-2xl font-medium tracking-tight text-fg md:text-3xl">
              Finding these files too slow?
            </h3>
            <p className="mb-6 text-lg leading-relaxed text-muted">
              {SITE.brand} maps your drive across 8 interactive views, finds duplicates, and
              stages safe cleanups via the Recycle Bin. {availabilitySentence()}
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center md:justify-start">
              <a
                href={BUY_HREF}
                data-ml-goal="initiate_checkout"
                data-ml-goal-plan="pro"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium whitespace-nowrap text-primary-fg shadow-lg transition-all hover:brightness-110 sm:w-auto"
              >
                <span>Buy licence · {price.lifetimePrice}</span>
                <ArrowRight className="size-4 shrink-0" />
              </a>
              <Link
                to="/license"
                data-ml-goal="click_download_nav"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-medium whitespace-nowrap text-fg transition-all hover:border-primary/40 sm:w-auto"
              >
                <Download className="size-4 shrink-0 text-primary" />
                <span>Download for Windows</span>
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted">
              One-time lifetime payment · 15-day refund guarantee · 100% offline
            </p>
          </div>
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-border shadow-xl md:w-[255px]">
            <img
              src="/windows-real-scan.webp?v=0.1.12"
              alt="ScanMyDisk Windows disk analyzer treemap"
              width={1200}
              height={673}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
