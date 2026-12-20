import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { earlyBirdSales, readEarlyBirdSales, syncDodoEarlyBirdPayments } from '../src/lib/early-bird.ts';

test('live purchase count includes 100%-discount purchases, deduplicates payments and follows new sales/refunds', async () => {
  const db = new PGlite();
  try {
    const migration = readFileSync(new URL('../migrations/0003_dodo_licensing.sql', import.meta.url), 'utf8');
    await db.exec(migration.match(/create table if not exists verified_payments[^;]+;/)[0]);
    const sql = async (parts, ...values) => (await db.query(parts.reduce((text, part, i) => text + (i ? `$${i}` : '') + part, ''), values)).rows;
    const add = async (id, product = 'smd-live', mode = 'live_mode', status = 'paid') => db.query('insert into verified_payments values ($1,$2,$3,$4) on conflict(payment_id) do nothing', [id, product, status, mode]);
    await add('paid-1'); await add('paid-2'); await add('coupon-OFF100');
    await add('coupon-OFF100'); // Replayed webhook or activation recovery.
    await add('other-product', 'other'); await add('test-payment', 'smd-live', 'test_mode');
    await add('failed-payment', 'smd-live', 'live_mode', 'failed');
    await add('refunded-payment', 'smd-live', 'live_mode', 'refunded');
    assert.deepEqual(await readEarlyBirdSales(sql, 'smd-live', 20), { sold: 3, limit: 20, claimed: 3, remaining: 17, percent: 15 });
    await add('new-sale');
    assert.equal((await readEarlyBirdSales(sql, 'smd-live', 20)).sold, 4);
    await db.query("update verified_payments set status='refunded' where payment_id='paid-1'");
    assert.equal((await readEarlyBirdSales(sql, 'smd-live', 20)).sold, 3);
  } finally { await db.close(); }
});

test('syncDodoEarlyBirdPayments imports only ScanMyDisk live payments and honors refunds', async () => {
  const db = new PGlite();
  try {
    const migration = readFileSync(new URL('../migrations/0003_dodo_licensing.sql', import.meta.url), 'utf8');
    await db.exec(migration.match(/create table if not exists verified_payments[^;]+;/)[0]);
    const sql = async (parts, ...values) => (await db.query(parts.reduce((text, part, i) => text + (i ? `$${i}` : '') + part, ''), values)).rows;

    // Seed 1 existing DB sale + 1 pre-existing refunded payment with missing product_id
    await db.query("insert into verified_payments values ('pay_existing', 'pdt_smd', 'paid', 'live_mode')");
    await db.query("insert into verified_payments values ('pay_refunded', null, 'refunded', 'live_mode')");

    const mockFetch = async (path) => {
      if (path.startsWith('/payments?')) {
        assert.match(path, /product_id=pdt_smd/);
        assert.match(path, /status=succeeded/);
        return {
          items: [
            { payment_id: 'pay_existing', status: 'succeeded', product_cart: [{ product_id: 'pdt_smd' }] },
            { payment_id: 'pay_hist_1', status: 'succeeded', product_cart: [{ product_id: 'pdt_smd' }] },
            { payment_id: 'pay_hist_2', status: 'succeeded', product_cart: null }, // verified via detail fetch
            { payment_id: 'pay_other_prod', status: 'succeeded', product_cart: [{ product_id: 'pdt_other_app' }] },
            { payment_id: 'pay_refunded', status: 'succeeded', product_cart: [{ product_id: 'pdt_smd' }] },
            { payment_id: 'pay_refund_via_api', status: 'succeeded', product_cart: [{ product_id: 'pdt_smd' }] },
            { payment_id: 'pay_failed', status: 'failed', product_cart: [{ product_id: 'pdt_smd' }] },
          ],
        };
      }
      if (path === '/payments/pay_hist_2') {
        return { payment_id: 'pay_hist_2', status: 'succeeded', product_cart: [{ product_id: 'pdt_smd' }] };
      }
      if (path.startsWith('/refunds?')) {
        return {
          items: [
            { payment_id: 'pay_refund_via_api', status: 'succeeded', is_partial: false },
            { payment_id: 'pay_hist_1', status: 'succeeded', is_partial: true },
            { payment_id: 'pay_other_prod', status: 'succeeded', is_partial: false },
          ],
        };
      }
      throw new Error('Unexpected mock path: ' + path);
    };

    await syncDodoEarlyBirdPayments(sql, 'pdt_smd', 'live_mode', mockFetch);
    // Count should be: pay_existing + pay_hist_1 + pay_hist_2 = 3
    // Excluded: pay_other_prod, pay_refunded (stays refunded), pay_refund_via_api (marked refunded), pay_failed
    assert.deepEqual(await readEarlyBirdSales(sql, 'pdt_smd', 20), { sold: 3, limit: 20, claimed: 3, remaining: 17, percent: 15 });

    const otherCount = await db.query("select count(*)::int as c from verified_payments where product_id='pdt_other_app'");
    assert.equal(otherCount.rows[0].c, 0);
  } finally { await db.close(); }
});

test('progress stays within the 20-license allocation and rejects untrusted counts', () => {
  assert.equal(earlyBirdSales(0, 20).percent, 0);
  assert.equal(earlyBirdSales(20, 20).percent, 100);
  assert.deepEqual(earlyBirdSales(23, 20), { sold: 23, limit: 20, claimed: 20, remaining: 0, percent: 100 });
  for (const n of [-1, 1.5, null, '3', NaN, Infinity]) assert.throws(() => earlyBirdSales(n, 20));
});
