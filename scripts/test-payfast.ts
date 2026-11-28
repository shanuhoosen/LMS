/**
 * PayFast verification: signature generation and ITN handling.
 * Run: npx tsx --conditions=react-server scripts/test-payfast.ts
 * (the react-server condition lets server-only modules load outside Next.)
 * Uses the dev database; creates and deletes its own test user and orders.
 */
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

process.env.PAYFAST_SKIP_VALIDATE = "true";

let passed = 0;
function ok(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

async function main() {
  const pf = await import("../src/lib/payments/payfast");
  const { handlePayfastItn } = await import("../src/lib/payments/payfast-itn");
  const { db } = await import("../src/lib/db");

  console.log("Encoding");
  ok("spaces become +, reserved chars are uppercase %XX", () => assert.equal(pf.pfEncode("Hello World!"), "Hello+World%21"));
  ok("PHP urlencode semantics for ~ ' ( ) *", () => assert.equal(pf.pfEncode("a~b'c(d)e*"), "a%7Eb%27c%28d%29e%2A"));
  ok("URLs are fully encoded", () => assert.equal(pf.pfEncode("https://x.co/a?b=1"), "https%3A%2F%2Fx.co%2Fa%3Fb%3D1"));
  ok("amount formatting", () => { assert.equal(pf.centsToAmount(39920), "399.20"); assert.equal(pf.centsToAmount(49900), "499.00"); assert.equal(pf.amountToCents("399.20"), 39920); assert.ok(Number.isNaN(pf.amountToCents("abc"))); });

  console.log("Signature (known example)");
  const example: [string, string][] = [
    ["merchant_id", "10000100"],
    ["merchant_key", "46f0cd694581a"],
    ["return_url", "https://www.example.com/return"],
    ["cancel_url", "https://www.example.com/cancel"],
    ["notify_url", "https://www.example.com/notify"],
    ["name_first", "John"],
    ["email_address", "john@example.com"],
    ["m_payment_id", "1234"],
    ["amount", "100.00"],
    ["item_name", "Test Item #1"],
  ];
  // The exact string PayFast documents signing, written out by hand.
  const handWritten =
    "merchant_id=10000100&merchant_key=46f0cd694581a&return_url=https%3A%2F%2Fwww.example.com%2Freturn" +
    "&cancel_url=https%3A%2F%2Fwww.example.com%2Fcancel&notify_url=https%3A%2F%2Fwww.example.com%2Fnotify" +
    "&name_first=John&email_address=john%40example.com&m_payment_id=1234&amount=100.00&item_name=Test+Item+%231";
  const md5 = (s: string) => createHash("md5").update(s).digest("hex");
  ok("param string matches PayFast's format", () => assert.equal(pf.pfParamString(example), handWritten));
  ok("signature without passphrase", () => assert.equal(pf.pfSignature(example), md5(handWritten)));
  ok("signature with passphrase appended", () => assert.equal(pf.pfSignature(example, "jt7NOE43FZPn"), md5(handWritten + "&passphrase=jt7NOE43FZPn")));
  ok("empty values are skipped, signature field ignored", () =>
    assert.equal(pf.pfSignature([...example.slice(0, 5), ["name_last", ""], ...example.slice(5), ["signature", "abc"]]), md5(handWritten)));
  ok("md5 sanity (RFC 1321 vector)", () => assert.equal(md5("abc"), "900150983cd24fb0d6963f7d28e17f72"));

  const cfg = { merchantId: "10000100", merchantKey: "46f0cd694581a", passphrase: "test pass phrase", sandbox: true, baseUrl: "https://acumen.example" };

  console.log("Checkout form fields");
  const fakeOrder = { id: "ord_test_1", product: "ALL_ACCESS", courseSlug: null, seats: null, amountCents: 199920 } as never;
  const fields = pf.buildPayfastFields(fakeOrder, { id: "u", email: "thandi@example.co.za", name: "Thandi Nkosi" }, cfg);
  ok("documented field order", () =>
    assert.deepEqual(fields.map(([k]) => k), ["merchant_id", "merchant_key", "return_url", "cancel_url", "notify_url", "name_first", "email_address", "m_payment_id", "amount", "item_name", "signature"]));
  ok("values", () => {
    const f = Object.fromEntries(fields);
    assert.equal(f.amount, "1999.20");
    assert.equal(f.m_payment_id, "ord_test_1");
    assert.equal(f.name_first, "Thandi");
    assert.equal(f.return_url, "https://acumen.example/checkout/success?order=ord_test_1");
    assert.equal(f.notify_url, "https://acumen.example/api/payments/payfast/itn");
    assert.equal(f.signature, pf.pfSignature(fields.slice(0, -1), cfg.passphrase));
  });
  ok("sandbox vs live process URL", () => {
    assert.equal(pf.payfastProcessUrl(true), "https://sandbox.payfast.co.za/eng/process");
    assert.equal(pf.payfastProcessUrl(false), "https://www.payfast.co.za/eng/process");
  });

  console.log("ITN handling (against the dev database)");
  const email = `itn-test-${Date.now()}@example.com`;
  const user = await db.user.create({ data: { email, name: "ITN Test", passwordHash: "x" } });
  try {
    const mkOrder = (amountCents: number) =>
      db.order.create({ data: { userId: user.id, product: "COURSE", courseSlug: "reading-the-numbers", subtotalCents: 49900, discountCents: 49900 - amountCents, amountCents, provider: "payfast" } });
    const itn = (orderId: string, over: Record<string, string> = {}, passphrase = cfg.passphrase) => {
      const pairs: [string, string][] = Object.entries({
        m_payment_id: orderId, pf_payment_id: "1089250", payment_status: "COMPLETE", item_name: "Reading the Numbers",
        item_description: "", amount_gross: "399.20", amount_fee: "-9.18", amount_net: "390.02",
        name_first: "ITN", name_last: "Test", email_address: email, merchant_id: cfg.merchantId, ...over,
      });
      return new URLSearchParams([...pairs, ["signature", pf.pfSignature(pairs, passphrase)]]).toString();
    };

    const order = await mkOrder(39920);
    let r = await handlePayfastItn(itn(order.id, {}, "wrong passphrase"), { cfg });
    ok("rejects a bad signature", () => assert.equal(r.action, "rejected"));
    r = await handlePayfastItn(itn(order.id, { amount_gross: "399.21" }), { cfg });
    ok("rejects an amount that is off by one cent", () => assert.equal(r.message, "Amount mismatch"));
    r = await handlePayfastItn(itn(order.id, { merchant_id: "999" }), { cfg });
    ok("rejects another merchant's notification", () => assert.equal(r.action, "rejected"));
    r = await handlePayfastItn(itn(order.id), { cfg, validate: async () => false });
    ok("rejects when PayFast server validation fails", () => assert.equal(r.message, "Server validation failed"));
    const afterRejects = (await db.order.findUniqueOrThrow({ where: { id: order.id } })).status;
    ok("order still pending after rejections", () => assert.equal(afterRejects, "PENDING"));

    r = await handlePayfastItn(itn(order.id), { cfg }); // PAYFAST_SKIP_VALIDATE=true path
    const paid = await db.order.findUniqueOrThrow({ where: { id: order.id } });
    const ents = await db.entitlement.findMany({ where: { orderId: order.id } });
    ok("COMPLETE marks the order paid", () => { assert.equal(r.action, "paid"); assert.equal(paid.status, "PAID"); assert.ok(paid.paidAt); });
    ok("providerRef = pf_payment_id", () => assert.equal(paid.providerRef, "1089250"));
    ok("entitlement granted via fulfilOrder", () => { assert.equal(ents.length, 1); assert.equal(ents[0].courseSlug, "reading-the-numbers"); });

    r = await handlePayfastItn(itn(order.id), { cfg });
    const ents2 = await db.entitlement.count({ where: { orderId: order.id } });
    ok("idempotent: a repeated ITN is a no-op", () => { assert.equal(r.action, "already-paid"); assert.equal(ents2, 1); });

    r = await handlePayfastItn(itn(order.id, { payment_status: "CANCELLED" }), { cfg });
    const afterLateCancel = (await db.order.findUniqueOrThrow({ where: { id: order.id } })).status;
    ok("a late CANCELLED does not undo a paid order", () => assert.equal(afterLateCancel, "PAID"));

    const order2 = await mkOrder(39920);
    r = await handlePayfastItn(itn(order2.id, { payment_status: "CANCELLED" }), { cfg });
    const s2 = (await db.order.findUniqueOrThrow({ where: { id: order2.id } })).status;
    ok("CANCELLED updates a pending order", () => { assert.equal(r.action, "status-updated"); assert.equal(s2, "CANCELLED"); });

    const order3 = await mkOrder(39920);
    await handlePayfastItn(itn(order3.id, { payment_status: "FAILED" }), { cfg });
    const s3 = (await db.order.findUniqueOrThrow({ where: { id: order3.id } })).status;
    ok("FAILED updates a pending order", () => assert.equal(s3, "FAILED"));

    r = await handlePayfastItn(itn("does-not-exist"), { cfg });
    ok("unknown order is rejected, not thrown", () => assert.equal(r.message, "Unknown order"));
  } finally {
    await db.entitlement.deleteMany({ where: { userId: user.id } });
    await db.order.deleteMany({ where: { userId: user.id } });
    await db.user.delete({ where: { id: user.id } });
    await db.$disconnect();
  }
  console.log(`\nAll ${passed} PayFast checks passed.`);
}

main().catch((e) => {
  console.error("\nPayFast test FAILED:", e);
  process.exit(1);
});
