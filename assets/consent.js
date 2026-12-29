/* Cookie choice. Google Analytics and the Meta Pixel load ONLY after "Accept". */
(function () {
  var KEY = 'ppb-cookie-choice', GA = 'G-7DB3VY1MFB', PIXEL = '1151958710691620', loaded = false;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA);
    var g = document.createElement('script'); g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(g);
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var p = document.createElement('script'); p.async = true;
    p.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(p);
    fbq('set', 'autoConfig', false, PIXEL); /* no automatic reading of buttons or page details */
    fbq('init', PIXEL);
    fbq('track', 'PageView');
  }
  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="sms:"]');
    if (!link) return;
    if (window.fbq) fbq('track', 'Contact');
    if (window.gtag) gtag('event', link.href.indexOf('sms:') === 0 ? 'text_tap' : 'call_tap');
  });
  function choose(v, box, back) {
    var had = loaded; set(v);
    if (box) box.remove();
    if (back && back.focus) back.focus();
    if (v === 'yes') load(); else { clearCookies(); if (had) location.reload(); }
  }
  function show(back) {
    if (document.getElementById('cookie-box')) return;
    var box = document.createElement('section');
    box.id = 'cookie-box'; box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>OK to use cookies to see how people find us and to show our ads on Facebook and Instagram? <a href="/privacy.html#cookies">Privacy Policy</a></p>' +
      '<div><button type="button" data-c="no">No thanks</button><button type="button" data-c="yes">Accept</button></div>';
    box.addEventListener('click', function (e) { var c = e.target.getAttribute('data-c'); if (c) choose(c, box, back); });
    document.body.insertBefore(box, document.body.firstChild);
    if (back) box.querySelector('button').focus();
  }
  var css = document.createElement('style');
  css.textContent = '#cookie-box{position:fixed;right:16px;bottom:16px;z-index:60;max-width:400px;background:#fff;color:#17232d;border:2px solid #1E2D3D;border-radius:8px;padding:16px;box-shadow:0 6px 28px #0005;font:14px/1.5 Montserrat,Arial,sans-serif}' +
    '#cookie-box p{margin:0 0 12px;color:#17232d}#cookie-box a{color:#1E2D3D;text-decoration:underline}#cookie-box div{display:flex;gap:10px}' +
    '#cookie-box button{flex:1;min-height:44px;background:#1E2D3D;color:#fff;border:0;border-radius:4px;font:700 14px Montserrat,Arial,sans-serif;cursor:pointer}' +
    '#cookie-box button:focus-visible,.cookie-link:focus-visible{outline:3px solid #B89B5E;outline-offset:2px}' +
    '.cookie-link{min-height:24px;background:none;border:0;padding:0;font:inherit;color:#9FAAB2;cursor:pointer}.cookie-link:hover{color:#DCC48E}' +
    '@media(min-width:901px){#cookie-box{right:auto;left:16px;max-width:630px;display:flex;align-items:center;gap:18px;padding:12px 16px}#cookie-box p{margin:0}#cookie-box div{flex:none}#cookie-box button{padding:0 16px;white-space:nowrap}}' +
    '@media(max-width:600px){#cookie-box{left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom));max-width:none;padding:12px;font-size:13px}#cookie-box p{margin:0 0 8px}}';
  document.head.appendChild(css);
  var choice = get();
  if (choice === 'yes') load();
  function ready() {
    document.querySelectorAll('.cookie-link').forEach(function (b) { b.addEventListener('click', function () { show(b); }); });
    /* Browser privacy signal (Global Privacy Control) counts as "No thanks" */
    if (!choice && !navigator.globalPrivacyControl) show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
