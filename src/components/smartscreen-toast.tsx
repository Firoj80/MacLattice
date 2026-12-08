import { useEffect, useState } from "react";
import { Download, ShieldCheck, X } from "lucide-react";
import { SITE } from "@/data/site";

export function SmartScreenToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href="/download/windows"]');
      if (!anchor) return;
      setVisible(true);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVisible(false);
    };

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="smartscreen-toast"
      className="fixed right-4 bottom-4 left-4 z-[60] mx-auto max-w-md rounded-2xl border border-sky-400/35 bg-slate-950/95 p-4 text-left shadow-2xl backdrop-blur-xl sm:right-5 sm:bottom-5 sm:left-auto"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
          <Download className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-white">
              Downloading Scan My Disk for Windows (v{SITE.windowsVersion})...
            </p>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss SmartScreen download tip"
              className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-white/75">
            Quick tip: Because we&apos;re an indie Windows app, Windows SmartScreen may appear on first run — click{" "}
            <strong className="font-semibold text-sky-300">More info → Run anyway</strong>. Scanning all 9 views,
            duplicates &amp; profiles is 100% free.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/90">
            <ShieldCheck className="size-3.5 text-sky-400" />
            <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5">More info</span>
            <span className="text-white/50">→</span>
            <span className="rounded border border-sky-400/35 bg-sky-500/20 px-2 py-0.5 text-sky-300">
              Run anyway
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
