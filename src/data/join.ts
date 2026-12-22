import { PLATFORM_FAQ } from "@/data/site";

export const JOIN_VIEWS = [
  {
    name: "Treemap",
    body: "See nested files and folders as rectangles sized by allocated disk usage. Select any block to inspect risk guidance.",
    image: "/windows-views/treemap.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-treemap.webp?v=0.1.13",
  },
  {
    name: "Folders",
    body: "Browse folder cards with their sizes and item counts, then open a folder to explore deeper.",
    image: "/windows-views/folders.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-folders.webp?v=0.1.13",
  },
  {
    name: "List Outline",
    body: "Expandable virtualized tree list with inline parent-share bars, percentages, and allocated bytes.",
    image: "/windows-views/list.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-list.webp?v=0.1.13",
  },
  {
    name: "Sunburst",
    body: "Rings radiating from the scan root so nested weight is obvious at a glance.",
    image: "/windows-views/sunburst.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-sunburst.webp?v=0.1.13",
  },
  {
    name: "Flame",
    body: "Follow stacked folder levels, with wider blocks showing where more disk space is used.",
    image: "/windows-views/flame.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-flame.webp?v=0.1.13",
  },
  {
    name: "Bubbles",
    body: "Compare relative sizes with nested circles. Large circles make the biggest items stand out.",
    image: "/windows-views/bubbles.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-bubbles.webp?v=0.1.13",
  },
  {
    name: "Mind Map",
    body: "Follow branches from your scan root, with dots and links showing relative storage weight.",
    image: "/windows-views/mind-map.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-mind-map.webp?v=0.1.13",
  },
  {
    name: "Top Sizes",
    body: "The biggest items, ranked. Skip the hunt and start with the worst offenders.",
    image: "/windows-views/top-sizes.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-top-sizes.webp?v=0.1.13",
  },
  {
    name: "Age Map",
    body: "7 modification-age buckets plus a 30-year monthly heatmap to surface large, untouched files safely.",
    image: "/windows-views/age-map.webp?v=0.1.13",
    thumbnail: "/windows-views/thumb-age-map.webp?v=0.1.13",
  },
] as const;

export const JOIN_TOOLKIT = [
  {
    name: "Unified Win32 + MSIX Uninstaller",
    body: "Browse desktop and Microsoft Store packages with measured footprints, optional AppData backup (manifest.json), and leftover review.",
    image: "/windows-features/applications.webp?v=0.1.13",
  },
  {
    name: "Cleanup Profiles",
    body: "Built-in Developer, Video Editor, and General Maintenance presets plus Custom Profiles across 9 selectable cache and media targets.",
    image: "/windows-features/profiles.webp?v=0.1.13",
  },
  {
    name: "5-Tier Delete Guidance",
    body: "Automatically classifies every item (UsuallySafe, ReviewFirst, PersonalData, Protected) and hooks Windows IFileOperation to abort permanent deletes.",
  },
  {
    name: "Intelligent search",
    body: "Search the scan in seconds, including folders the file manager usually hides.",
    image: "/feature-search.webp?v=0.1.13",
  },
  {
    name: "Quick Wins on arrival",
    body: "Downloads, caches, logs, old installers, node_modules, and build artifacts are totalled the moment a scan lands.",
  },
  {
    name: "Big and untouched",
    body: "Age Map splits bytes by last-modified date and stages large files you have not opened in over a year — one click to review.",
  },
  {
    name: "Cloud-safe OneDrive scanning",
    body: "Skips Offline cloud placeholders and ReparsePoint junctions so OneDrive Files On-Demand are never downloaded during scans.",
  },
  {
    name: "Staged Recycle-Bin Queue",
    body: "Nothing leaves silently. Items enter a review queue with Windows Recycle-Bin-only enforcement, plus opt-in idle & AC-power scheduled cleanup.",
  },
  {
    name: "Non-destructive image optimization",
    body: "Side-by-side JPEG (75/85/92) and lossless PNG preview that preserves EXIF metadata and saves smaller copies without touching originals.",
  },
  {
    name: "Real-time monitoring",
    body: "Watch CPU load, memory pressure, and network activity while a heavy build is running so you can see what is actually bottlenecking the machine.",
    image: "/windows-features/monitor.webp?v=0.1.13",
  },
  {
    name: "Beautiful themes",
    body: "Forest, Ocean, and Aurora. Themes that stay readable in dark mode.",
    image: "/foresttheme.webp?v=0.1.13",
  },
  {
    name: "Blazing native scan",
    body: "A native scan for the platform you are on. Visualisations start filling in while the scan is still running.",
  },
  {
    name: "100% local, private",
    body: "Scanning, hashing, and duplicate matching happen on your device. File names never leave the machine.",
  },
] as const;

