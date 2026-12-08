import { createFileRoute } from "@tanstack/react-router";
import { resolveWindowsRelease } from "@/lib/release";

const ALLOWED_PREFIX = "https://github.com/Firoj80/MacLattice/releases/download/";

export const Route = createFileRoute("/download/windows")({
  server: {
    handlers: {
      GET: () => {
        const { url } = resolveWindowsRelease();
        if (!url || !url.startsWith(ALLOWED_PREFIX)) {
          return new Response("Download is temporarily unavailable. Please try again shortly.", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(null, {
          status: 302,
          headers: {
            Location: url,
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
