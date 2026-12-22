import { useLocalPricing } from "@/components/local-pricing";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download, ShieldCheck, SlidersHorizontal, Cloud, Clock, Layers, Image as ImageIcon, X } from "lucide-react";
import { JoinShell } from "@/components/signup/join-shell";
import { JsonLd } from "@/components/json-ld";
import { JOIN_VIEWS } from "@/data/join";
import { PLATFORM_FAQ, SITE, WINDOWS_DOWNLOAD_HREF, availabilitySentence, macOSAvailable } from "@/data/site";
import { BUY_FAMILY_HREF, BUY_HREF } from "@/lib/buy";
import { faqJsonLd, pageHead, softwareJsonLd } from "@/lib/seo";

const TITLE = "Windows Disk Space Analyzer | ScanMyDisk";
const DESCRIPTION = `ScanMyDisk (v${SITE.windowsVersion}) is a free-to-scan Windows 10 & 11 disk space analyzer with 9 Explore Views, 5-Tier Delete Guidance, SHA-256 duplicates, Cleanup Profiles, and Recycle-Bin-only safety. macOS coming soon.`;

export const Route = createFileRoute("/windows")({
  component: WindowsPage,
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/windows",
    }),
});

const SHOTS = [
  {
    src: "/windows-real-scan.webp?v=0.1.13",
    alt: "ScanMyDisk Windows disk analyzer treemap",
    caption: "Treemap of a real Windows scan",
  },
  {
    src: "/windows-features/profiles.webp?v=0.1.13",
    alt: "ScanMyDisk Cleanup Profiles for developers and video editors",
    caption: "Persistent Cleanup Profiles (v0.1.13)",
  },
  {
    src: "/windows-views/list.webp?v=0.1.13",
    alt: "ScanMyDisk List Outline view with Delete Guidance",
    caption: "List Outline view with 5-Tier Delete Guidance",
  },
  {
    src: "/windows-features/applications.webp?v=0.1.13",
    alt: "ScanMyDisk storage visualizer on Windows 11",
    caption: "Unified Win32 + MSIX Applications & AppData backup",
  },
  {
    src: "/windows-features/monitor.webp?v=0.1.13",
    alt: "ScanMyDisk Windows disk usage monitor",
    caption: "Live disk and system resource monitor",
  },
  {
    src: "/windows-features/duplicates.webp?v=0.1.13",
    alt: "ScanMyDisk Windows duplicate file review",
    caption: "SHA-256 duplicate content verification",
  },
] as const;

const V13_CAPABILITIES = [
  {
    icon: SlidersHorizontal,
    title: "Cleanup Profiles (Dev, Video & Custom)",
    body: "Developer (node_modules, build artifacts, .gradle, .npm/.nuget/.cargo/pip/pnpm), Video Editor (DaVinci Resolve CacheClip/Optimized Media/ProxyMedia, Premiere Pro Media Cache/Render Files), General Maintenance, plus Custom Profiles across 9 target categories.",
  },
  {
    icon: ShieldCheck,
    title: "5-Tier Delete Guidance & Hard Recycle Abort",
    body: "Automatically grades risk (UsuallySafe, ReviewFirst, PersonalData, hard-blocked Protected system paths) and hooks Windows IFileOperation PreDeleteItem so permanent deletion is explicitly aborted.",
  },
  {
    icon: Cloud,
    title: "OneDrive Cloud-Safe Scanning",
    body: "Explicitly skips Offline cloud placeholders and ReparsePoint junctions so OneDrive Files On-Demand are never downloaded onto your SSD during scans.",
  },
  {
    icon: Clock,
    title: "Scheduled Background Cleanup",
    body: "Idle-only, AC-power-only maintenance via Windows Task Scheduler that automatically skips running Chrome, Edge, or Firefox instances.",
  },
  {
    icon: Layers,
    title: "Unified Win32 + MSIX Uninstaller",
    body: "Removes desktop and Microsoft Store packages cleanly with optional NTFS-verified AppData backups (manifest.json) before recycling leftover folders.",
  },
  {
    icon: ImageIcon,
    title: "Non-Destructive Image Optimization",
    body: "Side-by-side JPEG (75/85/92) and lossless PNG preview that retains EXIF metadata and color profiles, exporting smaller copies without altering originals.",
  },
] as const;

