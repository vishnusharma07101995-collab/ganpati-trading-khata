const test = require('node:test');
const assert = require('node:assert');
const L = require('../app/assets/logic.js');

test('amounts are exact paise', () => {
  assert.strictEqual(L.parseAmount('1,250.50'), 125050);
  assert.strictEqual(L.parseAmount('0.1') + L.parseAmount('0.2'), 30);
  for (const bad of ['', '-5', 'abc', '1.234', '1e5']) assert.strictEqual(L.parseAmount(bad), null);
});
test('balance = previous due + credit - payments', () => {
  const c = { opening: 10000, entries: [{ type: 'credit', amount: 50000 }, { type: 'payment', amount: 20000 }] };
  assert.strictEqual(L.balance(c), 40000);
});
test('message carries name, firm, amount and new balance', () => {
  const v = { name: 'रमेश', firm: 'गणपति ट्रेडिंग कंपनी', amount: '₹500' };
  const m = L.message(L.TEMPLATES.hi.credit, v, 250000, 'hi');
  assert.ok(m.includes('रमेश') && m.includes('₹500') && m.includes('कुल बकाया ₹2,500'));
  assert.ok(L.message(L.TEMPLATES.hi.payment, v, -10000, 'hi').includes('एडवांस जमा ₹100'));
  assert.ok(L.message(L.TEMPLATES.en.payment, v, -10000, 'en').includes('advance with us is now ₹100'));
});
test('phone numbers', () => {
  assert.strictEqual(L.phone('98765 43210'), '919876543210');
  assert.strictEqual(L.phone('098765-43210'), '919876543210');
  assert.strictEqual(L.phone('+91 9876543210'), '919876543210');
  assert.strictEqual(L.phone('123'), '');
});
test('UPI link', () => {
  assert.strictEqual(L.upiLink('shop@okbank', 'A B', 125050, ''), 'upi://pay?pa=shop@okbank&pn=A%20B&am=1250.50&cu=INR');
  assert.ok(!L.upiLink('shop@okbank', 'A', 0, '').includes('am='));
  assert.ok(L.validVpa('98765@ybl') && !L.validVpa('abc') && !L.validVpa('a b@ybl'));
});
test('non-English text is kept out of the UPI link', () => {
  assert.ok(!L.upiLink('shop@okbank', 'Shop', 100, 'रमेश').includes('tn='));
  assert.strictEqual(L.ascii('गणपति Traders '), 'Traders');
});
