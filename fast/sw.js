// Fast page helper, version 6db35636f1b6. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "6db35636f1b6";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-DJJFHGSH.js","assets/AppDialogHost-BGHlLM08.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-B_-BgQtM.js","assets/BackupView-B1EGEVZH.js","assets/BranchesView-DXBWxrr2.js","assets/BulkBar-KEKfvrJh.js","assets/CashierView-DxptSOs1.js","assets/CatalogReorder-B0fLRu-L.js","assets/ChangePasswordModal-DdaWt5P-.js","assets/ChatPanel-RiVvmWSF.js","assets/CommentThread-DNSvjBYT.js","assets/CompensationView-TvUW8KZ2.js","assets/DashArt-Bu0REw6V.js","assets/DateField-DbT4baO5.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-2jrEla40.js","assets/EmptyState-Bnqcwgl6.js","assets/ExpensesView-DXCSX-zM.js","assets/FileButton-BP7K7ghy.js","assets/FollowupCenterView-Cxx_Puu9.js","assets/GuestApproval-xDYS5UXJ.js","assets/HelpVideoButton-BM6bziTg.js","assets/ImportDialog-D-9cmUV5.js","assets/ImportView-BcVPrK75.js","assets/InventoryView-CgVAN10m.js","assets/ListHeader-lSQxORvt.js","assets/LoginModal-Cl-7SMl0.js","assets/OpeningBalancesView-WcIN21g9.js","assets/OperationsRegisterView-tiG9eIN6.js","assets/Paging-DVvAHmUv.js","assets/ProductLabel-v925FCfG.js","assets/ProductManagementView-O3ZaqJ4l.js","assets/ProductSelect-DelSOWhk.js","assets/PushSetup-CZpQjREX.js","assets/ReceivingView-D473TUiy.js","assets/RecipesView-DYbVuHTl.js","assets/RecordEdit-DxszQ55y.js","assets/RecordPdfButtons-DuFMiKK8.js","assets/ReportEmailModal-e2qk86Yj.js","assets/ReportsView-oWbnrNhP.js","assets/ReturnsView-BxjBkWII.js","assets/SalesView-Ci99G5_-.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-GjbpEgVA.js","assets/StockBalancesView-BN77Raqb.js","assets/StockCompareView-W46tg6Zh.js","assets/StockMovementsView-DkMNK_JZ.js","assets/SupplierPicker-BCwnf2NS.js","assets/SupplierReturnsView-CE29l-On.js","assets/SuppliersView-CZHj8V4t.js","assets/TasksView-Ct9Q_pLT.js","assets/UserManagementView-y7AahyM4.js","assets/WarehouseView-BhPc5Y4B.js","assets/WasteView-BIcXN4wV.js","assets/api-B-EZYTjS.js","assets/app-CGlBrE6-.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calculations-COK_8n-c.js","assets/calendar-BzvoHWox.js","assets/catalogOrder-CKVufLQ4.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countable-DcIYxkmG.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/excelExport-DdQQZcYA.js","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-BqasiJ5U.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-IdXZ0jrd.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-BLu2CkYn.css","assets/nameKeys-BLtT-AL_.js","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-3AQMuEj0.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-DzsXhJHs.js","assets/preload-helper-khBccGFq.js","assets/productFlags-BHz_LgIT.js","assets/productName-Bfw_4J_U.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-a5Ef2HVO.js","assets/reportColumns-BY_LgpUP.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-BXQ0VYz7.js","assets/sheetKeyboard-D2rCrT2o.js","assets/staff-drinks-BGCunNyj.webp","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-DJeQh3Cy.js","assets/translations-D-bW2BSD.js","assets/translations.en-BC2KobNA.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-DAGmA55s.js","assets/usePagedList-CT9W7YS-.js","assets/user-B1-5BzMK.js","assets/waste-DRO1UXWb.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-CGlBrE6-.js";
var BASE = new URL('./', self.location).href;
var EXEC = "https://script.google.com/macros/s/AKfycbyBphFCdu9mFI5oYt-ixkIWx05nQNIR9JsNPfwhSXBGsfEkH4QsDP0PnLeQIWIgnG7c7A/exec";

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES.map(function (f) { return new Request(new URL(f, BASE).href, { cache: 'reload' }); })).then(function () {
      // GitHub's servers may still hand out the older page for a few minutes: a mixed set is never installed
      // (it is tried again at the next check).
      return Promise.all([cache.match(BASE + 'index.html'), cache.match(BASE + 'config.js')]);
    }).then(function (hits) {
      return Promise.all([hits[0].text(), hits[1].text()]);
    }).then(function (texts) {
      if (texts[0].indexOf(ENTRY) < 0 || texts[1].indexOf(VERSION) < 0) {
        return caches.delete(CACHE).then(function () { throw new Error('mixed versions, try later'); });
      }
    });
  }).then(function () {
    // The very first install has no older page to disturb.
    if (!self.registration.active) return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('uo-fast-') === 0 && k !== CACHE && k !== FONTS; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'skip-waiting') self.skipWaiting();
});

