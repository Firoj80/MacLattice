import { useLocalPricing } from "@/components/local-pricing";
import { PricingNote } from "@/components/local-pricing";
import { EarlyBirdProgress } from "@/components/early-bird-progress";
import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  ArrowRight,
  ChevronDown,
  HardDrive,
  Layers,
  Copy,
  Camera,
  Activity,
  Sparkles,
  ShieldCheck,
  Cpu,
  Clock,
  ExternalLink,
  Download,
  SlidersHorizontal,
} from "lucide-react";
import { JoinShell } from "@/components/signup/join-shell";
import { JsonLd } from "@/components/json-ld";
import { JOIN_FAQ, JOIN_VIEWS } from "@/data/join";
import { SITE, WINDOWS_DOWNLOAD_HREF, availabilitySentence } from "@/data/site";
import { BUY_FAMILY_HREF, BUY_HREF } from "@/lib/buy";
import { HOME_DESCRIPTION, HOME_TITLE, faqJsonLd, pageHead, softwareJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: SignupLanding,
  head: () => pageHead({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
});

function SignupLanding() {
  return (
    <JoinShell>
      <JsonLd data={softwareJsonLd()} />
      <JsonLd data={faqJsonLd(JOIN_FAQ)} />
      <Hero />
      <Proof />
      <Hogs />
      <ScanSeeClear />
      <How />
      <Pricing />
      <Views />
      <Guides />
      <Faq />
      <Close />
    </JoinShell>
  );
}

function EarlyBirdBanner() {
  const price = useLocalPricing();
  return (
    <a href="#pricing" data-ml-goal="view_pricing" className="offer-pill" aria-label={`Early bird ${price.lifetimePrice}, then ${price.regularPrice}. View pricing.`}>
      <span className="offer-label">Early-bird</span>
      <span><strong className="font-semibold text-fg">{price.lifetimePrice}</strong><span className="text-muted">, then </span><s className="text-muted">{price.regularPrice}</s></span>
      <ArrowRight className="size-3.5 text-muted" />
    </a>
  );
}

function Hero() {
  const price = useLocalPricing();
  return (
    <section className="glow-ambient relative mx-auto max-w-5xl px-6 pt-16 pb-16 text-center lg:pt-24 lg:pb-20">
      <div className="mb-6"><EarlyBirdBanner /></div>
      <h1 className="text-gradient mx-auto mb-6 max-w-4xl text-[2.75rem] leading-[1.04] font-bold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4rem]">
        See what’s eating your disk space
      </h1>
      <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/70">
        ScanMyDisk (v{SITE.windowsVersion}) is a visual disk space analyzer built for Windows 10 &amp; 11. Download and scan
        your drives free across all 9 Explore Views, then unlock Recycle-Bin-only cleanup and scheduled maintenance with our{" "}
        <strong className="font-semibold text-white">{price.lifetimePrice} Early Bird</strong>{" "}
        <s className="text-white/50">{price.regularPrice}</s> lifetime license (first {SITE.earlyBirdLimit} licenses).
      </p>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={WINDOWS_DOWNLOAD_HREF}
          download="ScanMyDisk-Setup-x64.exe"
          data-ml-goal="download_installer"
          className="purchase-button group"
        >
          <Download className="size-4 text-sky-600" />
          <span>Download Free for Windows</span>
        </a>
        <a
          href={BUY_HREF}
          data-ml-goal="initiate_checkout"
          data-ml-goal-plan="pro"
          className="purchase-button purchase-button-secondary group"
        >
          <span>
            Unlock Lifetime · {price.lifetimePrice} Early Bird{" "}
            <s className="text-xs font-normal text-muted">{price.regularPrice}</s>
          </span>
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-muted">
        Free to scan all 9 views, SHA-256 duplicates &amp; profiles · {price.lifetimePrice} Early Bird (reg. {price.regularPrice}) to unlock cleanup · Windows 10 &amp; 11 (64-bit) · 100% offline · No account needed
      </p>
      <div className="mt-6 flex flex-col items-center gap-2 text-sm sm:flex-row sm:justify-center sm:gap-8">
        <p className="text-white/80">
          Available now:{" "}
          <Link to="/windows" className="font-semibold text-white underline-offset-2 hover:underline">
            Windows 10 &amp; 11
          </Link>
        </p>
        <p className="text-white/60">
          License recovery:{" "}
          <Link to="/license" className="font-semibold text-white/80 underline-offset-2 hover:underline">
            Downloads &amp; key portal
          </Link>
        </p>
        <p className="text-white/60">
          Coming soon:{" "}
          <Link to="/macos" className="font-semibold text-white/80 underline-offset-2 hover:underline">
            macOS
          </Link>
        </p>
      </div>
      <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 p-2 text-left shadow-2xl">
        <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2 pb-2 text-xs text-white/50">
          <div className="flex items-center gap-1.5">
            <div className="size-2.5 rounded-full bg-red-500/70"></div>
            <div className="size-2.5 rounded-full bg-yellow-500/70"></div>
            <div className="size-2.5 rounded-full bg-green-500/70"></div>
            <span className="ml-2 font-mono text-[11px] text-white/50">Scan My Disk v{SITE.windowsVersion} — System32 scan</span>
          </div>
          <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-400">Free to Scan · Windows</span>
        </div>
        <img
          src="/windows-real-scan.webp?v=0.1.13"
          alt="ScanMyDisk Windows disk analyzer treemap"
          width={1680}
          height={882}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full rounded-lg"
        />
      </div>
    </section>
  );
}

function Proof() {
  const price = useLocalPricing();
  const items = [
    { k: "Free Forever Scanning", v: "All 9 views, duplicates & profiles", icon: Sparkles },
    { k: "Early-Bird Cleanup Unlock", v: `${price.lifetimePrice} once · reg. ${price.regularPrice}`, icon: ShieldCheck },
    { k: "Cloud-Safe & 100% Local", v: "Skips OneDrive Offline placeholders", icon: Cpu },
    { k: "Hard Recycle-Only Safety", v: "Permanent deletes explicitly aborted", icon: Clock },
  ];
  return (
    <div className="border-y border-white/10 bg-white/[0.015] px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
        {items.map(({ k, v, icon: Icon }, i) => (
          <div
            key={k}
            className={`flex items-start gap-3.5 px-3 py-6 md:px-6 md:py-7 ${
              i ? "border-white/5 md:border-l" : ""
            } ${i >= 2 ? "border-t border-white/5 md:border-t-0" : ""}`}
          >
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
              <Icon className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{k}</p>
              <p className="mt-0.5 text-xs text-muted">{v}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hogs() {
  const items = [
    ["System Data", "caches, logs, snapshots, temp files", "Hidden system folders that won't explain themselves."],
    ["Build caches", "Visual Studio, Gradle, old installers", "Every build leaves gigabytes behind. Safe to clear once reviewed."],
    ["Docker disk image", "Docker Desktop VHDX", "One virtual disk file that can quietly grow to tens of gigabytes."],
    ["node_modules", "one in every repo you've cloned", "Hundreds of copies across old projects. Find them in one scan."],
    ["Duplicate files", "photos, videos, downloads", "Same file, multiple copies. Keep the keeper and delete the rest."],
    ["Uninstall leftovers", "AppData and ProgramData", "Uninstalling an app often leaves residual caches and telemetry."],
  ];
  return (
    <section id="features" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-xs font-semibold tracking-wider text-sky-400 uppercase">Where the space goes</p>
        <h2 className="mx-auto mb-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">
          Six things that silently fill a drive.
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-lg text-white/60">
          The biggest files hide in folders you rarely open. {SITE.name} finds them in one scan.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, path, body]) => (
            <article
              key={title}
              className="glass-card flex flex-col gap-2 rounded-2xl p-6 transition-all duration-200 md:p-7"
            >
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="font-mono text-xs text-sky-400/80">{path}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURE_TABS = [
  {
    id: "treemap",
    label: "Storage map",
    icon: HardDrive,
    title: "See every byte across 9 Explore Views",
    body: "Scan your full PC, Home, or any folder without triggering OneDrive cloud downloads (Offline placeholders and ReparsePoint junctions are skipped). Switch across all 9 views with 5-Tier Delete Guidance grading safety before cleanup.",
    image: "/windows-views/treemap.webp?v=0.1.13",
    alt: "ScanMyDisk Windows disk analyzer treemap",
    caption: "Actual Windows app · real System32 scan",
  },
  {
    id: "profiles",
    label: "Cleanup Profiles",
    icon: SlidersHorizontal,
    title: "Developer, Video Editor & Custom Cleanup Profiles",
    body: "Match node_modules, bin/obj, .gradle, .npm/.nuget/.cargo/pip/pnpm caches, DaVinci Resolve CacheClip/ProxyMedia, Premiere Pro Media Cache/Render Files, and General Maintenance—plus Custom Profiles saved locally.",
    image: "/windows-features/profiles.webp?v=0.1.13",
    alt: "ScanMyDisk Cleanup Profiles for Developer, Video Editor, and General Maintenance",
    caption: "Actual Windows app (v0.1.13) · Cleanup Profiles",
  },
  {
    id: "uninstaller",
    label: "Apps & Backup",
    icon: Layers,
    title: "Unified Win32 + MSIX Uninstaller with AppData Backup",
    body: "Inspect desktop and Store apps with measured footprints. Back up AppData folders cleanly (with manifest.json integrity verification) or stage leftovers for Recycle-Bin cleanup after uninstall.",
    image: "/windows-features/applications.webp?v=0.1.13",
    alt: "ScanMyDisk storage visualizer on Windows 11",
    caption: "Actual Windows app · installed applications",
  },
  {
    id: "duplicates",
    label: "Duplicates",
    icon: Copy,
    title: "Find identical copies via SHA-256 content hashing",
    body: "Group logical sizes, check NTFS hard links, hash 64 KiB headers, and verify full SHA-256 contents safely. Choose a protected keeper copy, then stage redundant copies into the Recycle-Bin Cleanup Queue.",
    image: "/windows-features/duplicates.webp?v=0.1.13",
    alt: "Actual Scan My Disk duplicate review interface with an example matching file group",
    caption: "Actual Windows app · example duplicate group",
  },
  {
    id: "snapshots",
    label: "Snapshots",
    icon: Camera,
    title: "See how your folders change over time",
    body: "Save lightweight storage snapshots and diff earlier and later scans of the same drive or folder to pinpoint the top 200 folder growth deltas.",
    image: "/windows-features/snapshots.webp?v=0.1.13",
    alt: "Actual Scan My Disk snapshot comparison interface with example saved scans",
    caption: "Actual Windows app · example snapshot comparison",
  },
  {
    id: "monitor",
    label: "Live monitor",
    icon: Activity,
    title: "CPU, RAM, Network & Per-Process Telemetry",
    body: "Watch real-time user/kernel CPU load, physical memory, network transfer rates, fixed-drive free space, and run non-destructive JPEG/PNG optimization (keeping EXIF metadata and originals intact).",
    image: "/windows-features/monitor.webp?v=0.1.13",
    alt: "ScanMyDisk Windows disk usage monitor",
    caption: "Actual Windows app · live system monitor",
  },
] as const;

function ScanSeeClear() {
  const [active, setActive] = useState<(typeof FEATURE_TABS)[number]["id"]>("treemap");
  const panel = FEATURE_TABS.find((tab) => tab.id === active) ?? FEATURE_TABS[0];

  useEffect(() => {
    // In-memory preloading: keeps all tab images ready in RAM for instant, 0-latency tab switching
    FEATURE_TABS.forEach((tab) => {
      const img = new Image();
      img.src = tab.image;
    });
  }, []);

  return (
    <section className="border-t border-white/10 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className="mb-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">Complete Toolkit</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">
            Scan. See. Clear.
          </h2>
          <p className="text-lg text-white/60">
            Explore your storage visually, review staged cleanup, and keep track of your Windows PC.
          </p>
        </div>
        <div
          role="tablist"
          aria-label={`${SITE.name} features`}
          className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 md:mx-0 md:justify-center md:px-0"
        >
          {FEATURE_TABS.map((tab) => {
            const selected = tab.id === active;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={`inline-flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  selected
                    ? "border-white bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.25)]"
                    : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon className={`size-4 ${selected ? "text-black" : "text-sky-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div
          id={`panel-${panel.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${panel.id}`}
          className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-12"
        >
          <div className="order-2 lg:order-1">
            <h3 className="mb-4 text-2xl font-semibold tracking-tight text-balance text-white md:text-3xl">
              {panel.title}
            </h3>
            <p className="text-base leading-relaxed text-white/70 md:text-lg">{panel.body}</p>
          </div>
          <figure className="glass-card order-1 overflow-hidden rounded-2xl border border-white/15 p-2 shadow-2xl lg:order-2">
            <div className="relative aspect-[1680/1050] w-full overflow-hidden rounded-xl bg-slate-900/60">
              {FEATURE_TABS.map((tab) => (
                <img
                  key={tab.id}
                  src={tab.image}
                  alt={tab.alt}
                  width={1680}
                  height={1050}
                  loading={tab.id === "treemap" ? "eager" : "lazy"}
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                    tab.id === active ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
                  }`}
                />
              ))}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-muted">
              <span>{panel.caption}</span>
              <a
                href={panel.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-sky-400 transition-colors hover:text-sky-300 hover:underline"
              >
                <span>View full screenshot</span>
                <ExternalLink className="size-3" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    ["1", "Download free & scan safely", "Scan full PC, Home, or any folder for free. Skips OneDrive Offline cloud placeholders and ReparsePoint junctions so cloud files stay untouched."],
    ["2", "Explore all 9 visual views", "Switch across Treemap, Folders, List Outline, Sunburst, Flame, Bubbles, Mind Map, Top Sizes, and Age Map (30-year heatmap) with 5-Tier Delete Guidance."],
    ["3", "Unlock safe Recycle-Bin cleanup", "Stage Profiles, SHA-256 duplicates, or Win32/MSIX leftovers into Cleanup Queue—Windows IFileOperation PreDeleteItem aborts permanent deletion—or schedule idle/AC maintenance."],
  ];
  return (
    <section className="border-t border-white/10 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-center text-xs font-semibold tracking-wider text-sky-400 uppercase">How it works</p>
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          How {SITE.name} cleans a drive
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-lg text-white/60">
          Nothing is deleted until you look, review it, and confirm.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(([n, title, body]) => (
            <article key={n} className="glass-card rounded-2xl p-6 md:p-7">
              <div className="mb-4 flex size-9 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 font-mono text-sm font-bold text-sky-400">
                {n}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const price = useLocalPricing();
  const included = [
    "All 9 Explore Views (free to scan forever)",
    "5-Tier Delete Guidance & Hard Recycle-Bin Abort",
    "Developer, Video Editor & Maintenance Cleanup Profiles",
    "Scheduled idle & AC-only Automatic Background Cleanup",
    "Unified Win32 + MSIX Uninstaller with AppData Backup",
    "3-pass SHA-256 duplicate detection & snapshots",
    "Non-destructive JPEG/PNG optimization (keeps EXIF & originals)",
    "OneDrive cloud-safe scanning · 100% offline, zero subscriptions",
  ];
  return (
    <section id="pricing" className="border-t border-white/10 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-3 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Free to scan everything. One price to clean.
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-base text-white/60 sm:text-lg">
          Scan all 9 views, duplicates &amp; profiles free forever. Early Bird unlock: {price.lifetimePrice} for the first {SITE.earlyBirdLimit} licenses{" "}
          (<s className="text-white/40">{price.regularPrice}</s> regular). No renewal.
        </p>

        {/* Family Pack Offer Banner */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-400/35 bg-gradient-to-r from-sky-500/15 via-emerald-500/10 to-sky-500/15 p-5 shadow-[0_0_32px_-12px_rgba(56,189,248,0.4)] sm:flex-row sm:items-center sm:p-6">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                Family Pack Offer
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                Save {price.familySavings} · 29% off
              </span>
            </div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              2 Lifetime Licenses for {price.family}{" "}
              <s className="text-sm font-medium text-white/45">{price.familyCompare}</s>
            </h3>
            <p className="mt-1 text-sm text-white/75">
              2 separate license keys — ideal for desktop + laptop or sharing with family. One-time payment, zero subscriptions.
            </p>
          </div>
          <a
            href={BUY_FAMILY_HREF}
            data-ml-goal="initiate_checkout"
            data-ml-goal-plan="family"
            className="purchase-button group w-full shrink-0 !bg-sky-500 !px-5 !py-2.5 !text-sm !text-slate-950 hover:!bg-sky-400 sm:w-auto"
          >
            <span>Get Family Pack · {price.family}</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Free vs Lifetime Comparison */}
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="glass-card rounded-2xl border border-white/10 p-6">
            <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">Free Forever · $0</p>
            <h3 className="mt-1 text-xl font-bold text-white">Download &amp; Scan</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {[
                "Full PC / Home / Folder scans (OneDrive cloud-safe)",
                "All 9 Explore Views + Age Map 30-year heatmap",
                "5-Tier Delete Guidance (Protected system blocks flagged)",
                "SHA-256 Duplicate discovery & Cleanup Profiles preview",
                "Win32 + MSIX Applications footprint inspection",
                "Storage Snapshots, Live Monitor & Non-Destructive Image Optimization",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={WINDOWS_DOWNLOAD_HREF}
              download="ScanMyDisk-Setup-x64.exe"
              data-ml-goal="download_installer"
              className="btn-secondary mt-6 inline-flex w-full items-center justify-center gap-2 !py-3 !text-sm"
            >
              <Download className="size-4 text-sky-400" />
              <span>Download Free for Windows</span>
            </a>
          </div>

          <div className="glass-card rounded-2xl border border-sky-400/35 bg-sky-500/[0.04] p-6">
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Lifetime License · {price.lifetimePrice} Early Bird <s className="text-white/40">{price.regularPrice}</s>
            </p>
            <h3 className="mt-1 text-xl font-bold text-white">Unlock Safe Cleanup</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {[
                "Execute Cleanup Queue (Recycle-Bin-only protection)",
                "1-click Temp, Cache, Logs & Cleanup Profile cleanups",
                "Scheduled idle & AC-only Background Cleanup (skips active browsers)",
                "Recycle AppData leftovers safely during Win32/MSIX uninstalls",
                "Zero subscriptions · Lifetime license & 14-day offline grace",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5">
              <a
                href={BUY_HREF}
                data-ml-goal="initiate_checkout"
                data-ml-goal-plan="pro"
                className="purchase-button group w-full !bg-sky-500 !text-slate-950 hover:!bg-sky-400"
              >
                <span>Single · {price.lifetimePrice}</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={BUY_FAMILY_HREF}
                data-ml-goal="initiate_checkout"
                data-ml-goal-plan="family"
                className="purchase-button purchase-button-secondary group w-full !border-sky-400/40 hover:!border-sky-400/70"
              >
                <span>
                  Family Pack (2 Licenses) · {price.family}{" "}
                  <s className="text-xs font-normal text-white/50">{price.familyCompare}</s>
                </span>
                <ArrowRight className="size-4 text-sky-400 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Unified Pricing Card: all components share the exact same width */}
        <div className="relative mx-auto w-full overflow-hidden rounded-3xl border border-white/15 bg-slate-950/80 shadow-2xl backdrop-blur-xl">
          {/* Integrated Early-Bird Header */}
          <div className="border-b border-white/10 bg-gradient-to-b from-sky-500/10 via-sky-500/5 to-transparent p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                  Early-Bird Offer
                </span>
              </div>
              <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                First {SITE.earlyBirdLimit} Licenses Only
              </span>
            </div>

            <p className="mt-3 text-sm text-white/70">
              <strong className="font-semibold text-white">{price.lifetimePrice}</strong> for the first {SITE.earlyBirdLimit} licenses, then {price.regularPrice}
            </p>

            <EarlyBirdProgress className="mt-3" />

            {/* Stages Grid (Same width) */}
            <ol aria-label="Lifetime pricing stages" className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <li className="flex flex-col justify-between rounded-2xl border border-sky-400/40 bg-sky-500/15 p-4 shadow-inner">
                <div>
                  <span className="text-xs font-medium text-sky-300">Stage 1 · First {SITE.earlyBirdLimit} licenses</span>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-white">{price.lifetimePrice}</p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400" /> Active Now
                </span>
              </li>
              <li className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <span className="text-xs font-medium text-white/50">Stage 2 · After that</span>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-white/50">{price.regularPrice}</p>
                </div>
                <span className="mt-2 text-[11px] font-medium text-white/40">Standard price</span>
              </li>
            </ol>
          </div>

          {/* Card Body: 2-plan comparison (Single vs Family Pack) */}
          <div className="p-6 sm:p-9">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Single License Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">Single License</h3>
                      <p className="mt-1 text-xs text-white/60">Personal license · 1 Windows PC</p>
                    </div>
                    <span className="offer-label shrink-0">Early-bird</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      {price.lifetimePrice}
                    </span>
                    <s className="text-xl font-medium text-white/40">
                      <span className="sr-only">Price after the early-bird offer </span>
                      {price.regularPrice}
                    </s>
                  </div>
                  <p className="mt-1.5 text-xs text-white/60">
                    One-time payment · 1 license key · no subscription
                  </p>
                </div>

                <a
                  href={BUY_HREF}
                  data-ml-goal="initiate_checkout"
                  data-ml-goal-plan="pro"
                  className="purchase-button purchase-button-secondary group mt-6 w-full !border-white/20 hover:!border-sky-400/50"
                >
                  <span>Unlock Single · {price.lifetimePrice}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>

              {/* Family Pack Card */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-sky-400/50 bg-sky-500/[0.07] p-5 shadow-[0_0_30px_-10px_rgba(56,189,248,0.35)] sm:p-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">Family Pack</h3>
                      <p className="mt-1 text-xs text-white/75">2 separate license keys · 2 Windows PCs</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-emerald-300">
                      Save {price.familySavings} · 29% off
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      {price.family}
                    </span>
                    <s className="text-xl font-medium text-white/45">
                      <span className="sr-only">Two single early-bird licenses cost </span>
                      {price.familyCompare}
                    </s>
                  </div>
                  <p className="mt-1.5 text-xs text-white/70">
                    One-time payment · 2 independent keys (desktop + laptop or family)
                  </p>
                </div>

                <a
                  href={BUY_FAMILY_HREF}
                  data-ml-goal="initiate_checkout"
                  data-ml-goal-plan="family"
                  className="purchase-button group mt-6 w-full !bg-sky-500 !px-4 !text-sm whitespace-nowrap !text-slate-950 hover:!bg-sky-400 sm:!px-6 sm:!text-[0.9375rem]"
                >
                  <span>
                    Unlock Family Pack · {price.family}
                  </span>
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="my-7 border-t border-white/10" />

            <h4 className="mb-4 text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Everything included
            </h4>
            <ul className="grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <a
                href={WINDOWS_DOWNLOAD_HREF}
                download="ScanMyDisk-Setup-x64.exe"
                data-ml-goal="download_installer"
                className="purchase-button purchase-button-secondary w-full"
              >
                <Download className="size-4 text-sky-400" />
                <span>Download Free for Windows (v{SITE.windowsVersion})</span>
              </a>
              <Link to="/license" className="block pt-1 text-center text-xs text-muted hover:text-white">
                Already purchased? Recover your key &amp; downloads →
              </Link>
            </div>

            <div className="mt-6 space-y-1 text-center text-xs text-white/50">
              <p>License key(s) delivered instantly &amp; by email · Free to scan before you buy</p>
              <p>{availabilitySentence()}</p>
              <PricingNote />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Views() {
  return (
    <section id="views" className="border-t border-white/10 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">9 Explore Views</p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One scan. Nine ways to read it.
          </h2>
          <p className="text-base text-muted">
            9 Explore Views from the same free scan: Treemap, Folders, List Outline, Sunburst, Flame, Bubbles, Mind Map, Top Sizes, and Age Map (with a 30-year heatmap).
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JOIN_VIEWS.map((view) => (
            <article
              key={view.name}
              className="glass-card group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/5"
            >
              <div>
                <a
                  href={view.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg bg-black/60 border border-white/5"
                  aria-label={`View full ${view.name} screenshot`}
                >
                  <img
                    src={view.thumbnail}
                    alt={`ScanMyDisk Windows disk usage ${view.name} view`}
                    width={560}
                    height={350}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-end justify-end p-2">
                    <span className="inline-flex items-center gap-1 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-medium text-sky-300 backdrop-blur-sm">
                      Full view <ExternalLink className="size-2.5" />
                    </span>
                  </div>
                </a>
                <div className="px-1 pt-3 pb-1">
                  <h3 className="text-sm font-semibold text-white tracking-tight">{view.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">{view.body}</p>
                </div>
              </div>

              <div className="px-1 pt-1">
                <a
                  href={view.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors"
                  aria-label={`Open ${view.name} full view`}
                >
                  <span>Open full screenshot</span>
                  <ExternalLink className="size-2.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Guides() {
  const cards = [
    {
      kicker: "WinDirStat Alternative",
      title: "WinDirStat vs Modern Analyzers",
      body: "Compare 9 Explore Views and safe scans to classic 2000s treemaps.",
      slug: "windirstat-alternative-windows-11",
    },
    {
      kicker: "C: Drive Cleanup",
      title: "C: Drive Full for No Reason?",
      body: "Uncover 10 hidden storage eaters from hibernate to dev caches.",
      slug: "c-drive-full-windows-11-cleanup-guide",
    },
    {
      kicker: "CleanMyMac Alternative",
      title: "CleanMyMac for Windows",
      body: "Free to scan · $6.99 Early Bird (reg. $14.99) lifetime cleanup.",
      slug: "cleanmymac-alternative-windows",
    },
    {
      kicker: "Duplicate Videos",
      title: "Delete Duplicate Video Files",
      body: "Safe 3-pass content hashing for 4K video footage and renders.",
      slug: "find-duplicate-video-files-windows-11",
    },
    {
      kicker: "PC Gaming SSD",
      title: "Free Up Space for Steam Games",
      body: "Purge orphaned workshop mods, shader caches, and crash dumps.",
      slug: "free-up-disk-space-pc-gaming-steam-windows",
    },
    {
      kicker: "Developer Drains",
      title: "Developer Disk Cleanup Guide",
      body: "Reclaim 50GB+ from dormant node_modules, Gradle, and WSL2 vhdx.",
      slug: "clean-developer-caches-node-modules-gradle-visual-studio-windows",
    },
  ];
  return (
    <section className="border-t border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-center text-xs font-semibold tracking-wider text-sky-400 uppercase">Guides</p>
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">Storage guides</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.slug}
              to="/blog/$slug"
              params={{ slug: card.slug }}
              className="glass-card group block rounded-2xl p-5 transition-all duration-200"
            >
              <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">{card.kicker}</p>
              <h3 className="mt-2 font-semibold text-white group-hover:text-sky-300">{card.title}</h3>
              <p className="mt-2 text-sm text-muted">{card.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="border-t border-white/10 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold text-white sm:text-4xl">Questions about {SITE.name}</h2>
        <div className="glass-card overflow-hidden rounded-2xl border border-white/10">
          {JOIN_FAQ.map((item) => (
            <details key={item.q} className="group border-b border-white/10 last:border-0">
              <summary className="flex cursor-pointer items-center justify-between p-5 text-left font-medium text-white transition-colors hover:bg-white/[0.04]">
                <span>{item.q}</span>
                <ChevronDown className="size-4 shrink-0 text-white/50 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close() {
  const price = useLocalPricing();
  return (
    <section className="px-6 pb-24">
      <div className="glow-ambient relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-sky-500/10 via-white/[0.02] to-transparent px-6 py-16 text-center backdrop-blur-xl md:py-20">
        <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">
          Download free. Scan every byte.
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-white/70">
          Scan all 9 Explore Views, SHA-256 duplicates, and Cleanup Profiles free forever. Unlock safe Recycle-Bin-only
          cleanup with our Early Bird lifetime license ({price.lifetimePrice}, reg. <s className="text-white/50">{price.regularPrice}</s>).
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WINDOWS_DOWNLOAD_HREF}
            download="ScanMyDisk-Setup-x64.exe"
            data-ml-goal="download_installer"
            className="btn-primary group !px-8 !py-4 !text-base shadow-[0_0_30px_rgba(255,255,255,0.25)]"
          >
            <Download className="size-4 text-sky-600" />
            <span>Download Free for Windows</span>
          </a>
          <a
            href={BUY_HREF}
            data-ml-goal="initiate_checkout"
            data-ml-goal-plan="pro"
            className="purchase-button purchase-button-secondary group !px-7 !py-3.5"
          >
            <span>
              Unlock Lifetime · {price.lifetimePrice} Early Bird{" "}
              <s className="text-xs font-normal text-muted">{price.regularPrice}</s>
            </span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
        <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/55">
          Free to scan all 9 views, SHA-256 duplicates &amp; profiles · {price.lifetimePrice} Early Bird (reg. {price.regularPrice}) to unlock cleanup · Windows 10 &amp; 11 (64-bit) · 100% offline · No account needed
        </p>
      </div>
    </section>
  );
}

