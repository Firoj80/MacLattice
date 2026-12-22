import { createFileRoute } from "@tanstack/react-router";
import { createHash, timingSafeEqual } from "node:crypto";
import { resolveWindowsRelease } from "@/lib/release";
import { getSql } from "@/lib/db";
import { recoverCheckoutOrder } from "@/lib/dodo";
import { logCheckoutFailure } from "@/lib/checkout-diagnostics";
export const Route = createFileRoute("/api/license/order")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const id = new URL(request.url).searchParams.get("order_id");
        const cookie = request.headers
          .get("cookie")
          ?.split(";")
          .map((x) => x.trim())
          .find((x) => x.startsWith("smd_checkout="))
          ?.slice(13);
        const [cookieId, token] = cookie?.split(".") ?? [];
        if (!id || id !== cookieId || !token)
          return Response.json(
            { ok: false },
            { status: 403, headers: { "Cache-Control": "no-store" } },
          );
        const sql = await getSql();
        let rows = await sql<{
          access_hash: string;
          expected_keys: number | null;
          license_key: string | null;
        }>`select o.access_hash,o.expected_keys,l.license_key from checkout_orders o
 left join licenses l on l.payment_id=o.payment_id and l.status='active'
 left join verified_payments p on p.payment_id=o.payment_id
 where o.id=${id} and o.created_at>now()-interval '24 hours' and (p.status='paid' or p.status is null)
 order by l.id asc`;
        const expected = Buffer.from(rows[0]?.access_hash ?? "", "hex"),
          actual = createHash("sha256").update(token).digest();
        if (expected.length !== actual.length || !timingSafeEqual(expected, actual))
          return Response.json({ ok: false }, { status: 403 });
        let expectedKeys = Math.max(1, Number(rows[0]?.expected_keys ?? 1));
        let licenseKeys = rows
          .map((row) => row.license_key)
          .filter((value): value is string => Boolean(value));
        if (licenseKeys.length < expectedKeys) {
          try { await recoverCheckoutOrder(id); }
          catch (error) {
            logCheckoutFailure(error);
            if (licenseKeys.length === 0) {
              return Response.json({ error: "verification_unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
            }
          }
          rows = await sql<{
            access_hash: string;
            expected_keys: number | null;
            license_key: string | null;
          }>`select o.access_hash,o.expected_keys,l.license_key from checkout_orders o
            left join licenses l on l.payment_id=o.payment_id and l.status='active'
            left join verified_payments p on p.payment_id=o.payment_id
            where o.id=${id} and p.status='paid'
            order by l.id asc`;
          expectedKeys = Math.max(expectedKeys, Number(rows[0]?.expected_keys ?? 1));
          licenseKeys = rows
            .map((row) => row.license_key)
            .filter((value): value is string => Boolean(value));
        }
        let installer: string | null = null;
        const { url: configured } = resolveWindowsRelease();
        if (configured) {
          const url = new URL(configured);
          if (url.protocol === "https:") installer = url.toString();
        }
        return Response.json(
          {
            ok: true,
            license_key: licenseKeys[0] ?? null,
            license_keys: licenseKeys,
            expected_keys: expectedKeys,
            installer_url: licenseKeys.length > 0 ? installer : null,
          },
          { headers: { "Cache-Control": "no-store" } },
        );
      },
    },
  },
});