function WindowsPage() {
  const price = useLocalPricing();
  return (
    <JoinShell>
      <JsonLd data={softwareJsonLd()} />
      <JsonLd data={faqJsonLd(PLATFORM_FAQ)} />
      <section className="glow-ambient mx-auto max-w-6xl px-6 pt-16 pb-12">
        <p className="mb-3 text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Available now · Windows v{SITE.windowsVersion}
        </p>
        <h1 className="text-gradient max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Windows disk space analyzer &amp; safe cleaner
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/70">
          Download and scan your Windows 10 &amp; 11 drives free forever across 9 Explore Views, SHA-256 duplicates, and Cleanup Profiles.
          Unlock safe Recycle-Bin-only cleanup and scheduled maintenance with our{" "}
          <strong className="font-semibold text-white">{price.lifetimePrice} Early Bird</strong>{" "}
          <s className="text-white/50">{price.regularPrice}</s> one-time lifetime license.
        </p>
        <p className="mt-3 text-sm text-white/80">{availabilitySentence()}</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={WINDOWS_DOWNLOAD_HREF}
            download="ScanMyDisk-Setup-x64.exe"
            data-ml-goal="download_installer"
            className="btn-primary group !px-6 !py-3.5 !text-base"
          >
            <Download className="size-4 text-sky-600" />
            <span>Download Free for Windows</span>
          </a>
          <a
            href={BUY_HREF}
            data-ml-goal="initiate_checkout"
            data-ml-goal-plan="pro"
            className="btn-secondary group !px-6 !py-3.5 !text-base"
          >
            <span>
              Unlock Lifetime · {price.lifetimePrice} Early Bird{" "}
              <s className="text-xs font-normal text-muted">{price.regularPrice}</s>
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <Link to="/macos" className="text-sm font-medium text-white/70 hover:text-white sm:ml-2">
            macOS — {macOSAvailable() ? "Available Now" : "Coming Soon"}
          </Link>
        </div>
        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
          Free to scan all 9 views, SHA-256 duplicates &amp; profiles · {price.lifetimePrice} Early Bird (reg. {price.regularPrice}) to unlock cleanup · Windows 10 &amp; 11 (64-bit) · 100% offline · No account needed
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {SHOTS.map((shot) => (
          <figure key={shot.src} className="glass-card overflow-hidden rounded-2xl border border-white/10 p-2">
            <img src={shot.src} alt={shot.alt} width={1200} height={750} loading="lazy" decoding="async" className="h-auto w-full rounded-xl" />
            <figcaption className="px-3 py-2 text-xs text-muted">{shot.caption}</figcaption>
          </figure>
        ))}
      </section>

      {/* Free vs Lifetime Comparison */}
      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">Transparent Licensing</p>
            <h2 className="text-3xl font-bold text-white">
              Free Forever vs. {price.lifetimePrice} Early Bird Lifetime (reg.{" "}
              <s className="text-white/50">{price.regularPrice}</s>)
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Test every scan and visualization free on your own drives. Pay once only if you want one-click cleanup execution and scheduled background maintenance.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">Free Forever · $0</p>
                <h3 className="mt-1 text-2xl font-bold text-white">Download, Scan &amp; Inspect</h3>
                <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                  {[
                    "Full PC, Home & Folder scans (OneDrive cloud-safe)",
                    "All 9 Explore Views: Treemap, Sunburst, Flame, Folders, List Outline, Bubbles, Mind Map, Top Sizes & Age Map (30-year heatmap)",
                    "5-Tier Delete Guidance risk inspection",
                    "3-pass SHA-256 Duplicate discovery",
                    "Cleanup Profiles preview (Developer, Video Editor, General, Custom)",
                    "Applications footprint inspection (Win32 + MSIX)",
                    "Storage Snapshots comparison & Live System Monitor",
                    "Non-Destructive JPEG/PNG Image Optimization",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={WINDOWS_DOWNLOAD_HREF}
                download="ScanMyDisk-Setup-x64.exe"
                data-ml-goal="download_installer"
                className="btn-secondary mt-7 inline-flex w-full items-center justify-center gap-2 !py-3 !text-sm"
              >
                <Download className="size-4 text-sky-400" />
                <span>Download Free for Windows</span>
              </a>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-2xl border border-sky-400/35 bg-sky-500/[0.04] p-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                  Lifetime License · {price.lifetimePrice} Early Bird <s className="text-white/40">{price.regularPrice}</s> · Zero Subscriptions
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">Unlock Safe Cleanup Execution</h3>
                <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                  {[
                    "Execute Cleanup Queue with hard Recycle-Bin-only protection (Windows IFileOperation PreDeleteItem aborts permanent delete)",
                    "1-click Temp, Cache, Logs & Cleanup Profile batch cleanups",
                    "Scheduled idle-only & AC-only Automatic Background Cleanup (skips active Chrome, Edge & Firefox)",
                    "Recycle checked AppData leftovers during Win32/MSIX uninstalls (with optional manifest.json backup)",
                    "Zero subscriptions · $6.99 Early Bird (reg. $14.99) & 14-day offline grace",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 space-y-2.5">
                <a
                  href={BUY_HREF}
                  data-ml-goal="initiate_checkout"
                  data-ml-goal-plan="pro"
                  className="btn-primary group inline-flex w-full items-center justify-center gap-2 !bg-sky-500 !text-slate-950 hover:!bg-sky-400 !py-3 !text-sm"
                >
                  <span>
                    Single · {price.lifetimePrice}{" "}
                    <s className="text-xs font-normal opacity-75">{price.regularPrice}</s>
                  </span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={BUY_FAMILY_HREF}
                  data-ml-goal="initiate_checkout"
                  data-ml-goal-plan="family"
                  className="btn-secondary group inline-flex w-full items-center justify-center gap-2 !border-sky-400/40 !py-3 !text-sm hover:!border-sky-400/70"
                >
                  <span>
                    Family Pack (2 Licenses) · {price.family}{" "}
                    <s className="text-xs font-normal text-white/50">{price.familyCompare}</s>
                  </span>
                  <ArrowRight className="size-4 text-sky-400 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">Version {SITE.windowsVersion} Highlights</p>
          <h2 className="mb-8 text-3xl font-bold text-white">Built for real Windows 10 &amp; 11 safety</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {V13_CAPABILITIES.map(({ icon: Icon, title, body }) => (
              <article key={title} className="glass-card rounded-2xl border border-white/10 p-6">
                <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                  <Icon className="size-4" />
                </div>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            ))}
          </div>

          <h3 className="mt-14 mb-6 text-2xl font-bold text-white">All {JOIN_VIEWS.length} Explore Views (Included Free)</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {JOIN_VIEWS.map((view) => (
              <figure key={view.name} className="glass-card overflow-hidden rounded-xl border border-white/10 p-2">
                <img
                  src={view.thumbnail}
                  alt={`ScanMyDisk Windows disk usage ${view.name} view`}
                  width={560}
                  height={350}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                />
                <figcaption className="px-2 pt-2.5 pb-1">
                  <div className="text-sm font-medium text-white">{view.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{view.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="mb-2 text-xs font-semibold tracking-wider text-sky-400 uppercase">Comparison</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">How ScanMyDisk compares to alternatives</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70">
              Classic tools like WinDirStat and WizTree show raw file sizes. ScanMyDisk lets you scan free across {JOIN_VIEWS.length} Explore Views with OneDrive cloud-safe skipping, SHA-256 duplicate hashing, and 5-Tier Delete Guidance — and unlocks Recycle-Bin-only cleanup under a one-time {price.lifetimePrice} Early Bird lifetime license (reg.{" "}
              <s className="text-white/50">{price.regularPrice}</s>).
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 glass-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-white/10 bg-white/5 text-xs font-semibold text-white/90">
                <tr>
                  <th className="px-5 py-4">Capability</th>
                  <th className="px-5 py-4 text-sky-400">ScanMyDisk (v{SITE.windowsVersion})</th>
                  <th className="px-5 py-4 text-white/70">WinDirStat</th>
                  <th className="px-5 py-4 text-white/70">WizTree</th>
                  <th className="px-5 py-4 text-white/70">TreeSize Free</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Explore Views</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">9 Views (Treemap, Folders, List Outline, Sunburst, Flame, Bubbles, Mind Map, Top Sizes, Age Map)</td>
                  <td className="px-5 py-3.5 text-white/60">1 (Treemap)</td>
                  <td className="px-5 py-3.5 text-white/60">2 (Tree + Treemap)</td>
                  <td className="px-5 py-3.5 text-white/60">1 (Folder Tree)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Safe Deletion Protection</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">
                    <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-sky-400" /> 5-Tier Guidance + Hard Recycle-Only Abort</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> Permanent delete button</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> Direct delete</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> Explorer delete</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Duplicate Detection</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">
                    <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-sky-400" /> SHA-256 Content Hash (Free to discover)</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> None</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> None</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> Paid tier only</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Cleanup Profiles (Dev, Video Editor, General)</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">
                    <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-sky-400" /> Built-in + Custom Profiles</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Win32 + MSIX Uninstaller &amp; AppData Backup</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">
                    <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-sky-400" /> Yes (with manifest.json backup)</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Scan Snapshots, Live Monitor &amp; Image Optimizer</td>
                  <td className="px-5 py-3.5 font-semibold text-sky-400">
                    <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-sky-400" /> All included</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> No</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> CSV export only</td>
                  <td className="px-5 py-3.5 text-white/60"><X className="size-4 text-white/40 inline" /> Paid tier only</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Pricing Model</td>
                  <td className="px-5 py-3.5 font-bold text-sky-400">
                    Free to Scan · {price.lifetimePrice} Early Bird (reg. <s className="opacity-60 font-normal">{price.regularPrice}</s>) Cleanup
                  </td>
                  <td className="px-5 py-3.5 text-white/70">Free (open-source)</td>
                  <td className="px-5 py-3.5 text-white/70">Free (Personal) / Paid (Commercial)</td>
                  <td className="px-5 py-3.5 text-white/70">Free / $29.95+ Pro</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-xl font-bold text-white">Ready to see what is filling your Windows SSD?</h3>
            <p className="max-w-md text-sm text-white/70">Download and scan free. Upgrade once only when you want automated &amp; 1-click Recycle-Bin cleanup.</p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={WINDOWS_DOWNLOAD_HREF}
                download="ScanMyDisk-Setup-x64.exe"
                data-ml-goal="download_installer"
                className="btn-primary group !px-7 !py-3.5 !text-base"
              >
                <Download className="size-4 text-sky-600" />
                <span>Download Free for Windows</span>
              </a>
              <a
                href={BUY_HREF}
                data-ml-goal="initiate_checkout"
                data-ml-goal-plan="pro"
                className="btn-secondary group !px-7 !py-3.5 !text-base"
              >
                <span>
                  Unlock Lifetime · {price.lifetimePrice} Early Bird{" "}
                  <s className="text-xs font-normal text-muted">{price.regularPrice}</s>
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <p className="max-w-2xl text-xs leading-relaxed text-muted">
              Free to scan all 9 views, SHA-256 duplicates &amp; profiles · {price.lifetimePrice} Early Bird (reg. {price.regularPrice}) to unlock cleanup · Windows 10 &amp; 11 (64-bit) · 100% offline · No account needed
            </p>
          </div>
        </div>
      </section>
    </JoinShell>
  );
}