export const JOIN_SIGNATURE = [
  {
    id: "duplicates",
    kicker: "01 — Duplicate Detection",
    title: "Find every extra copy. Keep one.",
    body: "Scan My Disk matches files by content — photos, videos, documents, and everything else — not just by name. See the extra copies grouped together, then delete the ones you do not need and free the space they were wasting.",
    points: [
      "Detect duplicate files, photos, videos, and documents across the scan.",
      "See every extra copy of the same file, grouped in one place.",
      "Delete the unnecessary copies safely after you review the set.",
    ],
    image: "/windows-features/duplicates.webp?v=0.1.13",
    imageAlt: "Scan My Disk duplicate groups with size bars and keep/delete actions",
  },
  {
    id: "compare",
    kicker: "02 — Saved Scan Comparison",
    title: "Monday was 200 GB. Friday is 230. Where did it go?",
    body: "Save a scan. Run another later. Scan My Disk shows new files, deleted files, folders that grew or shrank, and exactly which path ate the extra storage — so a mysterious 30 GB jump is a list, not a guess.",
    points: [
      "Save the result of the current disk scan as a snapshot.",
      "Compare it against a later scan whenever the drive fills up.",
      "See new files, deleted files, size up or down, and the folder doing the damage.",
    ],
    image: "/windows-features/snapshots.webp?v=0.1.13",
    imageAlt: "Scan My Disk comparing two scans with new growth highlighted",
  },
  {
    id: "presets",
    kicker: "03 — Cleanup Profiles",
    title: "Pick a profile. Review. Clean.",
    body: "Persistent Cleanup Profiles for Developer caches, Video Editor scratch files, and General Maintenance—plus Custom Profiles across 9 target categories.",
    points: [
      "Developer Profile — node_modules, bin/obj build artifacts, .gradle, and .npm/.nuget/.cargo/pip/pnpm caches.",
      "Video Editor Profile — DaVinci Resolve CacheClip/Optimized Media/ProxyMedia and Premiere Pro Media Cache/Render Files.",
      "General Maintenance & Custom Profiles — filter by age and size, then stage safe items in 1 click.",
    ],
    image: "/windows-features/profiles.webp?v=0.1.13",
    imageAlt: "Scan My Disk Cleanup Profiles showing Developer, Video Editor, General Maintenance and Custom Profiles",
  },
] as const;

const DEDUPED_PLATFORM_FAQ = PLATFORM_FAQ.filter(
  (item) =>
    item.q !== "What does ScanMyDisk do?" &&
    item.q !== "Does ScanMyDisk upload my files?",
);

export const JOIN_FAQ = [
  {
    q: "Can I try Scan My Disk for free before buying?",
    a: "Yes. Downloading and scanning are 100% free forever — explore all 9 visual views, 5-Tier Delete Guidance, SHA-256 duplicate discovery, Cleanup Profiles previews, Storage Snapshots, Live Monitor, and non-destructive Image Optimization at no cost. Unlock Cleanup Queue execution, 1-click Profile cleanups, and scheduled maintenance with our one-time $6.99 Early Bird (reg. $14.99) lifetime license.",
  },
  {
    q: "Why does Windows SmartScreen pop up on first install?",
    a: "Because Scan My Disk is a newer indie Windows app, Microsoft SmartScreen may ask once for confirmation on first install until Defender reputation finishes building. Simply click More info → Run anyway. The installer contains zero ads or telemetry, and scanning runs 100% offline.",
  },
  ...DEDUPED_PLATFORM_FAQ,
  {
    q: "What does Scan My Disk actually do?",
    a: `It scans a drive or folder and maps every byte, then gives you ${JOIN_VIEWS.length} Explore Views — ${JOIN_VIEWS.map((view) => view.name.toLowerCase()).slice(0, -1).join(", ")} and ${JOIN_VIEWS[JOIN_VIEWS.length - 1]?.name.toLowerCase()}. From there you can inspect 5-Tier Delete Guidance, find SHA-256 duplicates, compare snapshots, run a Cleanup Profile, uninstall leftovers with AppData backup, or stage files safely into the Recycle Bin.`,
  },
  {
    q: "Do I need an account?",
    a: "No. Free scanning works immediately with zero sign-up. When you upgrade to unlock cleanup, the licence key shows on the next screen—paste it once in Scan My Disk.",
  },
  {
    q: "How many PCs can I use?",
    a: "Each license key activates one PC at a time (deactivate on the old machine to move it, with 14 days offline grace). Need two PCs at once? Grab the Family Pack ($9.99, save $3.99 vs. $13.98) for 2 separate lifetime license keys.",
  },
  {
    q: "Is my data uploaded?",
    a: "No. Scanning, hashing, and duplicate matching all run locally on your PC. File names never leave the machine.",
  },
  {
    q: "Can I test Scan My Disk before purchasing?",
    a: "Yes—full drive scanning and all 9 Explore Views are free forever so you can verify everything works on your PC first. Because keys issue immediately at checkout, sales are generally final (DM @hiii_firoj on X for billing errors or unresolved startup issues).",
  },
];
