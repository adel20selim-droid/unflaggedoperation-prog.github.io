// Fast page helper, version updatebanner1. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "updatebanner1";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-DZLRX1Wl.js","assets/AppDialogHost-CbX_8LBe.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-jjFQ69as.js","assets/BackupView-V1DEgWy9.js","assets/BranchesView-DFuaoIlC.js","assets/BulkBar-Bxzl11nS.js","assets/CashierView-D5Uz50DA.js","assets/CatalogReorder-Bf1rwk75.js","assets/ChangePasswordModal-mkC7Q6Bo.js","assets/ChatPanel-BxO6gFmd.js","assets/CommentThread-Db1fWoBF.js","assets/CompensationView-9A244H8j.js","assets/DashArt-Bu0REw6V.js","assets/DateField-BW2jZZn-.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-CuG2GZo_.js","assets/EmptyState-DApzby01.js","assets/ExpensesView-DDRhHrbN.js","assets/FileButton-BRW3aNT9.js","assets/FollowupCenterView-CP9FeE1F.js","assets/GuestApproval-C9NR_GyD.js","assets/HelpVideoButton-DNcSIJXA.js","assets/ImportDialog-BUePjQIX.js","assets/ImportView-COfTl6nt.js","assets/InventoryView-BGMXqBMG.js","assets/ListHeader-BFyFMv3O.js","assets/LoginModal-BZdEhYah.js","assets/OpeningBalancesView-DwlfPqlU.js","assets/OperationsRegisterView-CZymFrHv.js","assets/Paging-DoV7sbpp.js","assets/ProductLabel-B2iHWu-O.js","assets/ProductManagementView-Cef__OgZ.js","assets/ProductSelect-BRghIQL8.js","assets/PushSetup-O5bSH7Fc.js","assets/ReceivingView-7LF3rswM.js","assets/RecipesView-BPq21hI-.js","assets/RecordEdit-BYJ4Hncu.js","assets/RecordPdfButtons-D6eezx0V.js","assets/ReportEmailModal-BZeCfyzS.js","assets/ReportsView-CzlrZMOg.js","assets/ReturnsView-BaU8SOmU.js","assets/SalesView-DJaUNxRE.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-CxuvzJ1o.js","assets/StockBalancesView-loyD_FC3.js","assets/StockCompareView-WyQ5IO26.js","assets/StockMovementsView-p52iMwKm.js","assets/SupplierPicker-BdX33GjZ.js","assets/SupplierReturnsView-D-sgnujm.js","assets/SuppliersView-Djhh-pSd.js","assets/TasksView-DS13Kr-p.js","assets/UserManagementView-R9uC8JMn.js","assets/UserSignals-CWBL1CEb.js","assets/WarehouseView-DB8yqFMq.js","assets/WasteView-C5BfAwaO.js","assets/api-DGg-wvUW.js","assets/app-updatebanner1.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calendar-BzvoHWox.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countSchedule-CFt4iOXm.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/excelExport-TpVSpT6c.js","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-C4krxOOA.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-MOYKFioG.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-F3OOLbBY.css","assets/nameKeys-BLtT-AL_.js","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-BfUY6sG3.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-Cc3D-8cd.js","assets/preload-helper-khBccGFq.js","assets/productFlags-Cfv8gx8S.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-B7LRvaxU.js","assets/reportColumns-DvWorJUp.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-CHdPMUMU.js","assets/sheetKeyboard-28avzK0a.js","assets/staff-drinks-BGCunNyj.webp","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-DJeQh3Cy.js","assets/translations-BFAXHNB6.js","assets/translations.en-i5pICPgq.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-BsVafBsM.js","assets/usePagedList-BH1wx6gl.js","assets/user-B1-5BzMK.js","assets/waste-DRO1UXWb.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-updatebanner1.js";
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
    var old = keys.filter(function (k) { return k.indexOf('uo-fast-') === 0 && k !== CACHE && k !== FONTS; }); return Promise.all(old.slice(0, -1).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (event) {
  if (!event.data) return;
  if (event.data.type === 'skip-waiting') self.skipWaiting();
  if (event.data.type === 'uo-version' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: VERSION, entry: ENTRY });
  }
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
