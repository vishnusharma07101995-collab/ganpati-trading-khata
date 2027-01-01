/* Pure money and message rules, shared by the app and the tests. Amounts are integer paise. */
(function (root) {
  'use strict';
  var L = {};

  L.parseAmount = function (s) {
    s = String(s == null ? '' : s).replace(/[,\s₹]/g, '');
    if (!/^\d{1,9}(\.\d{0,2})?$/.test(s)) return null;
    return Math.round(parseFloat(s) * 100);
  };

  L.money = function (p) {
    var v = Math.abs(p) / 100;
    return '₹' + v.toLocaleString('en-IN', { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
  };

  L.sorted = function (customer) {
    return customer.entries.slice().sort(function (a, b) {
      return a.date === b.date ? a.at - b.at : (a.date < b.date ? -1 : 1);
    });
  };

  L.balance = function (c) {
    return c.entries.reduce(function (sum, e) {
      return sum + (e.type === 'credit' ? e.amount : -e.amount);
    }, c.opening || 0);
  };

  /* Indian numbers only get 91 added; anything else is kept as typed. */
  L.phone = function (s) {
    var d = String(s || '').replace(/\D/g, '');
    if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    if (d.length === 10) return '91' + d;
    return d.length >= 11 && d.length <= 15 ? d : '';
  };

  L.TEMPLATES = {
    hi: {
      credit: 'नमस्ते {name} जी,\nआपने {firm} से {amount} का उधार लिया है।\nअब आपका कुल बकाया {balance} है।',
      payment: 'नमस्ते {name} जी,\nआपने {firm} को {amount} जमा कराए हैं।\nअब आपका कुल बकाया {balance} है।',
      reminder: 'नमस्ते {name} जी,\n{firm} में आपका {balance} बकाया है।\nकृपया जल्द भुगतान करें। धन्यवाद।'
    },
    en: {
      credit: 'Namaste {name} ji,\nYou have taken credit of {amount} from {firm}.\nYour total due is now {balance}.',
      payment: 'Namaste {name} ji,\nYou have paid {amount} to {firm}.\nYour total due is now {balance}.',
      reminder: 'Namaste {name} ji,\nYour due at {firm} is {balance}.\nKindly pay soon. Thank you.'
    }
  };

  /* A negative balance is an advance, so the words "total due" must change with it. */
  L.message = function (template, values, balance, lang) {
    var text = template;
    if (balance < 0) {
      text = text.replace(/कुल बकाया \{balance\}/g, 'एडवांस जमा {balance}')
        .replace(/total due is now \{balance\}/g, 'advance with us is now {balance}');
    }
    var all = { name: values.name, firm: values.firm, amount: values.amount, balance: L.money(balance) };
    return text.replace(/\{(name|firm|amount|balance)\}/g, function (m, k) { return all[k] == null ? m : all[k]; });
  };

  /* Many UPI apps mishandle non-English text in QR links. */
  L.ascii = function (s) { return String(s || '').replace(/[^\x20-\x7E]/g, '').replace(/\s+/g, ' ').trim(); };

  L.upiLink = function (vpa, payee, paise, note) {
    var q = 'pa=' + encodeURIComponent(vpa).replace(/%40/g, '@') + '&pn=' + encodeURIComponent(payee);
    if (paise) q += '&am=' + (paise / 100).toFixed(2);
    return 'upi://pay?' + q + '&cu=INR' + (L.ascii(note) === note && note ? '&tn=' + encodeURIComponent(note) : '');
  };

  L.validVpa = function (v) { return /^[A-Za-z0-9._-]{2,}@[A-Za-z][A-Za-z0-9.-]+$/.test(v); };

  if (typeof module !== 'undefined') module.exports = L; else root.Logic = L;
})(this);
