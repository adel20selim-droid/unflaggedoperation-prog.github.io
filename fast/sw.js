// Fast page helper, version 818cd2a70b1c. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "818cd2a70b1c";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-YDccU59I.js","assets/AppDialogHost-DVm8so0X.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-CTBthGAr.js","assets/BackupView-QUmUrg8d.js","assets/BranchesView-C1-xfbel.js","assets/BulkBar-AeISSrR_.js","assets/CashierView-8mE_UJiJ.js","assets/CatalogReorder-BFt4doNw.js","assets/ChangePasswordModal-CKeiFtDS.js","assets/ChatPanel-D9Tkrtvc.js","assets/CommentThread-D1NDwbkR.js","assets/CompensationView-DZl-uGMc.js","assets/DashArt-Bu0REw6V.js","assets/DateField-DX1yEEii.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-z7QYw8YR.js","assets/EmptyState-CbLmVCjm.js","assets/ExpensesView-DDPl-0tf.js","assets/FileButton-B_A02qPj.js","assets/FollowupCenterView-Cp0g1q2m.js","assets/GuestApproval-C2-0GKqb.js","assets/HelpVideoButton-2k5qs6BC.js","assets/ImportDialog-KuCnWRU4.js","assets/ImportView-vBJsqQT3.js","assets/InventoryView-9_jmhRBi.js","assets/ListHeader-86MJG1ec.js","assets/LoginModal-BMUtuGN0.js","assets/OpeningBalancesView-BUGw2JAX.js","assets/OperationsRegisterView-mcw8t_z0.js","assets/Paging-CxdtlICO.js","assets/ProductLabel-C2VzQBDB.js","assets/ProductManagementView-B8XjbdWI.js","assets/ProductSelect-BqSARKCv.js","assets/PushSetup-CGxvknu7.js","assets/ReceivingView-DvgWRqMG.js","assets/RecipesView-Rykpyf64.js","assets/RecordEdit-CjVvzaOz.js","assets/RecordPdfButtons-CFx-brKl.js","assets/ReportEmailModal-Cz6hq8Z5.js","assets/ReportsView-CxgiVMzd.js","assets/ReturnsView-B5w0pfC_.js","assets/SalesView-DhkQSswE.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-CgWt_UIw.js","assets/StockBalancesView-Dm3KdgWx.js","assets/StockCompareView-CvJpa2xv.js","assets/StockMovementsView-DdVFlBoT.js","assets/SupplierPicker-D5OYeT33.js","assets/SupplierReturnsView-DuI7DS8M.js","assets/SuppliersView-CUPfSM-Q.js","assets/TasksView-BWD-ECoH.js","assets/UserManagementView-tQkMk-Q9.js","assets/WarehouseView-Ci-TyqFz.js","assets/WasteView-BYpfinFu.js","assets/api-BziXPNMl.js","assets/app-CpVHTxrU.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calendar-BzvoHWox.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countSchedule-CUu05QNC.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/excelExport-DAw3BKCJ.js","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-B8yA38pO.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-MOYKFioG.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-DkMTQeDP.css","assets/nameKeys-BLtT-AL_.js","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-CAe7doJs.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-Cc3D-8cd.js","assets/preload-helper-khBccGFq.js","assets/productFlags-Cfv8gx8S.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-Cjsm9m-Z.js","assets/reportColumns-RMFQTdsC.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-CHdPMUMU.js","assets/sheetKeyboard-D9yYPbWW.js","assets/staff-drinks-BGCunNyj.webp","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-DJeQh3Cy.js","assets/translations-DFLe6_x2.js","assets/translations.en-BvmOjrkl.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-CY-DlIv0.js","assets/usePagedList-HNGQ60VC.js","assets/user-B1-5BzMK.js","assets/waste-DRO1UXWb.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-CpVHTxrU.js";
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
