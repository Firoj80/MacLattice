import { reviewBody } from "./review-post.ts";
import { appDataBody } from "./win-posts/clean-appdata-programdata-leftovers-windows.ts";
import { devCachesBody } from "./win-posts/clean-developer-caches-node-modules-gradle-visual-studio-windows.ts";
import { duplicatesBody } from "./win-posts/find-delete-duplicate-files-windows-content-hashing.ts";
import { dockerVhdxBody } from "./win-posts/shrink-docker-wsl2-ext4-vhdx-windows.ts";
import { analyzersBody } from "./win-posts/best-windows-disk-space-analyzers-windirstat-wiztree-treesize.ts";
import { windirstatAlternativeBody } from "./win-posts/windirstat-alternative-windows-11.ts";
import { cleanmymacAlternativeBody } from "./win-posts/cleanmymac-alternative-windows.ts";
import { cDriveFullBody } from "./win-posts/c-drive-full-windows-11-cleanup-guide.ts";
import { duplicateVideosBody } from "./win-posts/find-duplicate-video-files-windows-11.ts";
import { gameDiskCleanupBody } from "./win-posts/free-up-disk-space-pc-gaming-steam-windows.ts";
import { spacesnifferAlternativeBody } from "./win-posts/spacesniffer-alternative-windows-11.ts";
import { daisydiskWindowsAlternativeBody } from "./win-posts/daisydisk-for-windows-alternative.ts";
import { programDataGuideBody } from "./win-posts/what-is-programdata-windows-11-safe-to-delete.ts";
import { appDataLocalGuideBody } from "./win-posts/appdata-local-locallow-safe-to-delete-windows-11.ts";
import { canIDeleteAppDataLocalPackagesBody } from "./win-posts/can-i-delete-appdata-local-packages-windows-11.ts";
import { windowsDiskSpaceAnalyzerSafeCleanerBody } from "./win-posts/windows-11-disk-space-analyzer-and-safe-disk-cleaner.ts";

export type BlogPost = {
  slug: string;
  author: string;
  date: string;
  title: string;
  tags: string[];
  excerpt: string;
  body: string;
};

