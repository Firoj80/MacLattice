import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE, WINDOWS_INSTALLER_URL } from "@/data/site";

const ALLOWED_PREFIX = "https://github.com/Firoj80/MacLattice/releases/download/";

type UpdateManifestPayload = {
  version?: string;
  url?: string;
};

/** Resolve latest Windows installer URL & version from env override, public/update.json, or bundled release config. */
export function resolveWindowsRelease(): { url: string; version: string } {
  const envUrl = process.env.LICENSE_INSTALLER_URL?.trim();
  if (envUrl && envUrl.startsWith(ALLOWED_PREFIX)) {
    return { url: envUrl, version: SITE.windowsVersion };
  }

  for (const relPath of ["public/update.json", ".vercel/output/static/update.json"]) {
    const fullPath = join(process.cwd(), relPath);
    if (!existsSync(fullPath)) continue;
    try {
      const raw = JSON.parse(readFileSync(fullPath, "utf8")) as { payload?: string };
      if (!raw.payload) continue;
      const decoded = JSON.parse(
        Buffer.from(raw.payload, "base64").toString("utf8"),
      ) as UpdateManifestPayload;
      if (decoded.url && decoded.url.startsWith(ALLOWED_PREFIX)) {
        return {
          url: decoded.url,
          version: decoded.version?.trim() || SITE.windowsVersion,
        };
      }
    } catch {
      // Ignore unreadable/malformed manifest and fall back to configured release URL
    }
  }

  return {
    url: WINDOWS_INSTALLER_URL,
    version: SITE.windowsVersion,
  };
}