function fromCache(request, key) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(key || request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      // Missing (another page of this site may have cleared the caches): fetch it and keep it again.
      return fetch(request).then(function (response) {
        if (response.ok) cache.put(key || request, response.clone());
        return response;
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(caches.open(FONTS).then(function (cache) {
      return cache.match(request).then(function (hit) {
        var fresh = fetch(request).then(function (response) { if (response.ok || response.type === 'opaque') cache.put(request, response.clone()); return response; });
        if (hit) { fresh.catch(function () {}); return hit; }
        return fresh;
      });
    }));
    return;
  }
  if (url.origin !== self.location.origin || url.href.indexOf(BASE) !== 0) return;
  if (request.mode === 'navigate') {
    event.respondWith(fromCache(new Request(BASE + 'index.html'), BASE + 'index.html').catch(function () { return fetch(request); }));
    return;
  }
  event.respondWith(fromCache(request).catch(function () { return fetch(request); }));
});

self.addEventListener('push', function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { notification: { title: 'Unflagged', body: event.data ? event.data.text() : '' } }; }
  var n = data.notification || data;
  var extra = n.data || {};
  // A finished sync clears the code notification still sitting on the phone (same tag): close it, show nothing.
  if (extra.clearTag) {
    var clearJobs = [self.registration.getNotifications({ tag: String(extra.clearTag) }).then(function (list) { list.forEach(function (x) { try { x.close(); } catch (e) {} }); }).catch(function () {})];
    var clearBadge = Number(n.app_badge);
    if (self.navigator && self.navigator.setAppBadge && !isNaN(clearBadge)) clearJobs.push((clearBadge > 0 ? self.navigator.setAppBadge(clearBadge) : self.navigator.clearAppBadge()).catch(function () {}));
    event.waitUntil(Promise.all(clearJobs));
    return;
  }
  var urgent = Boolean(extra.urgent || n.require_interaction);
  var options = {
    body: String(n.body || ''),
    tag: n.tag || undefined,
    renotify: Boolean(n.tag),
    requireInteraction: urgent,
    silent: false,
    lang: n.lang || 'ar',
    dir: n.dir || 'rtl',
    icon: BASE + 'icon-192.png',
    badge: BASE + 'badge-72.png',
    vibrate: urgent ? [400, 120, 400, 120, 400] : [200, 100, 200],
    data: { navigate: n.navigate || '', open: extra.open || null }
  };
  var jobs = [self.registration.showNotification(String(n.title || 'Unflagged Operation'), options)];
  var badge = Number(n.app_badge);
  if (self.navigator && self.navigator.setAppBadge && !isNaN(badge)) {
    jobs.push((badge > 0 ? self.navigator.setAppBadge(badge) : self.navigator.clearAppBadge()).catch(function () {}));
  }
  event.waitUntil(Promise.all(jobs));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var data = event.notification.data || {};
  var open = data.open || null;
  var navigate = typeof data.navigate === 'string' && data.navigate.indexOf(BASE) === 0 ? data.navigate : '';
  var target = navigate || (BASE + (open && open.tab ? '?open=' + encodeURIComponent(JSON.stringify(open)) : ''));
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var client = list[i];
      if (client.url.indexOf(BASE) === 0 && 'focus' in client) {
        client.postMessage({ uo: 'open', target: open });
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  }));
});

self.addEventListener('pushsubscriptionchange', function (event) {
  var old = event.oldSubscription;
  event.waitUntil((function () {
    var next = event.newSubscription
      ? Promise.resolve(event.newSubscription)
      : self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: old && old.options ? old.options.applicationServerKey : undefined });
    return next.then(function (sub) {
      if (!old || !sub) return;
      var execUrl = String(EXEC || '').split('?')[0];
      if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(execUrl)) return;
      return fetch(execUrl, {
        method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ requests: [{ method: 'POST', path: '/api/push/rotate', body: { oldEndpoint: old.endpoint, subscription: sub.toJSON() } }] })
      });
    }).catch(function () {});
  })());
});