export const posts: BlogPost[] = [
  {
    slug: "windows-11-disk-space-analyzer-and-safe-disk-cleaner",
    author: "Firoj Alam",
    date: "2026-12-08",
    title: "Scan My Disk for Windows 11: Free Disk Space Analyzer & Safe Disk Cleaner",
    tags: ["Windows", "Windows 11", "Disk Space Analyzer", "Disk Cleaner", "C: Drive", "Cleanup"],
    excerpt:
      "Find what's eating your Windows 11 C: drive across 9 interactive explore views, SHA-256 duplicates, and targeted Cleanup Profiles — free to download and scan offline, with Recycle-Bin-only cleanup safety.",
    body: windowsDiskSpaceAnalyzerSafeCleanerBody,
  },
  {
    slug: "can-i-delete-appdata-local-packages-windows-11",
    author: "Firoj Alam",
    date: "2026-12-08",
    title: "Can I Delete AppData\\Local\\Packages in Windows 11? (Safe Cleanup Guide)",
    tags: ["Windows", "AppData", "Cleanup"],
    excerpt:
      "Is AppData\\Local\\Packages eating 20–50 GB of your C: drive? Learn which subfolders are safe to delete (TempState, INetCache) and which ones break Windows 11.",
    body: canIDeleteAppDataLocalPackagesBody,
  },
  {
    slug: "appdata-local-locallow-safe-to-delete-windows-11",
    author: "Firoj Alam",
    date: "2026-11-22",
    title: "AppData\\Local & LocalLow in Windows 11: What Is Actually Safe to Delete?",
    tags: ["Windows", "AppData", "Cleanup", "C: Drive", "LocalLow"],
    excerpt:
      "AppData eating 50–100 GB on C:? See which AppData\\Local and LocalLow folders are safe to delete (Temp, CrashDumps, D3DSCache, Packages) and clean safely.",
    body: appDataLocalGuideBody,
  },
  {
    slug: "what-is-programdata-windows-11-safe-to-delete",
    author: "Firoj Alam",
    date: "2026-11-22",
    title: "What Is C:\\ProgramData (%ProgramData%) in Windows 11 — and What Is Actually Safe to Delete?",
    tags: ["Windows", "ProgramData", "Cleanup", "C: Drive"],
    excerpt:
      "Is C:\\ProgramData eating drive space? Learn what %ProgramData% does in Windows 11, which subfolders are safe to clean, and what you must never delete.",
    body: programDataGuideBody,
  },
  {
    slug: "scan-my-disk-windows-disk-space-analyzer",
    author: "Firoj Alam",
    date: "2026-10-15",
    title: "Scan My Disk Review: Free-to-Scan Windows Disk Analyzer That Protects Your Files",
    tags: ["Windows", "Review", "Disk Analyzer", "Cleanup"],
    excerpt:
      "A hands-on look at Scan My Disk (v0.1.13): free to download and scan across 9 Explore Views, SHA-256 duplicates, Cleanup Profiles, snapshots and a Recycle-Bin-only queue.",
    body: reviewBody,
  },
  {
    slug: "best-windows-disk-space-analyzers-windirstat-wiztree-treesize",
    author: "Firoj Alam",
    date: "2026-12-08",
    title: "WinDirStat vs WizTree vs TreeSize Free (2026): Which Windows Disk Space Analyzer Wins?",
    tags: ["Windows", "Comparison", "Disk Analyzer"],
    excerpt:
      "Compare WinDirStat, WizTree, and TreeSize Free on Windows 11: scan speed, open-source status, deletion safety, and the best modern alternative.",
    body: analyzersBody,
  },
  {
    slug: "clean-appdata-programdata-leftovers-windows",
    author: "Firoj Alam",
    date: "2026-10-15",
    title: "How to Safely Clean AppData and ProgramData Leftovers on Windows 10 & 11",
    tags: ["Windows", "AppData", "Cleanup"],
    excerpt:
      "Running out of C: drive space? Learn which folders inside AppData and ProgramData are safe to delete on Windows 10 & 11, and how Scan My Disk removes leftover app junk for $6.99.",
    body: appDataBody,
  },
  {
    slug: "shrink-docker-wsl2-ext4-vhdx-windows",
    author: "Firoj Alam",
    date: "2026-10-15",
    title: "Why Docker Desktop and WSL2 Eat 100GB+ on Windows (And How to Shrink ext4.vhdx Safely)",
    tags: ["Windows", "Docker", "WSL"],
    excerpt:
      "Deleted Docker images on Windows 10/11 but didn't get your C: drive space back? Learn how to locate and compact bloated WSL2 ext4.vhdx virtual disks safely.",
    body: dockerVhdxBody,
  },
  {
    slug: "clean-developer-caches-node-modules-gradle-visual-studio-windows",
    author: "Firoj Alam",
    date: "2026-10-15",
    title:
      "The Developer's Windows Disk Cleanup Guide: Reclaim 50GB+ from node_modules, Gradle & Visual Studio Caches",
    tags: ["Windows", "Developer", "Cleanup"],
    excerpt:
      "Out of SSD space on your Windows dev machine? Learn how to find and purge dormant node_modules folders, Android Gradle caches, and Visual Studio build artifacts safely.",
    body: devCachesBody,
  },
  {
    slug: "find-delete-duplicate-files-windows-content-hashing",
    author: "Firoj Alam",
    date: "2026-10-15",
    title: "How to Find and Delete Duplicate Files on Windows 10 & 11 Using 3-Pass Content Hashing",
    tags: ["Windows", "Duplicates", "Cleanup"],
    excerpt:
      "Don't trust filename-only duplicate cleaners. Learn how 3-pass content hashing finds true byte-for-byte duplicate files on Windows 10 & 11 and how Scan My Disk removes them safely.",
    body: duplicatesBody,
  },
  {
    slug: "windirstat-alternative-windows-11",
    author: "Firoj Alam",
    date: "2026-11-01",
    title: "Best WinDirStat Alternatives for Windows 11 in 2026 (Free & Paid)",
    tags: ["Windows", "Comparison", "Disk Analyzer", "WinDirStat"],
    excerpt:
      "WinDirStat still works on Windows 11 but it shows its age. This guide compares the best WinDirStat alternatives in 2026—faster scans, more view modes, and built-in duplicate detection.",
    body: windirstatAlternativeBody,
  },
  {
    slug: "cleanmymac-alternative-windows",
    author: "Firoj Alam",
    date: "2026-11-01",
    title: "CleanMyMac Alternative for Windows: What Actually Covers the Same Jobs in 2026",
    tags: ["Windows", "Comparison", "Cleanup", "CleanMyMac"],
    excerpt:
      "There's no CleanMyMac for Windows. Scan My Disk is free to scan with 9 Explore Views, duplicate finding, app leftover inspection, and a live monitor ($6.99 Early Bird, reg. $14.99 to unlock cleanup).",
    body: cleanmymacAlternativeBody,
  },
  {
    slug: "c-drive-full-windows-11-cleanup-guide",
    author: "Firoj Alam",
    date: "2026-11-01",
    title: "C: Drive Full for No Reason? 10 Hidden Storage Drains on Windows 11 (And How to Fix Them)",
    tags: ["Windows", "C: Drive", "Cleanup", "Storage"],
    excerpt:
      "Your C: drive is 95% full but you can't see why. This guide uncovers the 10 biggest hidden storage drains on Windows 10 & 11—from hibernation files to developer caches—and shows how to reclaim 20–80 GB.",
    body: cDriveFullBody,
  },
  {
    slug: "find-duplicate-video-files-windows-11",
    author: "Firoj Alam",
    date: "2026-11-02",
    title: "How to Safely Find and Delete Duplicate Video Files on Windows 10 & 11",
    tags: ["Windows", "Duplicates", "Video Editing", "Cleanup"],
    excerpt:
      "Video files chew through SSDs faster than anything else. Learn why filename duplicate finders fail on video files, how 3-pass content hashing works, and how to reclaim 50GB+ safely.",
    body: duplicateVideosBody,
  },
  {
    slug: "free-up-disk-space-pc-gaming-steam-windows",
    author: "Firoj Alam",
    date: "2026-11-02",
    title: "How to Free Up SSD Space on Windows for PC Gaming (Steam, Shader Caches & Mods)",
    tags: ["Windows", "Gaming", "Steam", "Cleanup"],
    excerpt:
      "Running out of SSD space for new games? Learn where hidden gaming bloat hides—from orphaned Steam workshop mods to DirectX shader caches—and how to reclaim 50–150GB without reinstalling.",
    body: gameDiskCleanupBody,
  },
  {
    slug: "spacesniffer-alternative-windows-11",
    author: "Firoj Alam",
    date: "2026-11-03",
    title: "Best SpaceSniffer Alternatives for Windows 11 in 2026 (Free & Modern)",
    tags: ["Windows", "Comparison", "Disk Analyzer", "SpaceSniffer"],
    excerpt:
      "SpaceSniffer hasn't been updated since 2016. Discover the best modern alternatives for Windows 11 with dark mode, multiple visual maps, and duplicate detection.",
    body: spacesnifferAlternativeBody,
  },
  {
    slug: "daisydisk-for-windows-alternative",
    author: "Firoj Alam",
    date: "2026-11-03",
    title: "DaisyDisk for Windows: The Best Alternatives with Sunburst Maps in 2026",
    tags: ["Windows", "Comparison", "Disk Analyzer", "DaisyDisk"],
    excerpt:
      "There is no official DaisyDisk for Windows. Discover how Scan My Disk brings interactive sunburst disk visualization and 3-pass duplicate detection to Windows 10 & 11.",
    body: daisydiskWindowsAlternativeBody,
  },
  {
    "slug": "android-emulator-cleanup",
    "author": "Firoj Alam",
    "date": "2026-01-18",
    "title": "Android Studio is Eating 100GB of Your Mac. Here's How to Stop It.",
    "tags": [
      "Android Studio",
      "Emulator",
      "Developer",
      "Cache"
    ],
    "excerpt": "Those AVD emulator images and Gradle caches don't delete themselves. Here's where they hide and how to reclaim 50-100GB safely.",
    "body": "**Android development on Mac is a storage nightmare.** The IDE itself is 2GB. But the real damage? Hidden AVD disk images and Gradle caches that silently grow to 100GB+ without any warning. \n\nWe noticed this when our 512GB MacBook Pro showed 80GB free, but we couldn't figure out where it all went. Turns out, there were 6 old emulators sitting around unused. Each one: 15GB. \n\nHere's the cleanup routine I run every month. \n\n## First: Back Up Your Keystores\n \n\nBefore you touch anything in `~/.android`, make sure your release signing keys are backed up somewhere safe. Caches are replaceable. Your app signing identity is not. Lose that, and you lose your app's Play Store listing. \n\n## The Emulator Black Hole\n \n\nEvery Android Virtual Device creates a virtual disk in `~/.android/avd`. These are `.img` files ranging from 6GB to 20GB each. Create 5 emulators over a year for different API levels? That's potentially 100GB sitting in a hidden folder. \n\n**How to clean it:**  \n- Open Android Studio → Device Manager \n- Delete any emulator you haven't touched in 30 days \n- Or manually nuke the folders in `~/.android/avd`  \n\nIn Scan My Disk, these show up as massive monolithic blocks in your home directory. If you see a 15GB file in a dot-folder, that's your culprit. \n\n## Gradle: The Cache Monster\n \n\nGradle downloads and caches every dependency for every project you've ever synced. It also keeps old wrapper versions around forever. \n\n**Where it lives:** `~/.gradle/caches` and `~/.gradle/wrapper/dists` \n\n**Our approach:** Don't nuke the entire `~/.gradle` folder—your next build will take much longer. Instead:  \n- Delete old Gradle versions in `~/.gradle/wrapper/dists` (keep only the latest one you use) \n- Clear `~/.gradle/caches/modules-2/files-2.1` if you're desperate (it's just downloaded JARs)  \n\n## Why Standard Cleanup Tools Miss This\n \n\nMost Mac \"cleaner\" apps don't scan hidden dot-folders by default. They focus on `~/Library/Caches`, which is valid, but they completely miss `~/.android`, `~/.gradle`, and other developer-specific paths. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\n[Scan My Disk](/) ignores the \"hidden\" flag entirely. It scans everything and shows you the raw truth. You'll see exactly which AVD image or which old Gradle version is the problem, The app you can buy today opens that location on Windows. The Mac version, which would reveal it in Finder, is coming soon. \n\n## Quick Checklist\n  \n-  Delete unused emulators in Android Studio Device Manager \n-  Clear ghost disk images in `~/.android/avd` \n-  Purge old Gradle wrappers in `~/.gradle/wrapper/dists` \n-  The Mac app cannot scan those folders yet. [Scan My Disk for Windows](/buy) is $6.99 today  \n\n## Pro Tip\n \n\nIf you use both Android Studio AND IntelliJ IDEA, you might have duplicate Gradle caches. Check `~/.gradle` carefully—sometimes clearing the IDE cache in one doesn't affect the other. \n\n[**Scan Your Dev Environment →**](/)"
  },
  {
    "slug": "beginner-mac-cleanup",
    "author": "Firoj Alam",
    "date": "2025-09-12",
    "title": "Where Did All My Mac Storage Go? (A No-BS Guide)",
    "tags": [
      "Beginner",
      "Quick Fix",
      "Cache"
    ],
    "excerpt": "That 'disk almost full' message doesn't tell you anything useful. Here's exactly where your storage went and how to get 20GB back in 10 minutes.",
    "body": "**\"Your disk is almost full.\"** Thanks, Apple. Super helpful. No mention of _what_ is full or _where_ it is. \n\nYou check Photos—10GB. Applications—20GB. Documents—8GB. That's 38GB on a 256GB drive. So why does macOS say you only have 5GB free? Where's the other 200GB? \n\nWe've answered this question for dozens of friends and family members. Here's what we tell them. \n\n## The Invisible Storage Eaters\n \n\nYour Mac is constantly saving stuff behind your back. Every YouTube video thumbnail, every Slack conversation, every webpage you've visited—cached. After a year of normal use, these \"invisible\" files can easily hit 50GB. \n\n**The annoying part:** Apple hides most of this in `~/Library`, a folder that's invisible by default. They don't want \"regular users\" poking around in there. But that's exactly where your storage went. \n\n## Three Things to Check Right Now\n \n\n### 1. Actually Empty Your Trash\n \n\nObvious, right? But here's what people miss: **Photos, Mail, and Notes have their own separate trash folders.** You can empty Finder's trash and still have 30GB sitting in Photos → Recently Deleted. \n\nGo empty all of them. \n\n### 2. Restart Your Mac (Seriously)\n \n\nWhen's the last time you actually restarted? Sleep mode doesn't count. macOS accumulates temporary files, swap memory, and cached data that only get cleared on a full restart. \n\nIf you haven't rebooted in 2 weeks, you might have 10-20GB of temporary data that'll disappear after a restart. It's the easiest \"fix\" there is. \n\n### 3. See What's Actually Taking Space\n \n\nThe storage bar in System Settings is not very helpful. It shows broad categories like \"System Data\" and \"Other\" without telling you which files are the problem. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nScan My Disk turns a drive into a visual map. Big block = big file. The app you can buy today does this on Windows for $6.99. The Mac version is coming soon. \n\nNo hunting through folders. No Terminal commands. Just a picture of where your storage actually went. \n\n## The \"I Found It\" Moment\n \n\nUsually, it's one of these:  \n- A large video you downloaded and forgot about \n- Old iPhone backups in `~/Library/Application Support/MobileSync/Backup` \n- Browser cache that grew to several GB (Chrome is especially prone to this) \n- App caches in `~/Library/Caches` from apps you don't even use anymore  \n\nWith Scan My Disk, these show up as massive blocks. You'll know immediately. \n\n## Final Verdict\n \n\nDon't spend an hour googling \"how to free up space on Mac\" and running random Terminal commands. Just:  \n- Empty ALL your trash folders \n- Restart your Mac \n- The visual scan is on Windows today for $6.99. The Mac version is coming soon  \n\nThat's it. 10 minutes, and you'll likely recover significant space. \n\n[**See Where Your Storage Went →**](/)"
  },
  {
    "slug": "clean-xcode-derived-data",
    "author": "Firoj Alam",
    "date": "2026-01-28",
    "title": "The Hidden Cost of Xcode: How to Safely Reclaim 50GB+ from DerivedData",
    "tags": [
      "Xcode",
      "iOS Development",
      "DerivedData",
      "Simulator",
      "Mac Maintenance"
    ],
    "excerpt": "Xcode's DerivedData folder is a notorious drive hog. We explain what it is, why it grows so big, and how to safely navigate ~/Library/Developer to clear build artifacts and simulator caches.",
    "body": "**If you build for iOS or macOS, you are paying a 'Developer Tax' on your SSD storage.** \n\nEvery time you build a project, Xcode generates intermediate files, indexes, and debug symbols. These live in a folder called `DerivedData`. And here is the problem: **Xcode almost never deletes them.** \n\nWe have seen `DerivedData` folders grow to 50GB, 80GB, or even 100GB+ on active developer machines. If you are seeing \"System Data\" eating your drive space, this is likely the primary culprit. \n\n## What is DerivedData?\n \n\n`DerivedData` includes:  \n- **Build Intermediates:** Object files (`.o`) compiled from your source code. \n- **Module Caches:** Pre-compiled headers to speed up indexing. \n- **Indexes:** The data that powers generic code completion and jump-to-definition. \n- **Logs:** Test results and build logs.  \n\n**Path:** `~/Library/Developer/Xcode/DerivedData` \n\nApple keeps these files to make your _next_ build faster. But files for projects you touched once 6 months ago are still sitting there, taking up gigabytes. \n\n## The Manual Cleanup (CLI Method)\n \n\nYou can safely delete everything in `DerivedData`. The only \"penalty\" is that your first build after cleanup will take longer as Xcode rebuilds the indexes and cache. \n\nTo clean it manually via Terminal: \n\n```\nrm -rf ~/Library/Developer/Xcode/DerivedData/*\n```\n \n\n> **Note:** Ensure Xcode is fully closed before running this command to avoid any potential file access errors.  \n\n## The \"iOS DeviceSupport\" Bloat\n \n\nAnother massive hidden folder is `iOS DeviceSupport`. Every time you connect a physical device with a new iOS version, Xcode copies symbols from it. \n\n**Path:** `~/Library/Developer/Xcode/iOS DeviceSupport` \n\nIf you have valid symbols for iOS 14.1, 14.2, 14.3... up to iOS 19, you might have 30GB of redundant data. You only really need the symbols for the devices you are currently testing on. \n\n**Safe to delete?** Yes. If you connect a device and Xcode needs symbols, it will just re-fetch them (which takes a few minutes). \n\n## Cleaning Simulators\n \n\nEvery iOS Simulator runtime you download takes space. And every distinct simulator _device_ you create reserves its own storage. \n\nTo delete data for simulators you can no longer use: \n\n```\nxcrun simctl delete unavailable\n```\n \n\n## The Safe, Visual Way\n \n\nNavigating `~/Library/Developer` is risky. One wrong `rm -rf` and you could wipe your certifications or preferences. \n\nThe Mac app is not out yet. Scan My Disk for Windows is $6.99 today. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nScan My Disk visualizes your `Developer` folder as a treemap. You can instantly see:  \n- **DerivedData** blocks (usually massive). \n- **Archives** (old App Store submission builds). \n- **CoreSimulator** caches.  \n\nInstead of running blind terminal commands, you can:  \n- Right-click the `DerivedData` block. \n- Select \"Move to Trash\". \n- Verify that you are only deleting build artifacts, not source code.  \n\n**Stop paying the developer tax.** Keep your source code, delete the build bloat. \n\n[**Get Scan My Disk for Windows · $6.99 →**](/buy)"
  },
  {
    "slug": "cleanmymac-alternative",
    "author": "Firoj Alam",
    "date": "2025-11-22",
    "title": "CleanMyMac X Has a Yearly Subscription. Here's Our Alternative.",
    "tags": [
      "CleanMyMac",
      "Alternative",
      "Money Saving"
    ],
    "excerpt": "Not everyone wants to pay a recurring fee to clean their hard drive. Scan My Disk is a $6.99 one-time Windows app. It is not a Mac download yet. The macOS version is coming soon.",
    "body": "**CleanMyMac X is good software.** It's polished, feature-rich, and does a lot. But for many users, the yearly subscription feels like overkill when all they want is to find out what's eating their storage. \n\nWe get why MacPaw charges a subscription—they have a team to support and regular updates to ship. But for users who just need to visualize their disk space occasionally, there's a simpler option. \n\nThat's why we built Scan My Disk differently. \n\n## The Subscription vs. One-Time Model\n \n\nCleanMyMac X uses a yearly subscription model (pricing varies by region and plan). Over a few years, those costs add up. And if you stop paying, you lose access to the features. \n\n[Scan My Disk](/buy) is free to download and scan for Windows 10 and 11, with a $6.99 Early Bird (reg. $14.99) one-time license to unlock cleanup—no subscription. The macOS version is not available yet.  \n\nWe wanted to build something we'd actually want to use ourselves without ongoing costs. \n\n## Privacy: Your Files Stay on Your Device\n \n\nSome cleanup tools use cloud databases to identify junk files and outdated apps. This can work well, but it means metadata about your system may be processed externally. \n\nScan My Disk is 100% local. Your file structure never leaves your machine. There's no account system. No telemetry. Nothing phones home. The app you can buy today runs on Windows. The macOS version is coming soon. \n\nIf you're handling client work, code repositories, or anything sensitive, this matters. \n\n## Visualization vs. \"Magic Clean\" Buttons\n \n\nCleanMyMac's one-click \"Clean\" button is convenient. But it's also a black box. You click it, stuff disappears, and you hope it didn't delete anything important. \n\nWe've heard from users who got burned by automated cleaners that deleted files apps actually needed. It's rare, but it happens. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\n[Scan My Disk](/) doesn't delete anything automatically. It shows you a visual map of your drive. The biggest blocks are the biggest files. Click a block and see the path. The app you can buy today does this on Windows. The Mac version is coming soon. \n\nYou make the decision. Not an algorithm. \n\n## When CleanMyMac X Makes Sense\n \n\nTo be fair: if you want malware scanning, app updating, and system maintenance all in one place, CleanMyMac X is genuinely good at that. It's a full \"Mac maintenance suite.\" \n\nBut if your problem is specifically \"my disk is full and I don't know why,\" you might not need all those features. You just need to see what's taking space. \n\n## The Verdict\n  \n- **Use CleanMyMac X if:** You want a full-service maintenance tool and the subscription model works for you. \n- **Use [Scan My Disk](/) if:** You want to find the big files, make your own decisions, and prefer a one-time purchase.  \n\n[**Get Scan My Disk for Windows · $6.99 →**](/buy)"
  },
  {
    "slug": "daisydisk-alternatives",
    "author": "Firoj Alam",
    "date": "2026-02-08",
    "title": "DaisyDisk Alternatives: Free Disk Analyzers We've Actually Tested",
    "tags": [
      "DaisyDisk",
      "Free Alternative",
      "Disk Analysis"
    ],
    "excerpt": "GrandPerspective, OmniDiskSweeper, and Disk Inventory X are free DaisyDisk alternatives on Mac. Scan My Disk is $6.99 and available on Windows. macOS is coming soon.",
    "body": "**DaisyDisk is genuinely beautiful software.** The sunburst visualization is iconic, and the scan speed is impressive. It's a solid buy if you don't mind paying for a disk utility. \n\nBut many people just want to find one massive file that's killing their storage. Paying for that feels unnecessary when good free options exist. \n\nWe've tested every free disk analyzer on macOS. Here's our honest take on each. \n\n## The Quick Comparison\n \n\n  \n|  Tool |  Visualization |  Speed |  Price |  Our Take |    \n| --- | --- | --- | --- | --- |    \n|  **[Scan My Disk](/)** |  Treemap |  Fast |  $6.99 once, Windows today |  Windows today, macOS coming soon |  \n|  **GrandPerspective** |  Treemap |  Moderate |  Free (GPL) |  Solid but dated interface |  \n|  **OmniDiskSweeper** |  File List |  Fast |  Free |  No visuals, just sorted lists |  \n|  **Disk Inventory X** |  Treemap |  Slow |  Free |  Development appears inactive |     \n\n## GrandPerspective: The Open-Source Classic\n \n\nIf you've been on Mac for 10+ years, you probably know GrandPerspective. It was the original treemap visualizer, and it's completely free under GPL. \n\n**What's good:** It works. It's free. The visualization is functional. \n\n**Limitations:** The interface looks dated. Navigating into folders requires menu clicks rather than fluid interaction. On Apple Silicon Macs, scanning can feel slower than expected. \n\nIf open-source licensing matters to you, GrandPerspective is a solid choice. \n\n## OmniDiskSweeper: The No-Frills Approach\n \n\nMade by the OmniGroup (the OmniFocus developers), this tool is as simple as it gets. No visualization—just a column-based file browser sorted by size. \n\n**What's good:** It's fast. Really fast. And the sorted columns make it easy to drill into folders. \n\n**Limitations:** Without a visual map, it's harder to get a \"feel\" for where your space is going. You're looking at lists of numbers. \n\nIf you prefer text-based tools over graphical ones, this works well. \n\n## Disk Inventory X: The Veteran\n \n\nThis was another pioneer of disk visualization on Mac. It combines a treemap with a file-type breakdown. \n\n**What's good:** The file-type filtering is useful for finding all videos or all zip files at once. \n\n**Limitations:** Development has slowed significantly. On recent macOS versions, stability can be inconsistent. \n\n## Why We Built Scan My Disk\n \n\nWe used GrandPerspective for years. But we kept thinking it could be modernized for today's Macs. \n\nThe Mac version of Scan My Disk is not available yet. The Windows app is free to download and scan on Windows 10 and 11 (with a $6.99 Early Bird, reg. $14.99 lifetime license to unlock cleanup); it does not run on a Mac.\n\n![Scan My Disk Interface](/app-screenshot.webp) \n\n## Final Verdict\n  \n- **Use DaisyDisk if:** You want polished software and don't mind paying. \n- **Use GrandPerspective if:** Open-source licensing matters to you. \n- **Use [Scan My Disk](/buy) if:** You are on Windows and want a $6.99 lifetime visualizer. The Mac version is coming soon.  \n\n[**Get Scan My Disk for Windows · $6.99 →**](/buy)"
  },
  {
    "slug": "delete-duplicates-mac",
    "author": "Firoj Alam",
    "date": "2025-11-05",
    "title": "Finding Duplicate Files on Mac Without Paying for an App",
    "tags": [
      "Duplicates",
      "Cleanup",
      "Beginner"
    ],
    "excerpt": "Duplicate finder apps can be pricey for something you can often do manually. Here are practical ways to find and delete duplicate files.",
    "body": "**Duplicate file finders often cost $20 or more for a problem you can solve manually.** It takes a bit more effort, but if you're trying to clean up your Mac without spending money, here are practical approaches. \n\n## Reality Check First\n \n\nBefore hunting for duplicates, consider whether they're actually your main problem. \n\nWe've helped people who were convinced duplicates were eating their storage. After scanning, we found maybe 500MB of duplicate photos. Meanwhile, they had 40GB of old iPhone backups they'd forgotten about. \n\nDuplicates are rarely the biggest storage issue. Hidden caches and forgotten backups usually are. But if you're sure duplicates are the problem, here's how to find them. \n\n## Method 1: Finder's Smart Folder (Quick and Simple)\n \n\nFinder can search by file name patterns. Most duplicates have telltale names like `document (1).pdf` or `photo copy.jpg`.  \n- Open Finder, press `Cmd + F` \n- Set the search location to your home folder \n- Add a filter: Name → contains → \"copy\" or \"(1)\" \n- Sort results by name  \n\nYou'll spot the duplicates easily. Delete the copies, keep the originals. \n\n**Note:** This only catches duplicates with obvious naming patterns. Files with identical content but different names won't show up here. \n\n## Method 2: Visual Pattern Spotting\n \n\nHere's something we noticed when building [Scan My Disk](/): duplicates often reveal themselves visually in a treemap. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nLarge files show up as big blocks. If you see two identical-sized blocks in two different folders—say, one in `Documents` and one in `Backups`—that's worth investigating. \n\nYou can open both folders in Finder and compare them. Scan My Disk cannot do that on a Mac yet. The app you can buy today runs on Windows. It's not automatic duplicate detection, but it's surprisingly effective for catching the big offenders. \n\n## A Note on Automated Duplicate Finders\n \n\nIf you decide to use a dedicated duplicate finder app, be careful with the \"auto-clean\" features. We've seen cases where these tools deleted files that apps actually needed:  \n- Adobe projects sometimes keep what looks like duplicate media, but the project breaks if you remove them \n- Some backup tools use hard links, where a duplicate finder sees \"two copies\" when there's actually just one file  \n\nAlways review what any automated tool wants to delete before confirming. \n\n## Pro Tip\n \n\nThe biggest duplicate offender we've seen? **iPhone backups.** If you've backed up to your Mac multiple times over the years, check `~/Library/Application Support/MobileSync/Backup`. You might have multiple backups of essentially the same phone taking up 50GB+ each. \n\n[**Find Your Biggest Files with Scan My Disk →**](/)"
  },
  {
    "slug": "delete-hidden-caches",
    "author": "Firoj Alam",
    "date": "2025-10-25",
    "title": "~/Library is Where Your Mac Storage Goes to Hide",
    "tags": [
      "Cache",
      "Hidden Files",
      "Deep Cleanup"
    ],
    "excerpt": "The hidden ~/Library folder is probably holding 50GB+ of caches you don't need. Here's what you can safely delete.",
    "body": "**There's a folder on your Mac that Apple hides by default.** It's called `~/Library`, and it's often where 50-100GB of your \"missing\" storage actually lives. \n\nWe've helped clean up many Macs over the years. The story is usually the same: the user has 20GB of documents, 30GB of apps, and somehow their 256GB drive is full. The answer is almost always in `~/Library`. \n\n## How to Find the Hidden Library\n \n\nIn Finder, click **Go** in the menu bar, then hold the **Option (⌥)** key. A \"Library\" option appears. Click it. \n\nOr use `Cmd + Shift + G` and type `~/Library`. \n\n## The Three Cache Folders That Matter Most\n \n\n### 1. `~/Library/Caches`\n \n\n**This is the big one.** Every app on your Mac dumps temporary files here. Chrome, Slack, Spotify, Discord—they all cache aggressively and rarely clean up after themselves. \n\nThis folder can easily grow to 20GB+ on a Mac that's been in use for a year. \n\n**Can you delete the contents?** Yes. Select everything inside the Caches folder (not the folder itself) and move to trash. Apps will rebuild what they need. You might see slightly slower load times for a day. \n\n### 2. `~/Library/Application Support`\n \n\nThis is where apps store their settings and data. You can't safely delete everything here, but it's worth checking for leftovers. \n\n**What to look for:** Folders for apps you've already uninstalled. macOS doesn't always clean these up. Common examples:  \n- `MobileSync/Backup` – iPhone backups (can be 50GB+ each) \n- `Steam` – downloaded games \n- Folders from apps you deleted months ago  \n\n### 3. `~/Library/Group Containers`\n \n\nThis is where sandboxed apps share data. Microsoft Office lives here (`UBF8T346G9.Office`), along with Outlook's email database. \n\nIf you don't use Outlook anymore but it's still installed, this folder might hold a large database you don't need. \n\n## The Problem with Manual Hunting\n \n\nHonestly, poking through `~/Library` in Finder is tedious. There are dozens of subfolders with cryptic names. You click into one, see some files, back out, try another. It takes a long time. \n\nThe Mac app is not out yet. [Scan My Disk for Windows](/buy) is $6.99 today. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nInstead of clicking through folders one by one, you see the entire `~/Library` as a visual map. The biggest block is the biggest folder. Click it and see the path. The app you can buy today does this on Windows. The Mac version is coming soon. \n\n## What NOT to Delete\n \n\nIf you see a folder in `~/Library` and don't recognize the name, look it up first. Some things that look like junk are actually important:  \n- Anything with `com.apple.*` – system data, leave it alone \n- `Containers` – sandboxed app data, may cause issues if deleted \n- Any folder for apps you're actively using  \n\nWhen in doubt, move to Trash but don't empty it immediately. Use your Mac for a day. If nothing breaks, empty the trash. \n\n## Pro Tip\n \n\nThe fastest safe cleanup: delete the contents of `~/Library/Caches`, restart your Mac, and see how much space you recovered. For most people, that's 5-15GB right there with minimal risk. \n\n[**Map Your ~/Library with Scan My Disk →**](/)"
  },
  {
    "slug": "docker-ios-cleanup",
    "author": "Firoj Alam",
    "date": "2026-01-20",
    "title": "Docker and Xcode Are Eating Your SSD. Here's the Fix.",
    "tags": [
      "Docker",
      "Xcode",
      "iPhone Emulator",
      "Developer"
    ],
    "excerpt": "That Docker.raw file can grow to 60GB+. Your DerivedData keeps expanding. iOS Simulator caches pile up. Here's how to clean it all.",
    "body": "**If you're a developer on Mac, your SSD is under constant pressure.** Docker Desktop creates a virtual disk that only grows. Xcode caches every build artifact indefinitely. iOS Simulators for versions you don't even support anymore stick around. \n\nOn a 512GB MacBook Pro with active development, we were down to 30GB free before figuring out where it all went. \n\nHere's the cleanup routine we run regularly. \n\n## Docker: The File That Won't Shrink\n \n\nDocker Desktop on Mac doesn't use real containers like Linux. It runs a lightweight Linux VM, and all your images and containers live inside a single virtual disk file. \n\n**Where it lives:** `~/Library/Containers/com.docker.docker/Data/vms/0/data/Docker.raw` \n\nHere's the frustrating part: even if you delete images and containers inside Docker, this file doesn't automatically shrink. It grows but rarely contracts. \n\n**The fix:**  \n- First, clean up from inside Docker:  \n\n```\ndocker system prune -a --volumes\n```\n \n\nThis removes stopped containers, unused networks, all unused images, and volumes. **Warning:** This is aggressive—only run it if you're sure you don't need any stopped containers or unused images.  \n- If the `Docker.raw` file is still large after pruning, go to Docker Desktop → Settings → Resources → Disk image size. Reduce the limit and apply—Docker will recreate the disk.  \n\n## Xcode: DerivedData Keeps Growing\n \n\nEvery time you build an iOS project, Xcode dumps intermediate files into `~/Library/Developer/Xcode/DerivedData`. Indexes, build artifacts, module caches—it all goes there. \n\nAnd it never gets cleaned automatically. \n\nAfter a year of active iOS development, this folder can easily hit 40-50GB. \n\n**The fix:** You can safely delete everything inside this folder. Xcode rebuilds what it needs the next time you open a project. \n\n```\nrm -rf ~/Library/Developer/Xcode/DerivedData/*\n```\n \n\nYour next build will take longer as it regenerates the cache. That's the only downside. \n\n## iOS Simulator Devices\n \n\nEvery iOS version you've ever tested on leaves behind a simulator device. Each one takes up space. \n\n**Where they live:** `~/Library/Developer/CoreSimulator/Devices` \n\nYou'll see folders with UUID names. Don't try to delete them manually—there's a cleaner way: \n\n```\nxcrun simctl delete unavailable\n```\n \n\nThis removes simulator data for device types that are no longer available on your system. \n\n## Verification with Visualization\n \n\nAll these developer paths are buried in `~/Library` with cryptic folder names. It's hard to know what's safe to delete. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nAfter any major cleanup, we the Windows app can check whether space came back. The Mac version is coming soon. Sometimes APFS does unexpected things with snapshots, and the space doesn't come back until you restart. \n\n## Developer Cleanup Checklist\n  \n-  `docker system prune -a --volumes` (if you use Docker) \n-  Delete contents of `~/Library/Developer/Xcode/DerivedData/` \n-  Run `xcrun simctl delete unavailable` \n-  Check Docker.raw size and resize if needed \n-  The Windows app can verify a scan today. The Mac version is coming soon  \n\n## Pro Tip\n \n\nIf you use both Xcode and Android Studio, also check `~/.gradle` and `~/.android/avd`. Between all these dev tools, you can easily lose 100GB+ on a Mac that's been in use for a year. \n\n[**Scan Your Dev Machine →**](/)"
  },
  {
    "slug": "grandperspective-vs-scanmydisk",
    "author": "Firoj Alam",
    "date": "2026-02-08",
    "title": "GrandPerspective is Great. But It's Time for Something Modern.",
    "tags": [
      "GrandPerspective",
      "Speed Test",
      "Comparison"
    ],
    "excerpt": "GrandPerspective is a free Mac disk visualizer. Scan My Disk is not a free Mac app. It is $6.99 for Windows today, and the Mac version is coming soon.",
    "body": "**We have a lot of respect for GrandPerspective.** It was the first app that turned abstract folder sizes into a concrete visual map. It's open-source, it's lightweight, and it's completely free. \n\nBut in 2025, on Apple Silicon Macs running the latest macOS, the experience feels dated. We kept using it and kept thinking: this could be modernized. \n\nThe Mac version of Scan My Disk is not out yet. \n\n## What GrandPerspective Does Right\n \n\n**It's GPL open-source.** That matters to many users. You can see exactly what the code does, and it'll never be locked behind a paywall. \n\n**The treemap is honest.** Each file is a rectangle proportional to its size. No visual tricks, no hidden agenda. Just data. \n\n**It's completely free.** No trials, no feature restrictions, no nag screens. \n\nIf those are your priorities, keep using GrandPerspective. It's solid software. \n\n## Where It Feels Dated\n \n\n**Navigation.** To dive into a folder, you right-click and select from a menu. To go back up, another menu. There's no fluid click-to-zoom interaction that modern apps have trained us to expect. \n\n**The interface.** On a Retina display alongside apps like Arc or Figma, GrandPerspective's window chrome feels like a different era. It works, but it doesn't feel native to current macOS. \n\n**Modern macOS quirks.** APFS containers, \"System Data,\" and heavily sandboxed apps create storage mysteries that older tools weren't designed to highlight. \n\n## What We Built Differently\n \n\nWe wanted:  \n- **Windows today.** Scan My Disk is available now for Windows 10 and 11. A Mac version is coming soon. It is not a free Mac app.  \n- **Fluid navigation.** Click a block to dive in. Click the breadcrumb to go back up. Scroll to zoom. It feels like a modern app because it was built as one.  \n- **\"System Data\" focus.** The whole point of Scan My Disk is answering \"where did my storage go?\" We specifically tuned it to highlight the hidden caches and container folders that confuse people.   \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\n## Honest Comparison\n \n\n  \n|  Aspect |  GrandPerspective |  Scan My Disk |    \n| --- | --- | --- |    \n|  Price |  Free (GPL) |  $6.99 once, Windows today |  \n|  Scan Speed |  Moderate |  Fast |  \n|  UI Feel |  Classic |  Modern |  \n|  Open Source |  Yes |  No |  \n|  Navigation |  Menu-based |  Fluid zoom/click |  \n|  Apple Silicon |  Supported |  Coming soon |    \n\n## Which Should You Use?\n \n\n**Use GrandPerspective if:** Open-source licensing matters to you, or you're comfortable with its interface. \n\n**Use [Scan My Disk](/buy) if:** You are on Windows and want the $6.99 app now. The Mac version is coming soon. \n\nWe still keep GrandPerspective installed for the occasional comparison. It's a classic. We do not have a Mac build to use daily yet. \n\n[**Get Scan My Disk for Windows · $6.99 →**](/buy)"
  },
  {
    "slug": "macos-system-data-guide",
    "author": "Firoj Alam",
    "date": "2026-01-31",
    "title": "'Other' System Data Explained: The Developer's Guide",
    "tags": [
      "System Data",
      "Caches",
      "Logs",
      "Disk Analysis"
    ],
    "excerpt": "That grey 'System Data' bar in macOS Settings is frustratingly vague. We break down the 3 main components—Caches, Logs, and App Support—and show you how to investigate them.",
    "body": "**The \"System Data\" (formerly \"Other\") storage category is the most searched macOS problem on Google.** \n\nWhy? Because Apple provides zero transparency. You see a grey bar consuming 150GB, and macOS just shrugs. \n\nAs a developer, \"System Data\" is usually not mysterious. It is just files in `~/Library` that don't look like Documents or Photos. \n\nHere is exactly what makes up that 150GB. \n\n## 1. The Cache Monster (`~/Library/Caches`)\n \n\nApps cache content to load faster. Browsers, Spotify, Xcode, Slack—they all dump files here.  \n- **Spotify:** Can easily be 10GB. \n- **Chrome/Brave:** Often 5-10GB of cached images and scripts. \n- **Yarn/NPM:** Package caches.  \n\n**Verdict:** safe to delete. Apps will regenerate what they need. \n\n## 2. The Log Hoard (`~/Library/Logs`)\n \n\nIf you have crashed apps, failed builds, or verbose debug tools running, your logs can spiral out of control. \n\nWe have seen `CoreSimulator` logs take up 40GB after a few months of intense iOS testing. \n\n**Verdict:** Delete everything. You likely do not need logs from 2023. \n\n## 3. Application Support (`~/Library/Application Support`)\n \n\nThis is the dangerous one. This isn't just cache; it's persistent state.  \n- **Simulators:** iOS device images lives here (in `CoreSimulator`). \n- **Docker:** VM disks live here (in `Containers`). \n- **Mail:** Your local email database.  \n\n**Verdict:** DO NOT delete blindly. You will lose data (like email history or save games). **Always backup your Mac before deleting files in this folder.** \n\n## The \"Orphan\" Problem\n \n\nThe real bloat comes from apps you **already deleted**. \n\nWhen you drag an app to the Trash, its `Application Support` folder often stays behind. If you deleted \"Adobe Creative Cloud\" a year ago, you might still have 8GB of cache files sitting in `System Data`. \n\n## How to Investigate\n \n\nYou _could_ roam around `~/Library` with Finder (Cmd+Shift+G), checking Folder Info (Cmd+I) on every directory. \n\n**Or you can map it.** \n\nA future Mac version is planned to visualize `~/Library`. It is not available yet. The app you can buy today runs on Windows.\n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nUntil that Mac version ships, use Finder (Cmd+Shift+G) and check folder sizes yourself. Do not follow a \"Scan Home Folder\" step in Scan My Disk on a Mac. That button is not available. Checking those folder sizes in Finder is how you reclaim \"System Data\" until the Mac app ships. \n\n[**Map Your System Data with Scan My Disk →**](/)"
  },
  {
    "slug": "npm-node-modules-cleanup",
    "author": "Firoj Alam",
    "date": "2026-01-12",
    "title": "You Probably Have 50GB of node_modules You Forgot About",
    "tags": [
      "Node.js",
      "NPM",
      "Developer",
      "node_modules"
    ],
    "excerpt": "Every abandoned side project has a 500MB-1GB node_modules folder. Here's how to find and delete them without breaking your active work.",
    "body": "**The node_modules folder is a meme for a reason.** A simple React app can have 800MB of dependencies. A Next.js project? Easily 1GB+. \n\nNow multiply that by every tutorial you followed, every side project you abandoned, every \"let me just try this framework\" experiment. If you've been doing web development for more than a year, you probably have a lot of node_modules scattered across your drive. \n\nHere's how we clean them up. \n\n## Step 1: See the Damage\n \n\nTo find all node_modules folders and see which ones are biggest, you can run: \n\n```\nfind ~ -name \"node_modules\" -type d -prune 2>/dev/null | head -20\n```\n \n\nThis lists node_modules folders in your home directory. For size information, you'd check each folder individually or use a visual tool. \n\n## Step 2: The npm Cache\n \n\nBefore touching individual projects, consider clearing the global npm cache: \n\n```\nnpm cache clean --force\n```\n \n\nThis removes downloaded package tarballs that npm keeps around. It can free up a few GB depending on how long you've been doing Node development. \n\nRunning `npm install` in a project will just re-download what it needs. \n\n## Step 3: Mass Delete with npkill\n \n\nThe best tool for finding and deleting node_modules folders is `npkill`: \n\n```\nnpx npkill\n```\n \n\nIt finds every node_modules folder on your system and lets you interactively delete them. Use arrow keys to scroll, Space to delete. It shows folder sizes so you can prioritize. \n\n**Note:** This will find ALL node_modules, including projects you're actively working on. You'll need to run `npm install` or `yarn` to restore dependencies for any project you want to use again. \n\n## Visual Approach\n \n\nWhen using [Scan My Disk](/), node_modules folders show up as dense clusters of small files. If you see a large block under a project folder you haven't touched in months, that's a good candidate for cleanup. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nYou can open the folder in Finder yourself and decide whether to delete the whole project or just the node_modules folder. Scan My Disk cannot do that on a Mac yet. The app you can buy today runs on Windows. \n\n## Don't Forget These Other Offenders\n \n\nWhile cleaning up Node stuff, also check:  \n- **`~/.npm`** – npm's global cache and logs \n- **`~/.nvm/versions`** – if you use nvm, you might have multiple Node versions installed \n- **`~/.yarn/cache`** – Yarn's global cache  \n\n## The \"Active Project\" Rule\n \n\nWe only keep node_modules for projects we've touched in the last 30 days. Everything else gets deleted. \n\nWhy? Because `npm install` takes under a minute for most projects. Keeping gigabytes of dependencies for projects we're not working on is a bad trade-off. \n\n## Pro Tip\n \n\nIf you use VS Code, it indexes node_modules by default, which can slow things down. Either delete old node_modules or add `\"files.watcherExclude\": { \"**/node_modules/**\": true }` to your settings. \n\n[**Scan Your Projects Folder →**](/)"
  },
  {
    "slug": "other-volumes-container",
    "author": "Firoj Alam",
    "date": "2026-02-08",
    "title": "What is 'Other Volumes in Container'? (And Why It's So Large)",
    "tags": [
      "Other Volumes",
      "APFS",
      "Disk Analysis"
    ],
    "excerpt": "Confused by 'Other Volumes in Container' in Disk Utility? It's not a bug—it's APFS. Learn what it means and 3 ways to reclaim space →",
    "body": "**You opened Disk Utility, saw \"Other Volumes in Container\" taking up a lot of space, and started worrying.** It looks like something is wrong. It's not. \n\nThis is just how APFS (Apple File System) reports storage. Let us explain what's actually happening. \n\n## APFS 101: Containers and Volumes\n \n\nBefore 2017, Mac hard drives used HFS+. Each partition was a fixed chunk of disk space. If one partition filled up, it couldn't borrow space from its neighbor. \n\nWith APFS, Apple introduced **Containers**. A Container is a single pool of storage where multiple **Volumes** live. All volumes share the same space dynamically. \n\nThis is actually better for most users. But it makes storage reporting confusing. \n\n## What's in \"Other Volumes\"?\n \n\nThe \"Other Volumes in Container\" category typically includes: \n\n**1. System Volume**\n The read-only part of macOS that runs your computer. Usually around 15GB. \n\n**2. Data Volume**\n Where your files actually live. This is what you normally interact with. \n\n**3. Preboot**\n Boot configuration files. Small, a few hundred MB. \n\n**4. Recovery**\n The emergency recovery system. About 1GB. \n\n**5. VM (Virtual Memory)**\n Swap space used when your RAM is full. Can grow significantly if you never restart. \n\n**6. APFS Snapshots**\n This is often the main culprit. Snapshots are \"frozen\" copies of your disk created by Time Machine or during macOS updates. \n\n## Why Snapshots Make It Look Bigger\n \n\nHere's what confuses people: even if you delete a large file, the space might not free up immediately. Why? Because a snapshot still contains that file. \n\nSnapshots are designed to expire over time, but \"over time\" can mean days or weeks. \n\n**How to check for snapshots:** \n\n```\ntmutil listlocalsnapshots /\n```\n \n\nIf you see many snapshots from days or weeks ago, they might be holding onto deleted data. \n\n**How to delete specific snapshots:** \n\n```\nsudo tmutil deletelocalsnapshots 2025-10-08-143022\n```\n \n\nReplace the date with an actual snapshot name from the list. \n\n## Simple Fixes That Often Help\n \n\n**1. Restart your Mac**\n This clears VM swap files. If you haven't restarted in weeks, swap files could be taking significant space. \n\n**2. Delete old snapshots**\n Use the tmutil commands above to remove snapshots you no longer need. \n\n**3. Wait**\n Sometimes APFS needs time to reclaim space after deletions. If you just cleaned up a lot of files, check again in a few hours. \n\n## What Scan My Disk Shows\n \n\nDisk Utility shows container-level information, which isn't always actionable. You can't click \"Other Volumes in Container\" and see which files are the problem. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\n[Scan My Disk](/) scans your actual Data volume—the part you can control. It shows which folders in `~/Library` and elsewhere are taking space. That's usually more useful than staring at Disk Utility's container breakdown. \n\n## Pro Tip\n \n\nIf storage looks weird right after a macOS update, give it 24 hours. The system is often re-indexing Spotlight, rebuilding caches, and cleaning up installation files. The space situation often improves on its own. \n\n[**See What's Actually Using Space →**](/)"
  },
  {
    "slug": "recursive-node-modules-cleaner",
    "author": "Firoj Alam",
    "date": "2026-01-30",
    "title": "Node_Modules Black Hole: Recursively Finding and Cleaning Projects",
    "tags": [
      "Node.js",
      "NPM",
      "Web Development",
      "Disk Space",
      "Recursive Search"
    ],
    "excerpt": "If you have 50 side projects, you have 50GB of dead dependencies. Learn how to recursively search your Mac for 'node_modules' folders and delete the ones you forgot about.",
    "body": "**Math check:** A typical fresh React project is ~300MB. A Next.js project is ~800MB. If you do one tutorial a week, or start one side project a month... after 2 years, that is **50GB of disk space** occupied by code you haven't touched since 2024. \n\nThe problem with `node_modules` isn't the size of one folder—it's the quantity of them. \n\n## The Finder Fail\n \n\nIf you try to use macOS Finder to \"Calculate all sizes\" of your `~/Projects` folder, you will be waiting a long time. `node_modules` folders contain tens of thousands of tiny files. Finder hates this. It chokes on the I/O. \n\n## The Terminal Solution: `find` and `rm`\n \n\nTo find the worst offenders, you can use the `find` command. \n\n**List all node_modules folders sorted by depth:** \n\n```\nfind . -name \"node_modules\" -type d -prune\n```\n \n\nThis works, but it's just a list. It doesn't tell you effectively which ones are safe to delete or how old they are. \n\n## The Nuclear Option: recursive delete\n \n\n**Warning:** Do not run this unless you are absolutely sure you want to nuke every dependency cache in the directory. \n\n```\nfind . -name \"node_modules\" -type d -prune -exec rm -rf '{}' +\n```\n \n\nThis will force you to run `npm install` on every project you open again. \n\n## The Scan My Disk Approach: \"Developer Filters\"\n \n\nWe added a specific \"Developer Filter\" to Scan My Disk because we faced this exact problem. \n\nInstead of scanning your whole drive, Scan My Disk can highlight **\"Nested Folders\"**. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n  \n- Scan your `~/Projects` or `~/dev` directory. \n- Type `node_modules` in the filter bar. \n- Instantly see specific `node_modules` folders sizing up against each other. \n- Notice that `old-hackathon-project` is taking up 1.2GB? \n- Right-click -> **Move to Trash**.  \n\nYou keep the code (`src/`, `package.json`), but you lose the 50,000 dependency files. It's the perfect balance for archiving old work. \n\n## Don't Forget `~/.npm`\n \n\nNPM keeps its own local cache of tarballs. This can also grow to 10GB+. \n\n```\nnpm cache verify\n```\n \n\nor for a full clean: \n\n```\nnpm cache clean --force\n```\n \n\n**Keep your code, delete your dependencies.** \n\n[**Visualize Your Project Folder with Scan My Disk →**](/)"
  },
  {
    "slug": "sequoia-disk-full",
    "author": "Firoj Alam",
    "date": "2026-01-05",
    "title": "macOS Sequoia Update Made Your Disk Full? Here's What to Check.",
    "tags": [
      "macOS Sequoia",
      "Disk Full",
      "Quick Fix"
    ],
    "excerpt": "Updated to Sequoia and now your disk seems even more full? It's probably snapshots, installer leftovers, or re-indexing. Here's how to fix it.",
    "body": "**You cleared space for the Sequoia update. The update finished. Now your disk shows even less free space than before.** What happened? \n\nThis isn't unique to Sequoia—it happens with most major macOS updates. But the solutions are consistent. Here's what's going on and how to address it. \n\n## The Installer May Have Left Files Behind\n \n\nSometimes macOS doesn't fully clean up after itself. Check this folder: \n\n```\nls -lh /Library/Updates/\n```\n \n\nIf you see folders with long numeric names (like `002-12345`), those might be leftover installation files. \n\n**Important:** Only delete these after your Mac has been running stable on Sequoia for a few days. If something went wrong with the update, you might need these for recovery. \n\n## Pre-Update Snapshots Are Still There\n \n\nBefore any major OS update, macOS creates APFS snapshots so it can roll back if the install fails. These snapshots can be large (20GB+) and don't always expire quickly. \n\n**Check what snapshots exist:** \n\n```\ntmutil listlocalsnapshots /\n```\n \n\nIf you see snapshots dated before your update, they're just taking up space now. \n\n**Delete a specific snapshot:** \n\n```\nsudo tmutil deletelocalsnapshots 2026-01-03-143022\n```\n \n\nReplace the date with an actual snapshot name from the list. \n\nThis is safe if you have external Time Machine backups. \n\n## Spotlight is Re-indexing\n \n\nAfter a major update, Spotlight often rebuilds its entire search index. This creates temporary files and can make your Mac feel slow. \n\nYou'll know this is happening if your Mac's fan is running even when idle, or if you see `mds` processes using CPU in Activity Monitor. \n\n**The fix:** Wait. Spotlight re-indexing can take a few hours on a large drive. The temporary files get cleaned up when it's done. \n\nIf it's been more than a day and still seems stuck: \n\n```\nsudo mdutil -E /\n```\n \n\nThis wipes the index and forces a fresh rebuild. \n\n## New Features May Be Caching Data\n \n\nSequoia added features like iPhone Mirroring. These features cache data locally:  \n- `~/Library/Caches/com.apple.ScreenContinuity.*` \n- `~/Library/Caches/com.apple.ScreenSharing.*`  \n\nIf you don't use these features, you can safely delete those folders. \n\n## Verification\n \n\nAfter any OS update, we like to the Windows app can show what changed on a PC. The Mac version is coming soon. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nSometimes the culprit is obvious: a new cache folder, the Spotlight index rebuilding, or Mail re-indexing for new AI features. Seeing it visually makes diagnosis faster. \n\n## Quick Checklist\n  \n-  Check `/Library/Updates` for leftover installer files \n-  List and delete old snapshots with `tmutil` \n-  Clear `~/Library/Caches` contents if needed \n-  Wait for Spotlight to finish re-indexing \n-  Restart your Mac to clear swap memory \n-  The Windows app can check whether the space came back. The Mac version is coming soon.  \n\n## Pro Tip\n \n\nDon't panic for 24 hours after a major update. macOS does significant background work—re-indexing, cache rebuilding, optimization. The storage situation often resolves itself overnight. If it's still concerning after a day, then start the cleanup process. \n\n[**See What Changed After Update →**](/)"
  },
  {
    "slug": "shrink-docker-mac-disk",
    "author": "Firoj Alam",
    "date": "2026-01-29",
    "title": "Docker.raw: Why is my Mac out of space when Docker is empty?",
    "tags": [
      "Docker",
      "Virtualization",
      "Disk Space",
      "DevOps",
      "Mac Optimization"
    ],
    "excerpt": "Deleting Docker images doesn't always free up Mac disk space. We explain the 'sparse file' problem with Docker.raw and how to actually reclaim that 60GB of phantom storage.",
    "body": "**Docker on Mac has a dirty secret.** \n\nYou run `docker system prune -a`. You see \"Reclaimed 20GB\". You check your Mac's \"About This Mac\" storage... and nothing changed. You still have 0GB free. \n\nWhy? The answer lies in how Docker Desktop for Mac handles virtualization. \n\n## The \"Sparse File\" Trap\n \n\nDocker for Mac runs a Linux Virtual Machine (VM). All your images, containers, and volumes are stored inside a **single massive file** on your Mac, usually located at: \n\n`~/Library/Containers/com.docker.docker/Data/vms/0/data/Docker.raw` \n\nWhen you tell Docker to allocate \"64GB\" of disk size, it creates this file. macOS (and APFS) treats this as a **sparse file**. It starts small and grows as you add data. \n\n**However, it rarely shrinks.** \n\nWhen you delete a 5GB container inside Linux, the file system _inside_ the VM marks that space as free. But the `Docker.raw` file _outside_ (on your Mac) often keeps hold of that allocated space, expecting you to use it again soon. \n\n## How to _Actually_ Reclaim the Space\n \n\n### Method 1: The \"Nuke and Pave\" (Fastest)\n \n\nIf you can afford to lose ALL your local images and volumes, the easiest way to reset the file size is inside Docker Desktop:  \n- Open **Docker Desktop Dashboard**. \n- Go to **Settings** (gear icon). \n- Go to **Resources** -> **Disk image size**. \n- Move the slider (change the size slightly, e.g., from 64GB to 60GB). \n- Click **Apply & Restart**.  \n\nDocker will delete the old `.raw` file and create a fresh, empty one. You immediately get your space back. \n\n> **Warning:** This will delete **ALL** your local Docker containers, images, and volumes (including local databases). Only do this if you can recreate your environment from zero.  \n\n### Method 2: The CLI Prune (Maintenance)\n \n\nTo keep usage low without nuking everything, you must prune aggressively and regularly: \n\n```\ndocker system prune -a --volumes\n```\n  \n- `-a`: Remove all unused images (not just dangling ones). \n- `--volumes`: Use this carefully! It removes anonymous volumes.  \n\n### Method 3: Visual Verification\n \n\nSometimes, you don't even realize Docker is the culprit. The `Docker.raw` file is hidden deep inside `~/Library/Containers`. \n\n**Scan My Disk** shines here. It shows `Docker.raw` as a single, massive rectangular block on your drive map. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\nSeeing a single 64GB file next to your 2GB project folder really puts things in perspective. It allows you to make an informed decision: _\"Do I really need to keep 30 versions of this postgres image, or would I rather have 20GB of free space?\"_ \n\n**Don't let phantom virtualization files eat your SSD.** \n\n[**Find Hidden Docker Bloat with Scan My Disk →**](/)"
  },
  {
    "slug": "system-data-mystery",
    "author": "Firoj Alam",
    "date": "2025-09-28",
    "title": "The Mystery of Mac 'System Data': 7 Folders You Can Actually Delete",
    "tags": [
      "System Data",
      "Cache",
      "Deep Cleanup"
    ],
    "excerpt": "That grey 'System Data' bar eating 100GB+? We'll show you exactly what's hiding in there and which folders you can safely delete.",
    "body": "**The \"System Data\" bar in macOS storage settings is Apple's way of saying \"we have no idea what this stuff is either.\"** Seriously. It's a catch-all bin that can balloon to 300GB, and there's no \"Clean\" button anywhere. \n\nWe spent weeks debugging this on our own Macs before building Scan My Disk. Honestly, macOS makes it unnecessarily hard to find where those 100GB of \"System Data\" actually live—that's exactly why we built the visualizer. \n\nHere's what's actually in there and how to reclaim it. \n\n## What's Actually in \"System Data\"?\n \n\n**It's Apple's junk drawer.** Everything that doesn't fit neatly into Applications, Documents, or Photos gets dumped here:  \n- **Caches** from apps like Chrome, Slack, Spotify (easily 20GB+) \n- **Log files** that nobody ever reads \n- **APFS snapshots** from Time Machine (the real silent killer) \n- **App support files** from Adobe, Xcode, and other bloatware  \n\nThe problem? Apple gives you a category. Not file names. Not paths. Just a grey bar and a shrug. \n\n## 7 Folders I Delete Every Month\n \n\nQuick note: `~/Library` is hidden by default. Hit `Cmd + Shift + G` in Finder and paste these paths. \n\n### 1. `~/Library/Caches`\n \n\n**The obvious one.** Every app dumps temp files here. Spotify alone can hit 8GB. Safe to nuke—apps rebuild what they need. \n\n### 2. `~/Library/Application Support/MobileSync/Backup`\n \n\n**iPhone backups.** You might find backups from phones you don't even own anymore. These can be 50GB+ each. \n\n### 3. `~/Library/Developer/Xcode/DerivedData`\n \n\n**Developer tax.** Xcode stores every build artifact here. Delete it all. Your next build takes a bit longer. Worth it. \n\n### 4. `~/Library/Caches/com.apple.bird`\n \n\nThis weird folder is iCloud Drive's cache. If you sync a lot, it gets huge. Deleting it triggers a re-sync, but that's fine. \n\n### 5. `/var/folders`\n \n\nSystem temp files. Don't delete manually—just boot into Safe Mode (hold Shift on restart), wait a minute, reboot normally. macOS clears it for you. \n\n### 6. `~/Library/Application Support/Adobe/Common/Media Cache Files`\n \n\n**Video editors, check this one.** Premiere caches \"previews\" of every clip you've ever touched. This can easily grow to 30-50GB. \n\n### 7. Local Time Machine Snapshots\n \n\nRun `tmutil listlocalsnapshots /` in Terminal. See snapshots from weeks ago? Delete them with `sudo tmutil deletelocalsnapshots [snapshot-date]` (replace with the actual date shown). This is often the biggest hidden hog. \n\n## Why We Built Scan My Disk for This\n \n\nWe got tired of running `du -sh` commands and piecing together which hidden folder was the problem. We wanted to see it. All of it. At once. \n\n![Scan My Disk Interface](/app-screenshot.webp)\n \n\n[Scan My Disk](/) turns your entire drive into a visual map. That massive grey \"System Data\"? It becomes a collection of clickable blocks. Biggest block = biggest problem. Click it and see the path. The app you can buy today does this on Windows. The Mac version is coming soon. \n\nNo guessing. No Terminal spelunking. \n\n[**See What's Eating Your Drive →**](/)  \n\n## Pro Tip: Empty Your Actual Trash\n \n\nObvious, but we've talked to people with 40GB in their Trash who forgot it existed. Also check Photos → Recently Deleted and Mail → Trash. They don't empty themselves."
  }
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

const WINDOWS_GUIDE_SLUGS = new Set([
  "windows-11-disk-space-analyzer-and-safe-disk-cleaner",
  "can-i-delete-appdata-local-packages-windows-11",
  "appdata-local-locallow-safe-to-delete-windows-11",
  "what-is-programdata-windows-11-safe-to-delete",
  "scan-my-disk-windows-disk-space-analyzer",
  "best-windows-disk-space-analyzers-windirstat-wiztree-treesize",
  "clean-appdata-programdata-leftovers-windows",
  "shrink-docker-wsl2-ext4-vhdx-windows",
  "clean-developer-caches-node-modules-gradle-visual-studio-windows",
  "find-delete-duplicate-files-windows-content-hashing",
  "windirstat-alternative-windows-11",
  "cleanmymac-alternative-windows",
  "c-drive-full-windows-11-cleanup-guide",
  "find-duplicate-video-files-windows-11",
  "free-up-disk-space-pc-gaming-steam-windows",
  "spacesniffer-alternative-windows-11",
  "daisydisk-for-windows-alternative",
]);

/** Older posts are macOS storage guides. They are not a Mac download page. */
export function isMacStorageGuide(slug: string) {
  return !WINDOWS_GUIDE_SLUGS.has(slug);
}

export function relatedPosts(slug: string, n = 3): BlogPost[] {
  const current = getPost(slug);
  if (!current) return posts.slice(0, n);
  const scored = posts
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date));
  return scored.slice(0, n).map((s) => s.p);
}

export const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
