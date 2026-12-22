-- Allow multiple license keys per payment (e.g., Family Pack quantity=2 issuing 2 separate keys).
alter table licenses drop constraint if exists licenses_payment_id_key;
create index if not exists licenses_payment_id_idx on licenses (payment_id);

-- Track how many license keys a checkout order should deliver before polling completes.
alter table checkout_orders add column if not exists expected_keys integer not null default 1;
