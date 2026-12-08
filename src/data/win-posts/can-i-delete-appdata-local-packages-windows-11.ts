export const canIDeleteAppDataLocalPackagesBody = `![Can I Delete AppData\\Local\\Packages in Windows 11](/blog/appdata-local-packages-windows-11.webp)

If you just scanned your C: drive and discovered that **\`C:\\Users\\<YourName>\\AppData\\Local\\Packages\`** is eating **10 GB, 30 GB, or even 80+ GB** of storage, your first question is probably simple: *Can I delete the Packages folder?*

**The short answer: No — never delete the entire \`AppData\\Local\\Packages\` folder.** Deleting it breaks the Windows 11 Start Menu, Microsoft Store, Windows Widgets, Settings components, and every Microsoft Store app (including WSL Linux distros, WhatsApp Desktop, Xbox apps, and Minecraft saves).

**The good news:** You *can* safely reclaim gigabytes inside \`AppData\\Local\\Packages\` — even on a standard (non-administrator) Windows account — once you know which subfolders inside each app package are disposable caches and which ones store live databases or virtual disks.

---

## What Is \`AppData\\Local\\Packages\` in Windows 10 & 11?

\`C:\\Users\\<YourName>\\AppData\\Local\\Packages\` is the sandboxed storage home for **Microsoft Store (UWP and MSIX) applications** and core Windows 11 shell components.

Every installed Store app gets its own folder named after its publisher ID (for example, \`Microsoft.WindowsStore_8wekyb3d8bbwe\` or \`5319275A.WhatsAppDesktop_cv1g1gvanyjgm\`). Inside that folder, Windows keeps the app's caches, temporary files, settings, and offline downloads isolated from the rest of your PC.

*(Looking for other folders inside \`AppData\` like \`Temp\`, \`CrashDumps\`, \`D3DSCache\`, or \`LocalLow\`? See our complete [AppData\\Local & LocalLow Safe-to-Delete Guide](/blog/appdata-local-locallow-safe-to-delete-windows-11).)*

---

## First: Find Which Exact App Is Bloating \`Packages\`

Windows File Explorer hides \`AppData\` by default and refuses to calculate folder sizes — leaving you staring at 150 cryptic package names with no idea which one is taking up 40 GB.

Before touching a single file:
1. Open **[ScanMyDisk](/windows)** and scan \`C:\\Users\\<YourName>\\AppData\\Local\\Packages\` (it runs 100% offline with zero telemetry).
2. Switch to the **Treemap** or **Sunburst** view. Within seconds, the exact 1 or 2 giant app folders responsible for 90% of your bloat will jump right off the screen.
3. Never use \`Shift + Delete\` inside \`Packages\`. Stage any cache folders you want to clear in **ScanMyDisk’s Cleanup Queue**, which routes deletions safely to the **Windows Recycle Bin** so you can restore files with one click if an app complains.

---

## Inside Every Package Folder: What Is Safe vs. Unsafe to Delete

When you open any bloated app folder inside \`AppData\\Local\\Packages\\<AppName>\\\`, you will see the same standard Windows subfolders. Here is what each one does:

| Subfolder Inside \`<AppPackage>\` | Safe to Delete? | What Lives Here | Safest Way to Clean |
| :--- | :--- | :--- | :--- |
| **\`TempState\`** | **Yes (100% Safe)** | Temporary scratch files left behind by the app | Select contents in **[ScanMyDisk](/windows)** → Cleanup Queue → Recycle Bin |
| **\`AC\\INetCache\`** (and \`AC\\Temp\`) | **Yes (100% Safe)** | Sandboxed web browser/image cache (Widgets, Store, Xbox, Outlook) | Queue contents in **[ScanMyDisk](/windows)** → Recycle Bin |
| **\`LocalCache\`** | **Usually Safe (Verify First)** | App caches & thumbnails; some desktop-bridge apps store configs here | Inspect inside **[ScanMyDisk](/windows)** first; queue only cache subfolders to Recycle Bin |
| **\`LocalState\`** | **Caution (User Data!)** | WhatsApp media, Phone Link cache, Minecraft worlds, **WSL \`ext4.vhdx\`** | Never delete blindly — use the app's Reset button or verify exact files first |
| **\`Settings\` / \`SystemAppData\`** | **Never Delete** | App preferences, login tokens, Windows Store registration state | Leave completely untouched |
| **\`RoamingState\`** | **Never Delete** | Cloud-synced app preferences | Leave untouched |

---

## The 6 Biggest Space Hogs Inside \`AppData\\Local\\Packages\` (and How to Shrink Each Safely)

In almost every Windows 11 PC we inspect, a massive \`Packages\` folder comes down to one of these six culprits:

### 1. WSL2 Linux Distros (\`CanonicalGroupLimited.Ubuntu...\`, \`Debian...\`)
* **Where the bloat lives:** \`LocalState\\ext4.vhdx\` (often 20 GB – 100+ GB).
* **NEVER delete \`ext4.vhdx\` manually** — that is your entire Linux filesystem.
* **How to shrink safely:** Use **[ScanMyDisk](/windows)** to confirm the \`.vhdx\` file size, then follow our step-by-step guide to [compact and shrink Docker & WSL2 \`ext4.vhdx\` virtual disks](/blog/shrink-docker-wsl2-ext4-vhdx-windows) without losing your Linux environment.

### 2. WhatsApp Desktop (\`5319275A.WhatsAppDesktop_...\`)
* **Where the bloat lives:** \`LocalState\\shared\\transfers\` stores local copies of every video, photo, and document you've opened in WhatsApp Desktop.
* **How to clean safely:** Open the folder in **[ScanMyDisk](/windows)**, sort by largest video/file transfers, or run **ScanMyDisk’s Content-Hash Duplicate Finder** to catch media you already saved to \`Downloads\`. Queue unneeded cached media in the **Cleanup Queue** (or uninstall & reinstall WhatsApp Desktop to reset local cache cleanly while keeping cloud-synced chats).

### 3. Windows Widgets (\`MicrosoftWindows.Client.WebExperience_...\`)
* **Where the bloat lives:** \`AC\\INetCache\` and \`LocalCache\` collect web assets from the Windows 11 Widgets feed.
* **How to clean safely:** Close Widgets in Task Manager (\`Widgets.exe\`), then open \`MicrosoftWindows.Client.WebExperience_...\` in **[ScanMyDisk](/windows)** and queue the contents of \`AC\\INetCache\` and \`TempState\` to the Recycle Bin.

### 4. Phone Link (\`Microsoft.YourPhone_...\`)
* **Where the bloat lives:** \`LocalState\` caches synced phone photos, notifications, and thumbnails over months of use.
* **How to clean safely:** Instead of running risky PowerShell \`Remove-Item\` commands on \`LocalState\`, go to **Settings → Apps → Installed apps → Phone Link → Advanced options → Reset** (this clears cached media cleanly without breaking Windows integration). If you still see leftover cache files afterward, inspect \`TempState\` and \`AC\\INetCache\` in **[ScanMyDisk](/windows)** and clear them via the **Cleanup Queue**.

### 5. Xbox, Minecraft & Microsoft Store Games (\`Microsoft.MinecraftUWP_...\`, \`Microsoft.GamingApp_...\`)
* **Where the bloat lives:** Minecraft Bedrock worlds live inside \`LocalState\\games\\com.mojang\\minecraftWorlds\` — **never delete this folder unless you want to permanently lose your worlds!**
* **How to clean safely:** Back up \`minecraftWorlds\` first if needed. For Xbox/Store launcher bloat, only clear \`TempState\`, \`AC\\INetCache\`, or uninstall unused games via **Settings → Apps → Installed apps** (or **[ScanMyDisk’s App Uninstaller](/windows)** so leftover cache folders are swept cleanly).

### 6. Microsoft Clipchamp, Photos & Microsoft Store (\`Microsoft.WindowsStore_...\`)
* **Where the bloat lives:** Cached video render previews, thumbnail databases, and interrupted Store downloads inside \`TempState\` and \`LocalCache\`.
* **How to clean safely:** Run \`wsreset.exe\` (\`Win + R\` → type \`wsreset\` → Enter) to reset the Microsoft Store cache cleanly, then inspect \`TempState\` and \`AC\\INetCache\` inside **[ScanMyDisk](/windows)** and route remaining junk through the **Cleanup Queue → Recycle Bin**.

---

## The Safest 4-Step Method to Clean \`AppData\\Local\\Packages\`

Follow this order so you reclaim maximum gigabytes with zero broken Store apps:

1. **Uninstall apps you don't use first:** Open **Settings → Apps → Installed apps** (or **[ScanMyDisk’s built-in App Uninstaller](/windows)**) and uninstall bloated Store apps you never open (Clipchamp, unused Xbox games, old trials). Windows automatically deletes their \`Packages\` folders cleanly.
2. **Use Windows "Reset" for misbehaving bloated apps:** For apps like Phone Link, Photos, or Microsoft Store, go to **Settings → Apps → Installed apps → [App] → Advanced options → Reset** (note: Reset signs you out of that specific app and clears its local cache safely).
3. **Visually clean \`TempState\` & \`AC\\INetCache\`:** Open \`AppData\\Local\\Packages\` in **[ScanMyDisk](/windows)**, drill into the largest remaining folders, and add only \`TempState\` and \`AC\\INetCache\` contents to the **Cleanup Queue**.
4. **Verify before emptying Recycle Bin:** Because **ScanMyDisk’s Cleanup Queue** sends everything to the **Recycle Bin** rather than permanent deletion, launch your key Store apps (Start Menu, Store, WhatsApp, Xbox) after cleaning. Once everything works normally, empty the Recycle Bin to lock in your reclaimed space.

*(Want the complete walkthrough of Scan My Disk's 9 interactive views, Developer/Video Cleanup Profiles, and Recycle-Bin-only protection? See our **[Windows 11 Disk Space Analyzer & Safe Disk Cleaner Guide](/blog/windows-11-disk-space-analyzer-and-safe-disk-cleaner)** — or check our companion guides on [what is safe to delete in C:\\ProgramData (%ProgramData%)](/blog/what-is-programdata-windows-11-safe-to-delete), [cleaning uninstalled AppData & ProgramData leftovers](/blog/clean-appdata-programdata-leftovers-windows), and our full [Windows 11 C: Drive Full Cleanup Guide](/blog/c-drive-full-windows-11-cleanup-guide).)*

---

## Frequently Asked Questions

### What happens if I delete the \`AppData\\Local\\Packages\` folder?
Deleting the entire \`Packages\` folder will break built-in Windows 11 features (including Start Menu widgets, Microsoft Store, Settings, and Windows Terminal) and wipe local data for all Microsoft Store apps, including Minecraft worlds and WSL Linux distributions. Always clean individual caches (\`TempState\`, \`AC\\INetCache\`) or reset/uninstall specific apps instead.

### Can a non-administrator user safely clean \`AppData\\Local\\Packages\`?
Yes. Because \`C:\\Users\\<YourName>\\AppData\\Local\\Packages\` belongs to your own Windows user profile, standard (non-admin) users have permission to reset their own Microsoft Store apps and clear \`TempState\` and \`AC\\INetCache\` folders inside their profile using **[ScanMyDisk](/windows)** without needing administrator privileges.

### Is the \`INetCache\` folder inside \`AppData\\Local\\Packages\` safe to delete?
Yes. \`AC\\INetCache\` inside a Store app package is simply a sandboxed web cache storing temporary images, scripts, and web assets loaded by that app. Clearing its contents via **ScanMyDisk’s Cleanup Queue** is safe and the app will recreate fresh cache files automatically when needed.

### Why are there folders in \`AppData\\Local\\Packages\` for apps I already uninstalled?
Sometimes Windows leaves behind small orphaned cache folders after a Store app uninstalls or updates. Inspect the largest folders in **[ScanMyDisk](/windows)**, confirm the app is no longer listed in **Installed apps**, and route the leftover folder through the **Cleanup Queue → Recycle Bin** first so it remains 100% reversible.
`;
