export const reviewBody = `
My C drive was 85% full. Windows Settings told me roughly where the space went in broad categories, and then gave up and called the rest "System" and "Other". On the test PC I used for the screenshots in this post, that meant 221 GB used out of 262 GB, with 40 GB left.

That is the problem Scan My Disk is built for. It scans a drive, draws every folder to scale, and lets you clear space without deleting anything blindly.

Here is what I will cover:

- How the free scan and the 9 Explore Views work (including OneDrive cloud-safe skipping)
- Duplicate detection, snapshots, Cleanup Profiles, and the Win32 + MSIX uninstaller
- 5-Tier Delete Guidance and the Recycle-Bin-only Cleanup Queue
- Free vs. Lifetime licensing, privacy, and who should use (or skip) it

Let's get into it.

## 1. Scan the whole PC, your home folder, or one folder

The left sidebar has three buttons: Scan full PC, Scan Home, and Choose Folder. Below them is a small gauge for the current drive, showing total, used, and free space.

To test it, I scanned \`C:\\Windows\\system32\`. It counted 14,979 files across 1,266 folders. One run took 6.1 seconds and another took 20.1 seconds. I have not benchmarked it against other tools, so please do not read those as speed claims.

What I do like is that the app admits what it could not read. The scan header says "19 read errors; sizes may be incomplete." Protected folders exist, and a tool that quietly shows you a smaller number than the real one is worse than one that tells you.

![Scan My Disk scanning C:\\Windows\\system32, with 14,979 files drawn as a treemap](/windows-views/treemap.webp)

## 2. Nine Explore Views of the same free scan

One scan gives you **9 Explore Views**. They are **Treemap**, **Folders**, **List Outline**, **Sunburst**, **Flame**, **Bubbles**, **Mind Map**, **Top Sizes**, and **Age Map**.

Treemap is the one most people will live in. Every file and folder is a rectangle sized by disk usage, so the big blocks are obviously the problem. In my system32 scan, DriverStore was the largest block by a wide margin. Also worth knowing: scans skip \`Offline\` OneDrive cloud placeholders and \`ReparsePoint\` junctions automatically, so scanning never downloads cloud-only files onto your SSD.

![Treemap view of C:\\Windows\\system32 in Scan My Disk](/windows-views/treemap.webp)

**Folders** and **List Outline** cover classic structured browsing: Folders shows cards with sizes and item counts (DriverStore at 1.52 GB, winevt at 255 MB), while List Outline gives you an expandable tree list with inline parent-share progress bars and allocated byte totals.

![Folders view showing DriverStore at 1.52 GB and winevt at 255 MB](/windows-views/folders.webp)

![List Outline view with expandable hierarchy bars and 5-Tier Delete Guidance](/windows-views/list.webp)

Flame stacks folder levels, so you can see that DriverStore and FileRepository are both 1.52 GB. That tells you one is inside the other, which a treemap does not make as obvious.

![Flame view of system32, with DriverStore and FileRepository stacked](/windows-views/flame.webp)

Sunburst, Bubbles, and Mind Map show the same hierarchy as rings, circles, and branches. I will be honest: they look great, and I find myself starting with Treemap or Top Sizes anyway. Some people think in circles, though, and the option is there.

![Sunburst view of the system32 scan](/windows-views/sunburst.webp)

![Bubbles view of the system32 scan](/windows-views/bubbles.webp)

![Mind Map view of the system32 scan](/windows-views/mind-map.webp)

## 3. Top Sizes: skip the hunt

If you do not want to explore, Top Sizes lists the 200 biggest matching items, largest first. Each row has a Stage button that sends the item to the cleanup queue.

In my scan the top entries were MRT.exe at 139 MB and BucketConfidenceData.cab at 96.2 MB. Both are Windows files. I would not delete either one, and that is a good reminder of why a ranked list is a starting point and not a delete list.

A small detail I appreciate: the page notes that sizes are allocated bytes, and that folder totals include their contents and can overlap other rows. That saves you from adding numbers up and getting confused.

![Top Sizes listing the largest files under system32, with Stage buttons](/windows-views/top-sizes.webp)

## 4. Age Map: how old are these bytes?

Age Map groups storage by last-modified date across 7 age buckets and a **30-year monthly heatmap**. For system32 it showed 324 MB (117 files) changed in the last 7 days, and 2.01 GB (7,793 files) not touched in over two years.

On a user folder, this view is how you find the large, old files you forgot about. One caveat, and the app says it too: age here means last modified, not last opened. A file you open every week but never edit will still look old.

![Age Map grouping system32 files by last modified date](/windows-views/age-map.webp)

## 5. Duplicates

Open the Duplicates tab, press Find duplicates, and the app looks for identical files. Each group shows its copies. You pick the one to keep, and the others go to the cleanup queue for review.

My demo folder had one duplicate group, two copies of a 1 MB file, for 1 MB of potential savings. It is a tiny example, but the screen shows the useful parts: potential savings, number of groups, and number of matching copies. The app also warns that savings are logical bytes and that actual recovered space may differ. Hard-link aliases are excluded, so it will not treat two names for the same file as a duplicate.

Matching is content-based and runs on your PC.

![Duplicates tab showing two copies of Asset 1.bin and 1 MB of potential savings](/windows-features/duplicates.webp)

## 6. Applications and leftover files

The Applications tab lists installed programs with their reported size. On the test machine, Microsoft OneDrive was at 615 MB and Git at 352 MB.

Select a Win32 or MSIX app and you can uninstall it. The app lets you create an NTFS-verified AppData backup (complete with a \`manifest.json\` inventory), or stage checked leftovers for the Recycle Bin after the uninstall finishes. It also lists "user data candidates", which are folders whose names match the app. The wording there is careful: these are suspected app data, not proof of ownership or junk, so you review each path before staging it. I like that it does not pretend to be certain.

![Applications tab with Microsoft OneDrive selected and an Uninstall button](/windows-features/applications.webp)

## 7. Snapshots: what grew since last month?

Save a scan as a snapshot, then compare two dates for the same folder or drive. The result is a table of folders with their earlier size, later size, and change.

In my demo, a folder went from 40 MB to 50 MB, and the table pointed straight at Downloads, up 10 MB. On a real machine, this is how you find the folder that quietly adds a few gigabytes every month.

![Snapshots comparison showing Downloads grew by 10 MB](/windows-features/snapshots.webp)

## 8. Monitor

The Monitor tab shows live CPU, memory, network speed, and free space on the system drive, refreshing every 2 seconds. Below that is a process list you can search and sort. It is not trying to replace Task Manager, but it is handy to have next to the disk view when something is slow and you are not sure if the culprit is storage or a runaway process.

![Monitor tab with CPU, memory, network, free space, and a process list](/windows-features/monitor.webp)

## 5-Tier Delete Guidance, Cleanup Profiles & the Cleanup Queue

Everything above feeds into one place. Click **Add to Cleanup**, **Stage** on a row, or run a **Cleanup Profile** (**Developer** for \`node_modules\`/bin/obj/\`.gradle\`/package caches, **Video Editor** for DaVinci Resolve/Premiere scratch caches, **General Maintenance**, or **Custom Profiles**) and items go into the Cleanup Queue counter in the top right.

Before you stage anything, Scan My Disk's **5-Tier Delete Guidance** grades paths automatically (\`UsuallySafe\`, \`ReviewFirst\`, \`PersonalData\`, \`Protected\`, \`Unknown\`), blocking critical OS folders outright. Nothing is deleted until you review and confirm, and Windows \`IFileOperation\` \`PreDeleteItem\` is hooked so permanent deletion is explicitly aborted—every cleanup routes strictly to the Windows Recycle Bin. Plus, you can optionally enable **Scheduled Automatic Background Cleanup** (idle-only, AC-power-only via Windows Task Scheduler, automatically skipping active Chrome, Edge, or Firefox sessions) and **Non-Destructive JPEG/PNG Image Optimization** (retaining EXIF metadata and originals).

I built it this way because the scariest thing a disk tool can do is delete something you needed. Making you look first is slower by a few clicks. I think it is worth it.

## Price, privacy, and limits

- **Free to Download & Scan:** $0 forever for Full PC / Home / Folder scans, all 9 Explore Views, 5-Tier Delete Guidance, SHA-256 Duplicate discovery, Cleanup Profiles preview, Applications inspection, Snapshots, Monitor, and Image Optimization
- **Lifetime License (unlocks cleanup execution):** **$6.99 Early Bird** for the first 20 licenses (**reg. $14.99**), zero subscriptions, no account required
- Platform: Windows 10 and 11, 64-bit only
- Privacy: scanning, hashing, and duplicate matching all run locally, and file names never leave your PC
- Licence: one PC at a time. Deactivate on the old machine to move it, with a 14-day offline grace period
- Refund: 15 days, by email to support@scanmydisk.com

## Who should use it (and who should wait)

Scan My Disk is built for Windows 10 and Windows 11 users who want **9 Explore Views** plus real cleanup safety in one app: 5-Tier Delete Guidance, SHA-256 content-hash duplicate finding, scan snapshot comparison, Cleanup Profiles, a unified Win32 + MSIX uninstaller with \`AppData\` backup, and a Recycle-Bin-only Cleanup Queue before anything is removed.

Previously, readers looking purely for free disk mapping might have defaulted to WinDirStat or WizTree just to avoid paying upfront. With v0.1.12+, **Scan My Disk is now free to download and scan too**—you get all 9 interactive visualizations and full discovery at zero cost, and only pay once (**$6.99 Early Bird, reg. $14.99**) if you want one-click safe cleanup execution, profile batch cleaning, and scheduled background maintenance.

If you are on a Mac, this release is not for you yet—the current build is Windows-only, with macOS coming soon. If you strictly require an un-installed portable binary on a locked-down USB stick, a portable tool makes more sense; otherwise, Scan My Disk replaces the whole stack.

## FAQ

**Is Scan My Disk free to use?** Yes. Downloading, scanning drives, browsing all 9 Explore Views, finding duplicates, previewing Cleanup Profiles, and inspecting Snapshots are 100% free. A one-time lifetime license ($6.99 Early Bird, reg. $14.99) unlocks executing cleanups.

**Does Scan My Disk upload my files?** No. Scanning and duplicate matching happen on your PC, and OneDrive Offline placeholders are skipped without downloading cloud files.

**Will it delete things automatically?** No, unless you opt into idle/AC-only Scheduled Background Cleanup. Every Cleanup Queue item requires confirmation, and Scan My Disk explicitly aborts any permanent-delete call—deletions go strictly to the Windows Recycle Bin.

**Does it work on Windows 11?** Yes. It supports Windows 10 and 11 (64-bit).

**Can I use it on two PCs?** One at a time. Deactivate on the first PC, then activate on the second.

**Do I need an account?** No. Free scanning starts immediately, and when you unlock cleanup, you simply paste the licence key from checkout.

## Get Scan My Disk

- **[Download Free for Windows (v0.1.13 Setup) →](https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.13/ScanMyDisk-Setup-x64.exe)**
- **[Unlock Lifetime Cleanup ($6.99 Early Bird, reg. $14.99) →](/buy)** with a 15-day refund guarantee.
`;
