// Fast page helper, version 3b9bfec4a7b4. Built by apps-script/build-fast.mjs: do not edit by hand.
'use strict';
var VERSION = "3b9bfec4a7b4";
var CACHE = 'uo-fast-' + VERSION;
var FONTS = 'uo-fast-fonts';
var FILES = ["apple-touch-icon.png","assets/AlertsView-CevtrQK9.js","assets/AppDialogHost-CcT19shF.js","assets/ApproveButton-CWJCownM.js","assets/AuditLogView-fL35EFhE.js","assets/BackupView-DTApybCf.js","assets/BranchesView-Dn5_JF44.js","assets/BulkBar-DELrSLqI.js","assets/CashierView-Dt77Jsba.js","assets/CatalogReorder-BCBej5n7.js","assets/ChangePasswordModal-DoL2Ut0B.js","assets/ChatPanel-BpYd_zmE.js","assets/CommentThread-BlD7qLUq.js","assets/CompensationView-BI-Yuade.js","assets/DashArt-Bu0REw6V.js","assets/DateField-Q120AZnX.js","assets/DecimalInput-8KszWuhA.js","assets/EmployeeDrinksView-BHFImyNn.js","assets/EmptyState-qRgsbxzR.js","assets/ExpensesView-Df3meKJO.js","assets/FileButton-D8cBQXXK.js","assets/FollowupCenterView-Bk4sHJI3.js","assets/GuestApproval-DLfqV1Wo.js","assets/HelpVideoButton-BrGSh5rj.js","assets/ImportDialog-ByoRFLPh.js","assets/ImportView-BYzWFoWB.js","assets/InventoryView-BJqYCYJX.js","assets/ListHeader-CRMzjpbl.js","assets/LoginModal-J9F3uzli.js","assets/OpeningBalancesView-BIVKRcKP.js","assets/OperationsRegisterView-Btf1xd4r.js","assets/Paging-Dyi15bn9.js","assets/ProductLabel-B1VKFbye.js","assets/ProductManagementView-hcwnt_gN.js","assets/ProductSelect-CdlKdEYp.js","assets/PushSetup-_w7gBRfa.js","assets/ReceivingView-BQqy-Szn.js","assets/RecipesView-C5yiewgL.js","assets/RecordEdit-D-BeuCDv.js","assets/RecordPdfButtons-wRy1nScC.js","assets/ReportEmailModal-Cp2-bOdi.js","assets/ReportsView-Cz6M-6Ph.js","assets/ReturnsView-ebZ__GPb.js","assets/SalesView-SuM92hzF.js","assets/SkeletonCards-bHuL1SOz.js","assets/StatusBadge-BwtQ4rv6.js","assets/StockBalancesView-B0JUhtie.js","assets/StockCompareView-Bjf6Nmb5.js","assets/StockMovementsView-DIJ0OEBi.js","assets/SupplierPicker-DrthPkeJ.js","assets/SupplierReturnsView-D-ddhM4s.js","assets/SuppliersView-UrhvwHwx.js","assets/TasksView-CB5ipWQM.js","assets/UserManagementView-CbAADiBn.js","assets/UserSignals-QFItrrXJ.js","assets/WarehouseView-BmOdTw8D.js","assets/WasteView-CxevHSsF.js","assets/app-BIGjjKvQ.js","assets/arrow-right-CpicuRFJ.js","assets/browser-BZ2GMBKG.js","assets/browser-DBhiw48S.js","assets/browser-DeYFx1Eg.js","assets/calendar-BzvoHWox.js","assets/carton-BgFhPdsp.js","assets/catalogOrder-Bjmy0spz.js","assets/categoryIdentity-Bv71eFqG.js","assets/check-D_ZF6_nm.js","assets/clipboard-list-BXg87JyW.js","assets/clock-cWJar-R-.js","assets/closing-DkGDEfE8.webp","assets/compensation-DiF7cTqi.webp","assets/copy-Dog9_FXb.js","assets/countResult-Ds2_Zi_S.js","assets/countSchedule-FoRyA4LB.js","assets/createLucideIcon-D2DMcTYK.js","assets/csv-CTc_JGAM.js","assets/cupProduct-DZrsVaYK.js","assets/digits-Doe289lb.js","assets/documentScanner-tO3WAkOb.js","assets/entryUnits-BD31Zf0L.js","assets/excelExport-CfjUPWCV.js","assets/expenses-CAmUee9M.webp","assets/file-up-DlcD8n2e.js","assets/folder-open-BUcRQnMv.js","assets/formDraft-DIaz9TWv.js","assets/history-B2ssw3Kk.js","assets/html2canvas-Bw0OShmD.js","assets/importFile-B2_X2x9x.js","assets/itemPicker-DMMbWl-w.js","assets/jspdf.es.min-Y2Tk1iJi.js","assets/jsx-runtime-C3cWAN_r.js","assets/lock-Cb9e04Yf.js","assets/main-DYFT7bUH.css","assets/pdf-extras-Gxv9UHE7.js","assets/pdfGenerator-J62WZdt9.js","assets/pencil-IKXac5gK.js","assets/photoCapture-Bhq6XuZg.js","assets/plus-Dsp93nKd.js","assets/polish-Cc3D-8cd.js","assets/preload-helper-khBccGFq.js","assets/productFlags-DXVe1Sug.js","assets/productName-DrB3Njwx.js","assets/receiving-DdtuXLdZ.webp","assets/recordPdf-DGarFt-P.js","assets/reportColumns-CGKqkuKa.js","assets/returns-BQ8fC9gG.webp","assets/rolldown-runtime-XKyaHtl9.js","assets/rotate-ccw-Bztz8V6P.js","assets/search-Du4OTZ05.js","assets/sellable-B26eXrbk.js","assets/sheetKeyboard-DOB3V18_.js","assets/shortProductName-DMoa1344.js","assets/staff-drinks-BGCunNyj.webp","assets/staffDrinkPeople-BgWIAPQI.js","assets/stamp-Du04lpzs.js","assets/stock-B5bDlSVZ.webp","assets/stockLabels-Bw6OSQI5.js","assets/stocktake-BAvhEYOZ.webp","assets/tiles-D7xV_mtT.js","assets/translations-1cSKHI4_.js","assets/translations.en-DyON_hLy.js","assets/triangle-alert-CiEe1D_C.js","assets/upload-DGWUq8-z.js","assets/uploadFiles-BoVzdgGL.js","assets/useBackLayer-B1d23C8w.js","assets/usePagedList-Cdbl6xz2.js","assets/user-B1-5BzMK.js","assets/warehouse-0PYDzguI.webp","assets/warehouseUnits-DzurgyjW.js","assets/waste-DRO1UXWb.webp","badge-72.png","exited.html","exited.js","favicon-32.png","favicon.svg","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","manifest.webmanifest","config.js"];
var ENTRY = "assets/app-BIGjjKvQ.js";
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
