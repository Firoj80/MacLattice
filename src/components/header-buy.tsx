import { Download } from "lucide-react";
import { useLocalPricing } from "@/components/local-pricing";
import { WINDOWS_DOWNLOAD_HREF } from "@/data/site";
import { BUY_HREF } from "@/lib/buy";

export function HeaderBuy({ className = "" }: { className?: string }) {
  const price = useLocalPricing();
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href={BUY_HREF}
        data-ml-goal="initiate_checkout"
        data-ml-goal-plan="pro"
        className="hidden sm:inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white/80 transition-colors hover:border-sky-400/40 hover:text-white"
      >
        {price.lifetimePrice} Early Bird
      </a>
      <a
        href={WINDOWS_DOWNLOAD_HREF}
        download="ScanMyDisk-Setup-x64.exe"
        data-ml-goal="download_installer"
        className="purchase-button group !min-h-10 !px-4 !text-xs sm:!text-sm"
      >
        <Download className="size-3.5 shrink-0 text-sky-600" />
        <span>Download Free</span>
      </a>
    </div>
  );
}
