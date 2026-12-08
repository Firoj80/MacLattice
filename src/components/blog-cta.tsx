import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { useLocalPricing } from "@/components/local-pricing";
import { SITE, WINDOWS_DOWNLOAD_HREF, availabilitySentence } from "@/data/site";
import { BUY_HREF } from "@/lib/buy";

export function BlogCta({ isMac = false }: { isMac?: boolean } = {}) {
  const price = useLocalPricing();
  return (
    <footer className="mt-16 border-t border-border pt-8">
      <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center md:p-12 md:text-left">
        <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:gap-10">
          <div className="flex-1 min-w-0">
            <h3 className="font-display mb-3 text-2xl font-medium tracking-tight text-fg md:text-3xl">
              Find what's filling your Windows 11 drive — Free to Scan
            </h3>
            <p className="mb-6 text-base leading-relaxed text-muted md:text-lg">
              Explore all 9 visual maps, SHA-256 duplicates, and Cleanup Profiles free. Unlock Recycle-Bin-only cleanup
              and scheduled maintenance with our one-time Early Bird lifetime license ({price.lifetimePrice}, reg.{" "}
              <s className="text-muted/70">{price.regularPrice}</s>) — zero subscriptions, 100% offline.
              {isMac ? ` ${availabilitySentence()}` : ""}
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center md:justify-start">
              <a
                href={WINDOWS_DOWNLOAD_HREF}
                download="ScanMyDisk-Setup-x64.exe"
                data-ml-goal="download_installer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-primary-fg shadow-lg transition-all hover:brightness-110 sm:w-auto"
              >
                <Download className="size-4 shrink-0" />
                <span>Download Free for Windows</span>
              </a>
              <a
                href={BUY_HREF}
                data-ml-goal="initiate_checkout"
                data-ml-goal-plan="pro"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-medium whitespace-nowrap text-fg transition-all hover:border-primary/40 sm:w-auto"
              >
                <span>Unlock Lifetime (Early Bird · {price.lifetimePrice})</span>
                <ArrowRight className="size-4 shrink-0 text-primary" />
              </a>
            </div>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-muted">
              <p>
                Free to scan all 9 views, SHA-256 duplicates &amp; profiles · 15-day refund guarantee · 100% offline
              </p>
              <Link
                to="/blog/$slug"
                params={{ slug: "windows-11-disk-space-analyzer-and-safe-disk-cleaner" }}
                className="inline-flex items-center justify-center gap-1 font-medium text-primary hover:underline md:justify-start"
              >
                <span>Read the full Scan My Disk Windows 11 feature guide →</span>
              </Link>
            </div>
          </div>
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-border shadow-xl md:w-[255px]">
            <img
              src="/windows-real-scan.webp?v=0.1.13"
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
