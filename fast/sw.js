// Fast page helper, version homecards2. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "homecards2";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-S1y8LHyq.js","assets/AppDialogHost-DHnwVqTw.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-BEkMfKVk.js","assets/BackupView-YRbTHSuV.js","assets/BranchesView-CWSChV47.js","assets/BulkBar-CEMEnjLB.js","assets/CashierView-ChEy57TK.js","assets/CatalogReorder-BoKgdMiO.js","assets/ChangePasswordModal-0EeHv0HJ.js","assets/ChatPanel-e5d2e51c.js","assets/CommentThread-d9e6b626.js","assets/CompensationView-Cg6-XoOZ.js","assets/DashArt-Bu0REw6V.js","assets/DateField-BUH-NWLD.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-lMENYSDI.js","assets/EmptyState-CSJWmIEp.js","assets/ExpensesView-BoXX8p-Y.js","assets/FileButton-DysyWixy.js","assets/FollowupCenterView-Dz3H00e6.js","assets/GuestApproval-CAE50WCc.js","assets/HelpVideoButton-C8L8jx5O.js","assets/ImportDialog-DjuZf5Du.js","assets/ImportView-KClhV_4g.js","assets/InventoryView-inventory413.js","assets/ListHeader-Bsi6vYyT.js","assets/LoginModal-C5vQrrYh.js","assets/OpeningBalancesView-v5LudpeD.js","assets/OperationsRegisterView-CieikTtd.js","assets/Paging-qRxBIBzy.js","assets/ProductLabel-k0Ix-oQr.js","assets/ProductManagementView-e56a2217.js","assets/ProductSelect-mBEt-4oL.js","assets/PushSetup-D-UJvYlF.js","assets/ReceivingView-T-aaHale.js","assets/RecipesView-Bojkr7SS.js","assets/RecordEdit-DkoWSfDM.js","assets/RecordPdfButtons-BMmiSjAw.js","assets/ReportEmailModal-V-x0a0gg.js","assets/ReportsView-CDe3a2HP.js","assets/ReturnsView-EVARevrf.js","assets/SalesView-EJm2John.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-BGj3_5es.js","assets/StockBalancesView-dMKo8rVY.js","assets/StockCompareView-Bh4EpY_A.js","assets/StockMovementsView-o-Uz-D1S.js","assets/SupplierPicker-CTynm-bt.js","assets/SupplierReturnsView-hm07MXqj.js","assets/SuppliersView-9vQ055eu.js","assets/TasksView-C9F3Bud6.js","assets/UserManagementView-wasteperm3.js","assets/UserSignals-DkH7DkEY.js","assets/WarehouseView-DYLID61Y.js","assets/WasteView-wasteperm3.js","assets/api-C9nlopLP.js","assets/app-homecards2.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calendar-BzvoHWox.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countSchedule-CVOWQ6pg.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/excelExport-C9Ph_mRX.js","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-D5pQnc5v.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-MOYKFioG.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-2a7f19a3.css","assets/nameKeys-BLtT-AL_.js","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-CUmb5EHJ.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-Cc3D-8cd.js","assets/preload-helper-khBccGFq.js","assets/productFlags-Cfv8gx8S.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-BWl4jGL7.js","assets/reportColumns-U7J9-iyl.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-CHdPMUMU.js","assets/sheetKeyboard-DnIhUA8A.js","assets/staff-drinks-BGCunNyj.webp","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-DJeQh3Cy.js","assets/translations-BEOa1_PU.js","assets/translations.en-CW4sKv0r.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-BMQe_NCn.js","assets/usePagedList-Cebqlk_D.js","assets/user-B1-5BzMK.js","assets/waste-DRO1UXWb.webp","assets/warehouse-b3aebdef.webp","assets/expenses-cd645b46.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-homecards2.js";
var BASE = new URL('./', self.location).href;
var EXEC = "https://script.google.com/macros/s/AKfycbyBphFCdu9mFI5oYt-ixkIWx05nQNIR9JsNPfwhSXBGsfEkH4QsDP0PnLeQIWIgnG7c7A/exec";

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES.map(function (f) { return new Request(new URL(f, BASE).href, { cache: 'reload' }); })).then(function () {
      // GitHub's servers may still hand out the older page for a few minutes: a mixed set is never installed
      // (it is tried again at the next check).
      return Promise.all([cache.match(BASE + 'index.html'), cache.match(BASE + 'config.js'), cache.match(BASE + ENTRY)]);
    }).then(function (hits) {
      return Promise.all([hits[0].text(), hits[1].text(), hits[2] ? hits[2].text() : '']);
    }).then(function (texts) {
      if (texts[0].indexOf(ENTRY) < 0 || texts[1].indexOf(VERSION) < 0 || texts[2].indexOf('homecards2') < 0) {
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
    // Only the app's own page can take the tap there. The «closed» page would swallow it, so with only that
    // one left a window is opened.
    for (var i = 0; i < list.length; i++) {
      var client = list[i];
      var at = client.url.split('#')[0].split('?')[0];
      if ((at === BASE || at === BASE + 'index.html') && 'focus' in client) {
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
