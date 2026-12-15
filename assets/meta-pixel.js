/* ============================================================================
   Meta (Facebook) Pixel 框架 — XIAORAN MACHINERY
   ----------------------------------------------------------------------------
   【怎么用】把下面 PIXEL_ID 的引号里填上你的像素 ID（纯数字），例如：
       var PIXEL_ID = '123456789012345';
   保存本文件上传后，全站立即生效，无需修改任何 HTML 页面。

   【没填时】PIXEL_ID 留空 ''：不加载 Facebook 脚本、不发送任何事件、
   不影响页面性能，完全安全降级。

   【已配置的事件】
     - PageView    页面浏览（每个页面自动）
     - ViewContent 产品页浏览（/products/xxx/）
     - Contact     WhatsApp 点击（wa.me / whatsapp 链接）
     - Lead        询盘表单提交（quoteForm / formsubmit.io 表单）
   ============================================================================ */
(function () {
  'use strict';

  // ↓↓↓ 只改这一行：填入你的 Meta 像素 ID（在 Facebook 事件管理器里创建后获得）↓↓↓
  var PIXEL_ID = '1523441816358005';
  // ↑↑↑ 只改这一行 ↑↑↑

  // 未配置：安全降级，什么都不做
  if (!PIXEL_ID || !/^\d+$/.test(PIXEL_ID)) {
    window.__xrPixel = { enabled: false, reason: 'PIXEL_ID not configured' };
    return;
  }

  // ---- 标准 fbq stub（若页面已加载则复用，避免重复初始化）----
  if (!window.fbq) {
    var fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
  }

  // ---- 异步加载官方 fbevents.js ----
  try {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    var first = document.getElementsByTagName('script')[0];
    if (first && first.parentNode) first.parentNode.insertBefore(s, first);
    else (document.head || document.documentElement).appendChild(s);
  } catch (e) {}

  // ---- 初始化 + 页面浏览 ----
  window.fbq('init', PIXEL_ID);
  window.fbq('track', 'PageView');

  window.__xrPixel = { enabled: true, id: PIXEL_ID, events: [] };

  function fire(name, params) {
    try {
      window.fbq('track', name, params || {});
      if (window.__xrPixel.events) window.__xrPixel.events.push(name);
    } catch (e) {}
  }

  // ---- ViewContent：产品详情页 ----
  try {
    var path = (location.pathname || '').replace(/\/+$/, '');
    if (/^\/products\/[^/]+$/.test(path)) {
      var seg = path.split('/').filter(Boolean).pop();
      fire('ViewContent', { content_type: 'product', content_ids: [seg] });
    }
  } catch (e) {}

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  onReady(function () {
    // ---- Contact：点击 WhatsApp 链接 ----
    document.addEventListener('click', function (e) {
      try {
        var el = e.target;
        if (!el || !el.closest) return;
        var a = el.closest('a[href*="wa.me"], a[href*="whatsapp"], a[href*="api.whatsapp"]');
        if (a) fire('Contact', { contact_method: 'whatsapp' });
      } catch (err) {}
    }, true);

    // ---- Lead：询盘表单提交 ----
    document.addEventListener('submit', function (e) {
      try {
        var f = e.target;
        if (!f) return;
        var isQuote = (f.id === 'quoteForm') ||
          (/formsubmit\.io/.test(f.action || '')) ||
          (/quote/i.test(f.className || ''));
        if (isQuote) fire('Lead', { content_name: 'inquiry_form' });
      } catch (err) {}
    }, true);
  });
})();
