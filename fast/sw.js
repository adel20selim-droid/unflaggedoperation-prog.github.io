// Fast page helper, version 076a8b5775b4. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "076a8b5775b4";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-B6bhK3bS.js","assets/AppDialogHost-DQk8VcKe.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-B0Wojm5X.js","assets/BackupView-BdV7mNV8.js","assets/BranchesView-DVpimaD8.js","assets/BulkBar-DiSybyM1.js","assets/CashierView-CajZDC1H.js","assets/CatalogReorder-BI5UVmKF.js","assets/ChangePasswordModal-G7rZsrVZ.js","assets/ChatPanel-Bm0FKHJ5.js","assets/CommentThread-C_Oh0Grd.js","assets/CompensationView-D3KE55LE.js","assets/DashArt-Bu0REw6V.js","assets/DateField-4TT3sWvw.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-DtdZVzGH.js","assets/EmptyState-JBdTPWV_.js","assets/ExpensesView-C8XvEZBH.js","assets/FileButton-DURk-pLL.js","assets/FollowupCenterView-Bez_-yIM.js","assets/GuestApproval-C9FygxHH.js","assets/HelpVideoButton-BFohrKq0.js","assets/ImportDialog-DXWin91V.js","assets/ImportView-zi0mAk86.js","assets/InventoryView-BYrb2YMH.js","assets/ListHeader-D1bk5jJQ.js","assets/LoginModal-BkIMlPJ8.js","assets/OpeningBalancesView-C3_jDigZ.js","assets/OperationsRegisterView-292ZVb5g.js","assets/Paging-CiI46KCm.js","assets/ProductLabel-g6QoWJt0.js","assets/ProductManagementView-CmginEwH.js","assets/ProductSelect-C2nJWjHn.js","assets/PushSetup-Xuvfgsmd.js","assets/ReceivingView-nsgY7l8f.js","assets/RecipesView-BnrDhgai.js","assets/RecordEdit-mQoXhqlC.js","assets/RecordPdfButtons-Cbd-v-vD.js","assets/ReportEmailModal-2z_C3t-l.js","assets/ReportsView-B3DFJo_y.js","assets/ReturnsView-IORTm22i.js","assets/SalesView-D82ElOCa.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-CCRvjB5f.js","assets/StockBalancesView-CYM8gtsi.js","assets/StockCompareView-BLEkIFxJ.js","assets/StockMovementsView-CKZYCC6G.js","assets/SupplierPicker-DDo0uZ_6.js","assets/SupplierReturnsView-CbiQVmXj.js","assets/SuppliersView-VRl7PUMc.js","assets/TasksView-sTbLbK2W.js","assets/UserManagementView-i7IGquox.js","assets/UserSignals-DHj9vzBh.js","assets/WarehouseView-CIuyDYLX.js","assets/WasteView-D-z0FdTA.js","assets/app-1yn8Mlgl.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calculations-BuZuc6kK.js","assets/calendar-BzvoHWox.js","assets/carton-ClHHrdET.js","assets/catalogOrder-CBV7tlZG.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countResult-DfmLauvr.js","assets/countSchedule-BxCokGjP.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/cupProduct-DZrsVaYK.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/excelExport-OAnp7clI.js","assets/expenses-CAmUee9M.webp","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-CZtgdz4C.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-MOYKFioG.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-CIYaOFvV.css","assets/nameKeys-BLtT-AL_.js","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-DwI_KbAM.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-Cc3D-8cd.js","assets/preload-helper-khBccGFq.js","assets/productFlags-BMaRjcDU.js","assets/productName-t2wjJ7Cd.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-BL04enxT.js","assets/reportColumns-BzxXvh1a.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-tC_XeiTZ.js","assets/sheetKeyboard-y3wYc6Fs.js","assets/shortProductName-ClZXkGbD.js","assets/staff-drinks-BGCunNyj.webp","assets/staffDrinkPeople-7YlSPRMi.js","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-D7xV_mtT.js","assets/translations-CJ13IUZp.js","assets/translations.en-Ctlqyvri.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-DNlY1mAm.js","assets/usePagedList-ClmPlQCy.js","assets/user-B1-5BzMK.js","assets/warehouse-0PYDzguI.webp","assets/waste-DRO1UXWb.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-1yn8Mlgl.js";
var BASE = new URL('./', self.location).href;
var EXEC = "https://script.google.com/macros/s/AKfycbwXy_VdSW-uutlmDP4xoqZoN8p2ZzSxPBFVphf9C6hNzl-p4NGHoCmL2jYBz7HcztfBGg/exec";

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
      // Timestamp lets activate keep the previous build's cache while an older tab is still open.
      return cache.put(new Request(BASE + '__uo_installed__', { cache: 'reload' }), new Response(String(Date.now())));
    });
  }).then(function () {
    // The very first install has no older page to disturb.
    if (!self.registration.active) return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    var mine = keys.filter(function (k) { return k.indexOf('uo-fast-') === 0 && k !== FONTS; });
    return Promise.all(mine.map(function (k) {
      return caches.open(k).then(function (c) { return c.match(BASE + '__uo_installed__'); }).then(function (hit) {
        return hit ? hit.text().then(function (t) { return { key: k, at: Number(t) || 0 }; }) : { key: k, at: 0 };
      });
    }));
  }).then(function (entries) {
    entries.sort(function (a, b) { return b.at - a.at; });
    // Keep this version and the previous one: a tab still on the old build keeps its own files.
    return Promise.all(entries.slice(2).map(function (e) { return caches.delete(e.key); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (event) {
  var data = event.data;
  if (!data) return;
  if (data.type === 'skip-waiting') self.skipWaiting();
  else if (data.type === 'version-query' && event.source) {
    event.source.postMessage({ uo: 'sw-version', id: data.id, version: VERSION, entry: ENTRY, cache: CACHE });
  }
});

function fromCache(request, key) {
  return caches.keys().then(function (keys) {
    var order = [CACHE].concat(keys.filter(function (k) { return k.indexOf('uo-fast-') === 0 && k !== CACHE && k !== FONTS; }));
    return order.reduce(function (chain, name) {
      return chain.then(function (hit) {
        if (hit) return hit;
        return caches.open(name).then(function (cache) { return cache.match(key || request, { ignoreSearch: true }); });
      });
    }, Promise.resolve(null));
  }).then(function (hit) {
    if (hit) return hit;
    // Missing (another page of this site may have cleared the caches): fetch it and keep it again.
    return fetch(request).then(function (response) {
      if (response.ok) caches.open(CACHE).then(function (cache) { return cache.put(key || request, response.clone()); });
      return response;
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
