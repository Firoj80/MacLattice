export const windowsDiskSpaceAnalyzerSafeCleanerBody = `If your Windows 11 \`C:\\\` drive just turned red in File Explorer, you are usually forced to choose between two flawed extremes:

1. **Fast legacy treemap viewers** (like WinDirStat or WizTree) that show blocks on a grid, leave you guessing whether \`C:\\ProgramData\\Package Cache\` or \`AppData\\Local\\Packages\` is safe to remove, and happily let a single misclick permanently shift-delete critical data.
2. **Aggressive "1-click PC optimizer" suites** packed with scareware warnings, browser extensions, background bloatware, and recurring annual subscriptions.

**[Scan My Disk (v0.1.13)](/windows)** was engineered for Windows 10 and Windows 11 (64-bit) to solve both problems at once: **free, 100% offline drive scanning across 9 interactive visualizations**, paired with **evidence-based Delete Guidance**, **SHA-256 duplicate verification**, and a **hard Recycle-Bin-only safety guarantee** that blocks permanent deletion at the Windows OS API boundary.

![Scan My Disk v0.1.13 Treemap and 5-Tier Delete Guidance Inspector on Windows 11](/blog/windows-guide/treemap-delete-guidance.webp)

*Real Scan My Disk v0.1.13 capture: inspecting a 304 MB \`node_modules\` folder inside Treemap view with live 5-tier Delete Guidance, impact explanation, and reversible Cleanup Queue staging.*

> **Free to Download & Scan · Zero Telemetry · Zero Subscriptions:**
> **[Download Free for Windows (v0.1.13)](https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.13/ScanMyDisk-Setup-x64.exe)** to scan unlimited drives and explore all 9 maps forever — or **[Unlock Lifetime Cleanup for $6.99 Early Bird (reg. $14.99)](/buy)** (one-time payment, first 20 early-bird spots, 15-day refund guarantee).

---

## Quick Verdict: Free Forever vs. Lifetime Cleanup License

Unlike traditional shareware that locks scans behind a trial timer, **every discovery, visualization, duplicate detection, and risk grading feature in Scan My Disk is free forever**. You only need a one-time license if you want Scan My Disk to execute Cleanup Queue deletions, run Cleanup Profiles, or schedule automatic maintenance for you.

| Capability in Scan My Disk v0.1.13 | Free Forever | Lifetime License ($6.99 Early Bird · reg. $14.99) |
| :--- | :--- | :--- |
| **Full PC, Home folder & Custom folder scans** | Unlimited (100% offline) | Unlimited (100% offline) |
| **All 9 Explore Views** (Treemap, Sunburst, Age Map, etc.) | Included | Included |
| **5-Tier Delete Guidance & Path Risk Grading** | Included | Included |
| **3-Pass SHA-256 Duplicate Finder (with Hard-Link Check)** | Included (detect & inspect) | Stage & recycle duplicate copies in Queue |
| **Developer, Video Editor & Maintenance Profiles Preview** | Included (preview candidates) | One-click batch stage & safe cleanup |
| **Live System Monitor & Storage Snapshots (.gz)** | Included | Included |
| **Non-Destructive Image Optimization (JPEG/PNG)** | Included | Included |
| **Execute Cleanup Queue (Hard Recycle-Bin-Only)** | Preview & inspect | Full execution with TOCTOU verification |
| **Scheduled Background Cleanup (Idle + AC Power)** | Preview eligible files | Automatic Windows Task Scheduler runs |
| **Win32 + MSIX Uninstaller + AppData Backup** | Inventory & footprint audit | Uninstall with \`manifest.json\` backup / leftover cleanup |

---

## 1. 9 Interactive Explore Views That Show Where Every Gigabyte Went

When Windows Storage Settings says "Temporary files: 1.2 GB" while your 512 GB SSD only has 8 GB free, aggregate categories hide the real culprit. Scan My Disk maps allocated byte sizes on disk (NTFS cluster-accurate allocation, plus reparse-point & OneDrive cloud-placeholder safety so offline Files On-Demand are never downloaded during a scan).

Switch seamlessly between **9 Explore views** without rescanning:

| Explore View | Best Use Case on Windows 11 | What Jumps Out Immediately |
| :--- | :--- | :--- |
| **Treemap** | Whole-drive Overview (\`C:\\\`, \`%LocalAppData%\`, \`ProgramData\`) | Massive nested folders like \`node_modules\`, \`Docker\\wsl\`, or \`SteamLibrary\` |
| **Folders (Cards)** | Top-level directory comparison | Quick visual ratio of top consumers inside any parent folder |
| **List Outline** | Deep sortable breakdown | Exact allocated size, logical size, % share bar, and file counts per row |
| **Sunburst** | Multi-level hierarchy rings | Concentric depth trace from drive root straight to buried cache subfolders |
| **Flame** | Stacked horizontal call-graph style | Wide flat plateaus showing unexpectedly deep nested project trees |
| **Bubbles** | Comparing isolated large files | Giant \`hiberfil.sys\`, \`.vhdx\`, \`.iso\`, or \`.mp4\` renders at a glance |
| **Mind Map** | Branching folder topology | Understanding how a sprawling app spreads across directories |
| **Top Sizes** | Hunting the single largest space hogs | Instant ranked leaderboard of biggest files and folders inside the scope |
| **Age Map** | Finding forgotten dead weight | **7 age buckets** + a **30-year monthly heatmap** & **Big & Untouched** list |

![Scan My Disk Sunburst Radial Hierarchy View on Windows 11](/blog/windows-guide/sunburst-hierarchy.webp)

*Sunburst view tracing deep nested folder allocation radially from the root downward.*

### Pinpoint Stale Data with Age Map (7 Buckets + 30-Year Heatmap)

Most disk bloat isn't active project work — it is multi-gigabyte installers, old game builds, exported renders, and abandoned SDK caches untouched for months or years. **Age Map** buckets every scanned byte across 7 timeframes (from *Last 7 days* up to *Over 2 years*) and plots a **30-year monthly modification heatmap** alongside a filtered **Big & Untouched** list.

![Scan My Disk Age Map Showing 7 File Age Buckets and 30-Year Heatmap](/blog/windows-guide/age-map-heatmap.webp)

*Age Map breaks storage down by modification age and highlights historic bloat months so you never accidentally delete yesterday's active files.*

---

## 2. 5-Tier Delete Guidance: Never Break Windows System Files Again

Knowing a folder is 18 GB doesn't tell you whether deleting it frees space cleanly or breaks your OS. Before you stage anything, Scan My Disk's **Delete Guidance** engine evaluates the live full path, reparse attributes, nearby project manifests, and protected Windows roots, assigning every item one of **five deterministic safety tiers**:

1. **Usually Safe to Clean** *(Green)* — Known disposable locations like \`%TEMP%\`, \`C:\\Windows\\Temp\`, Chrome/Edge/Firefox GPU & web caches, crash dumps (\`CrashDumps\`), and \`AppData\\Local\\Packages\\*\\TempState\`.
2. **Review First** *(Amber)* — Rebuildable or regenerable folders flagged by surrounding manifests (\`package.json\` around \`node_modules\`, \`.csproj\` around \`bin/\` and \`obj/\`, Gradle/Maven caches). Reclaiming them is safe after stopping active build tools, though dependencies must be re-downloaded later.
3. **Personal Data** *(Yellow)* — User libraries (\`Documents\`, \`Downloads\`, \`Desktop\`, \`Pictures\`, \`Videos\`), WhatsApp/Store \`LocalState\`, and saved projects where Scan My Disk refuses to mark data as disposable.
4. **Protected Location** *(Red — Clean Stage Blocked)* — Hard-protected system roots including \`C:\\Windows\\System32\`, \`WinSxS\`, \`Program Files\`, \`C:\\ProgramData\\Package Cache\`, Registry hives, and volume roots. The **Add to Cleanup** button intentionally locks out these paths and directs you to Windows Installed Apps or servicing tools instead.
5. **Unknown** — Unclassified custom paths outside standard heuristics so you inspect contents manually with **Reveal in Explorer** before staging.

### Smart Cleanup Suggestions Ranked by Safety First

Right after every scan finishes, Scan My Disk computes **Cleanup Suggestions** in the background — ranking quick wins first by **safety tier**, then by **reclaimable byte impact**, complete with natural-language *"Potential Impact"* and *"Recommended Action"* explanations.

![Scan My Disk Cleanup Suggestions Ranked by Risk and Reclaimable Space](/blog/windows-guide/cleanup-suggestions.webp)

*Cleanup Suggestions surfaces high-impact candidates and explains rebuild implications before anything reaches your Cleanup Queue.*

---

## 3. Targeted Cleanup Profiles (Developer, Video Editor, General & Custom)

Standard OS cleaners wipe generic temp folders and miss the 40–120 GB of framework caches, package managers, and proxy renders choking creator and developer machines. Scan My Disk includes **built-in Cleanup Profiles** plus a **Custom Profile builder** spanning 9 target categories with configurable minimum size and age filters:

- **Developer Profile:** Targets \`node_modules\`, \`.NET\` \`bin/\` & \`obj/\`, Rust \`target/\`, Vite/Next \`.next/\` & \`dist/\`, Android & Gradle caches, and \`npm\`, \`pnpm\`, \`pip\`, \`NuGet\`, and \`Cargo\` caches. *(See our deep dive on [cleaning Windows developer caches safely](/blog/clean-developer-caches-node-modules-gradle-visual-studio-windows).)*
- **Video Editor Profile:** Scans specifically for DaVinci Resolve \`CacheClip\`, \`Optimized Media\`, and \`ProxyMedia\`, plus Adobe Premiere Pro \`Media Cache\`, \`Media Cache Files\`, and \`Peak Files\` — without ever touching your source \`RAW\` / \`MOV\` footage or \`.prproj\` / \`.drp\` project files.
- **General Maintenance Profile:** Focuses on system temp files, old \`.log\` clutter, dump files, thumbnails, and stale installers.
- **+ Custom Profile:** Pick exact category toggles, minimum folder/file megabyte thresholds, and minimum inactive days for repeatable team or solo workflows.

![Scan My Disk Developer Cleanup Profile Detecting node_modules and Build Artifacts](/blog/windows-guide/cleanup-profiles-developer.webp)

*Developer Profile auditing this workstation repository — identifying 1.73 GB across 49 \`node_modules\` and \`bin/\` targets with a \`Select Safe Only\` filter.*

---

## 4. 3-Pass SHA-256 Duplicate Finder (Zero False Positives, Hard-Link Safe)

Naive duplicate removers compare filenames or timestamps and end up deleting critical files — or worse, deleting **NTFS hard links** thinking two directory entries occupy double disk space when Windows actually stores only one copy on clusters.

Scan My Disk uses a **three-pass cryptographic pipeline**:

1. **Pass 1 — Exact File Size Grouping + NTFS Hard-Link Exclusion:** Groups files with identical logical sizes and queries live NTFS volume serial + \`FileId\` via \`GetFileInformationByHandle\` so hard-linked aliases (like Windows \`WinSxS\` components) are automatically excluded rather than counted as duplicate bloat.
2. **Pass 2 — Bounded 64 KiB Partial Prefix Hash:** Streams only the opening chunk of candidate files to discard mismatches at NVMe speed without hashing entire gigabytes unnecessarily.
3. **Pass 3 — Full Streaming 1 MiB Buffered SHA-256 Verification:** Computes exact cryptographic digests across matching candidates. Before any copy is queued for cleanup, **TOCTOU (Time-of-Check to Time-of-Use) identity verification** confirms both the copy to delete and your designated **Keep this copy** anchor file are still unchanged on disk.

![Scan My Disk Exact SHA-256 Duplicate Finder Grouping Identical Files](/blog/windows-guide/duplicates-sha256.webp)

*Exact SHA-256 duplicate grouping finding 1.03 GB of identical redundant binaries across 213 groups — letting you pick which copy to preserve before queuing others.*

*(Want to learn more? Read our complete guide on [how content-hashing duplicate detection works without false positives](/blog/find-delete-duplicate-files-windows-content-hashing).)*

---

## 5. Reversible Cleanup Queue & Hard Permanent-Delete Abort

Most Windows disk cleaners call standard file-delete APIs that silently bypass the Recycle Bin on large files, deep paths, or external mounts — making a single mistake irreversible.

Scan My Disk enforces a **strict two-phase architecture**:

- **Phase 1 — Staging Queue:** Selecting items in Explore, Suggestions, Profiles, or Duplicates **never touches your filesystem**. Items enter your in-memory **Cleanup Queue** with size totals, source rule labels, and one-click \`✕\` unstage controls.
- **Phase 2 — Hard Recycle-Bin-Only Execution (\`IFileOperation\` Hook):** When you confirm **Move to Recycle Bin…**, Scan My Disk wraps Windows COM \`IFileOperation\` with an active progress sink whose \`PreDeleteItem\` callback **explicitly inspects delete flags and aborts with \`E_ABORT\` if Windows ever attempts to fall back to permanent deletion** instead of recycling. Every path is also checked against NTFS junction/reparse safety and re-verified right before handoff.

![Scan My Disk Cleanup Queue Moving Staged Items Safely to Windows Recycle Bin](/blog/windows-guide/cleanup-queue-recycle-bin.webp)

*Every deletion passes through the Cleanup Queue first and routes strictly into Windows Recycle Bin — allowing one-click rollback inside Windows if an app needs a dependency back.*

*(Note: Moving files to the Recycle Bin keeps recovery intact; physical SSD free space increases once you empty the Windows Recycle Bin after verifying your apps over 24–72 hours.)*

---

## 6. Automatic Background Cleanup (Idle-Only & AC-Power Scheduled Task)

Set it and forget it without slowing down gaming sessions, calls, or battery life:

- Configure **Daily or Weekly** maintenance with **7, 14, or 30+ day** minimum file age filters across **Temp**, **Logs**, and **Chrome/Edge Caches**.
- Backed by a dedicated native **Windows Task Scheduler** entry (**\`Idle only\`** + **\`On AC power only\`** — never wakes your laptop from sleep).
- **Zero Interrupted Work:** Automatically detects running \`chrome.exe\`, \`msedge.exe\`, and \`firefox.exe\` processes and **skips browser cache cleanup while browsers remain open**, enforcing strict safety caps of 500 files per unattended run while logging every action to history.

![Scan My Disk Automatic Cleanup Schedule Running Only When Idle and on AC Power](/blog/windows-guide/automatic-cleanup-schedule.webp)

*Automatic Cleanup combines mandatory file-preview verification with strict age thresholds and running-browser exclusion.*

---

## 7. Unified Win32 + MSIX Uninstaller with AppData Backup & Non-Destructive Tools

Uninstalling bloated apps in Windows Settings often leaves gigabytes orphaned inside **\`AppData\\Local\`**, **\`AppData\\LocalLow\`**, **\`AppData\\Roaming\`**, and **\`C:\\ProgramData\`**.

- **Unified Inventory + Live Size Measurement:** Scan My Disk merges classic Win32 desktop registry entries with Microsoft Store (**MSIX/UWP**) packages in one searchable list — even measuring unshared install directories directly where Windows reports unknown sizes.
- **AppData Leftover Audit + Portable ZIP Backup:** Before and after running vendor uninstallers, Scan My Disk flags unambiguous AppData folders associated with that app. You can **back up selected user data to a documented ZIP containing \`manifest.json\`** before staging leftovers to the Recycle Bin.

![Scan My Disk Unified Win32 and MSIX Applications Inventory and Uninstaller](/blog/windows-guide/applications-uninstaller.webp)

*Unified desktop and Store package inventory showing publisher, install path, footprint, and AppData leftover detection.*

### Bonus Built-In Tools Included Free

- **Non-Destructive Image Optimization:** Shrink oversized local **JPEG and PNG** screenshots, photos, and assets (up to 100 files, 100 MB / 40 MP each) at 75 / 85 / 92 quality presets with side-by-side preview — **preserving EXIF/location tags and always saving optimized copies separately so originals remain untouched**.
- **Storage Snapshots:** Save gzipped point-in-time directory snapshots and diff any two dates to see **exactly which folders grew (\`>= 1 MiB\`) since last week**.
- **Live System Monitor:** 2-second live telemetry cards (CPU, RAM, Network throughput, fixed volume free space) paired with a searchable top-process table.

![Scan My Disk Non-Destructive Image Optimization Side-by-Side Comparison](/blog/windows-guide/image-optimization-preview.webp)

*Side-by-side lossless/balanced image compression preview showing 71.6% size savings (394 KB → 112 KB) while keeping original files completely intact.*

---

## Scan My Disk vs. WinDirStat vs. WizTree vs. TreeSize (2026)

| Feature | **Scan My Disk (v0.1.13)** | **WinDirStat** | **WizTree** | **TreeSize Free** |
| :--- | :--- | :--- | :--- | :--- |
| **Free Scanning & Explore Maps** | **Yes (Free Forever, 9 Views)** | Yes (Treemap + list) | Free personal / Paid commercial | Free limited / Paid Pro |
| **Safe Cleanup Queue (Hard Recycle-Only Abort)** | **Yes (blocks permanent delete)** | Standard Delete / Del to Bin | Standard Windows Delete | Standard Windows Delete |
| **5-Tier Path Risk & Delete Guidance** | **Yes (Built-In Inspector)** | No | No | No |
| **Developer & Video Editor Profiles** | **Yes (built-in + custom)** | No | No | No |
| **SHA-256 Duplicates + Hard-Link Check** | **Yes (built-in)** | No | No | Paid Pro only |
| **OneDrive Files On-Demand Safe** | **Yes (skips Offline placeholders)** | Partial (can trigger cloud fetch) | Reads MFT directly | Careful config needed |
| **Uninstaller + AppData Backup (\`manifest.json\`)** | **Yes (Win32 + MSIX)** | No | No | No |
| **macOS Version Status** | Coming soon | Windows only | Windows only | Windows only |

*(Read our full head-to-head benchmark in [WinDirStat vs WizTree vs TreeSize (2026): Speed & Safety Test](/blog/best-windows-disk-space-analyzers-windirstat-wiztree-treesize).)*

---

## Step-by-Step: Clean a Full Windows 11 C: Drive Safely in Under 5 Minutes

1. **[Download Scan My Disk free (v0.1.13)](https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.13/ScanMyDisk-Setup-x64.exe)** (64-bit Windows 10 & Windows 11, runs 100% offline with no login).
2. Click **Scan full PC** (or **Scan Home** to focus on \`C:\\Users\\<YourName>\\\` in seconds).
3. Start in **Treemap** or **Age Map** to identify the biggest & oldest top-level folders — check our dedicated guides before manually deleting sensitive directories:
   - [Full Windows 11 C: Drive Cleanup Checklist](/blog/c-drive-full-windows-11-cleanup-guide)
   - [What Is \`C:\\ProgramData\` & What Is Safe to Delete?](/blog/what-is-programdata-windows-11-safe-to-delete)
   - [\`AppData\\Local\` & \`LocalLow\` Safe-to-Delete Guide](/blog/appdata-local-locallow-safe-to-delete-windows-11)
   - [Can I Delete \`AppData\\Local\\Packages\` in Windows 11?](/blog/can-i-delete-appdata-local-packages-windows-11)
   - [How to Shrink Docker & WSL2 \`ext4.vhdx\` on Windows](/blog/shrink-docker-wsl2-ext4-vhdx-windows)
4. Open **Cleanup Profiles → Developer / Video Editor / General Maintenance** or **Suggestions**, check only verified safe or regenerable targets, and stage them into **Cleanup Queue**.
5. To execute cleanups directly inside Scan My Disk and unlock scheduled maintenance, **[upgrade once for $6.99 Early Bird (reg. $14.99)](/buy)** — click **Move to Recycle Bin…**, test your PC for 48 hours, and empty the Windows Recycle Bin once everything looks great.

**[Download Free for Windows (v0.1.13) →](https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.13/ScanMyDisk-Setup-x64.exe)** · **[Unlock Lifetime Cleanup ($6.99 Early Bird · reg. $14.99) →](/buy)**

---

## Frequently Asked Questions

### Is Scan My Disk completely free to download and scan my drive?
Yes. **Full PC, Home, and Folder scanning, all 9 Explore views, 5-tier Delete Guidance, SHA-256 Duplicate Finder discovery, Image Optimization, Live Monitor, and Storage Snapshots are free forever.** Only one-click **Cleanup Queue execution**, **Cleanup Profile cleanups**, **Scheduled Automatic Cleanup**, and **AppData leftover recycling during uninstalls** require a one-time Lifetime License (**$6.99 Early Bird** for the first 20 buyers, regular price **$14.99** — zero subscriptions, 15-day refund guarantee).

### Does Scan My Disk require an internet connection or send file lists to the cloud?
No. All NTFS scanning, duplicate SHA-256 hashing, cleanup staging, and snapshot storage run **100% locally offline**. OneDrive cloud placeholders (\`Offline\` / \`ReparsePoint\`) are intentionally skipped so your cloud files are never downloaded during a scan.

### Can Scan My Disk permanently delete my files or system folders by mistake?
No. Scan My Disk hard-blocks protected Windows directories (\`Windows\\System32\`, \`WinSxS\`, \`ProgramData\\Package Cache\`, drive roots) from Cleanup Queue staging, verifies every staged file identity via NTFS TOCTOU checks immediately prior to action, and attaches a Windows \`IFileOperation\` \`PreDeleteItem\` callback that **aborts cleanup if the OS ever falls back to permanent deletion** rather than moving files to the Recycle Bin.

### Does my license work offline or if I reinstall Windows?
Yes. Your one-time license activates per device with a **14-day offline grace window** and self-serve device management at [scanmydisk.com/license](/license). Every purchase also carries a 15-day money-back guarantee.
`;
