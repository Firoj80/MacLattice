# Scan My Disk for Windows 0.1.14

Released December 19, 2026.

## Improved
- The Windows installer now ships a fully self-contained `ScanMyDisk.exe`, including the WPF native libraries required to create the main window.

## Fixed
- Fixed the installed app closing immediately on launch because WPF native libraries were missing from the install folder.

Existing licenses and saved scans are retained. Windows 10/11 x64.

The installer is not Authenticode signed; Windows SmartScreen may show an unknown-publisher warning.
