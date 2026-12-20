import type { Sql } from "./db";

export type EarlyBirdSales = { sold: number; limit: number; claimed: number; remaining: number; percent: number };
export function earlyBirdSales(sold: number, limit: number): EarlyBirdSales {
  if (!Number.isSafeInteger(sold) || sold < 0 || !Number.isSafeInteger(limit) || limit < 1) throw new Error("Invalid sales count.");
  const claimed = Math.min(sold, limit);
  return { sold, limit, claimed, remaining: Math.max(0, limit - sold), percent: claimed / limit * 100 };
}
export async function readEarlyBirdSales(sql: Sql, product: string, limit: number) {
  // A verified successful purchase counts even when a coupon made its total zero.
  // payment_id is unique, so webhook retries and later activation cannot add a sale twice.
  const rows = await sql<{ sold: string | number }>`select count(*)::text as sold from verified_payments
    where product_id=${product} and provider_mode='live_mode' and status='paid'`;
  return earlyBirdSales(Number(rows[0]?.sold), limit);
}

type DodoListPayment = {
  payment_id?: string;
  status?: string;
  product_cart?: { product_id?: string }[] | null;
};

type DodoListRefund = {
  payment_id?: string;
  status?: string;
  is_partial?: boolean;
};

function cartIncludesProduct(cart: DodoListPayment["product_cart"], product: string) {
  return Array.isArray(cart) && cart.some((item) => item?.product_id === product);
}

/**
 * Sync succeeded payments (strictly filtered to `product`) and full refunds from Dodo Payments into
 * `verified_payments` so historical sales for this product count even across webhook/API key changes
 * without counting any other products in the same Dodo account.
 */
export async function syncDodoEarlyBirdPayments(
  sql: Sql,
  product: string,
  mode: string,
  dodoGet: <T>(path: string) => Promise<T>,
): Promise<number> {
  if (mode !== "live_mode" || !product) return 0;

  const existingRows = await sql<{ payment_id: string }>`select payment_id from verified_payments where provider_mode=${mode}`;
  const knownIds = new Set(existingRows.map((row) => row.payment_id));
  const verifiedPaymentIds: string[] = [];

  for (let page = 0; page < 20; page++) {
    const query = new URLSearchParams({
      product_id: product,
      status: "succeeded",
      page_size: "100",
      page_number: String(page),
    });
    const response = await dodoGet<{ items?: DodoListPayment[] }>(`/payments?${query}`);
    const items = Array.isArray(response?.items) ? response.items : [];

    for (const payment of items) {
      if (typeof payment?.payment_id !== "string" || !payment.payment_id || payment.status !== "succeeded") continue;

      if (Array.isArray(payment.product_cart)) {
        // Reject any item from another product in the same Dodo account.
        if (!cartIncludesProduct(payment.product_cart, product)) continue;
        verifiedPaymentIds.push(payment.payment_id);
        continue;
      }

      // If list summary omits product_cart and this payment isn't known yet, verify full payment record.
      if (!knownIds.has(payment.payment_id)) {
        const detail = await dodoGet<DodoListPayment>(`/payments/${encodeURIComponent(payment.payment_id)}`);
        if (detail?.status !== "succeeded" || !cartIncludesProduct(detail.product_cart, product)) continue;
        verifiedPaymentIds.push(payment.payment_id);
      }
    }

    if (items.length < 100) break;
  }

  for (const paymentId of verifiedPaymentIds) {
    await sql`insert into verified_payments(payment_id,product_id,status,provider_mode)
      values (${paymentId},${product},'paid',${mode})
      on conflict(payment_id) do update
      set product_id=coalesce(verified_payments.product_id, excluded.product_id)
      where verified_payments.provider_mode=${mode}`;
  }

  // Best-effort sync of full refunds (do not fail if key omits refunds permission).
  try {
    for (let page = 0; page < 10; page++) {
      const refundQuery = new URLSearchParams({
        status: "succeeded",
        page_size: "100",
        page_number: String(page),
      });
      const response = await dodoGet<{ items?: DodoListRefund[] }>(`/refunds?${refundQuery}`);
      const refunds = Array.isArray(response?.items) ? response.items : [];
      for (const refund of refunds) {
        if (refund?.status !== "succeeded" || refund.is_partial || typeof refund.payment_id !== "string" || !refund.payment_id) continue;
        await sql`update verified_payments set status='refunded'
          where payment_id=${refund.payment_id} and product_id=${product} and provider_mode=${mode} and status!='refunded'`;
      }
      if (refunds.length < 100) break;
    }
  } catch (err) {
    console.warn("[early-bird] refund sync skipped:", err instanceof Error ? err.message : String(err));
  }

  return verifiedPaymentIds.length;
}
