# Scan My Disk for Windows 0.1.16

Released December 21, 2026.

## Added
- Native Win32 startup error dialog showing diagnostic details and the exact `startup.log` path if WPF initialization fails.
- Automatic software rendering fallback on the next launch (plus `--software-render` launch flag) if a prior startup did not complete rendering.

## Improved
- All unhandled startup and UI dispatcher exceptions are written to `%LocalAppData%\ScanMyDisk\startup.log` with app version and OS build metadata.

## Fixed
- Prevented silent startup exits without diagnostics when WPF window initialization or GPU acceleration encounters an error.

Existing licenses and saved scans are retained. Windows 10/11 x64.

The installer is not Authenticode signed; Windows SmartScreen may show an unknown-publisher warning.
