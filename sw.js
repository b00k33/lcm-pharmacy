// LCM - Linh Chinese Medicine service worker -- installability + offline-read app shell.
// Hand-edited (no build step touches this file); bump CACHE_VERSION on any
// meaningful change so a fresh deploy evicts the old cache. Modelled on
// book33-app-redesign's sw.js (same project family, same GitHub Pages
// project-subpath deployment shape -- relative paths throughout), with one
// deliberate difference: no unconditional self.skipWaiting() on install.
//
// Her explicit ask (2026-08-16): a new version must NEVER activate itself.
// This app already has a hard rule against silent mid-session swaps (see
// phDoControlledUpdate() in the app itself -- the "gold Update button" that
// saves, pushes to the cloud and downloads a backup before anything
// changes). A waiting service worker sits untouched until that same button
// tells it to go, via postMessage({type:"SKIP_WAITING"}) -- see the
// "message" listener below and phDoControlledUpdate's STEP 4.
var CACHE_VERSION = "lcm-20261231-182600";
// the CDN libraries live in a cache of their own that no update sweeps: an update installed on a poor line must not leave
// the app without its sign-in library
var LIB_CACHE = "lcm-lib";
function isLib(url) { return url.indexOf("https://cdn.jsdelivr.net/") === 0; }

var SHELL = ["./", "./index.html", "./manifest.json", "./dx-names.json?d=20261130", "./icons/icon-192-v2.png", "./icons/icon-512-v2.png", "./icons/apple-touch-icon-v2.png", "./icons/favicon-32-v2.png", "./icons/favicon-32-light-v2.png",
  // her 2026-10-30 "i want it to operate without internet including opening": the sign-in library and the PDF reader are kept
  // with the app, so a new build works offline from its first open (the PDF worker used to arrive only when a PDF was read).
  // The photo-text reader (tesseract, ~15 MB with its language data) stays online-only.
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.7.76/build/pdf.min.mjs",
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.7.76/build/pdf.worker.min.mjs"];

// The laptop copy (localhost) serves the app as two files: the page and its program, app.<hash>.js. They are kept as a pair (2026-12-22:
// Windows restarted, the app opened before its local helper was up, and the stored page had no program to run). The program is
// stored first and the page only after it, so a stored page can always run; the program of an earlier page then goes.
// The website's page carries its program inside it: nothing changes there.
var LAPTOP = self.location.hostname === "localhost";
function keepPage(c, key, res) {
  if (!LAPTOP || key !== "./") return c.put(key, res);
  return res.clone().text().then(function (t) {
    var m = /<script src="(app\.[0-9a-f]{12}\.js)">/.exec(t);
    if (!m) return c.put(key, res);
    return c.match("./" + m[1]).then(function (have) {
      return have || fetch("./" + m[1]).then(function (r) { if (!r.ok) throw new Error("no program"); return c.put("./" + m[1], r); });
    }).then(function () { return c.put(key, res); }).then(function () { return c.keys(); }).then(function (ks) {
      return Promise.all(ks.filter(function (r) { return /\/app\.[0-9a-f]{12}\.js$/.test(r.url) && r.url.indexOf(m[1]) < 0; }).map(function (r) { return c.delete(r); }));
    });
  });
}

self.addEventListener("install", function (e) {
  e.waitUntil(
    Promise.all([caches.open(CACHE_VERSION), caches.open(LIB_CACHE)]).then(function (cs) {
      // a failed library download leaves the copy already held in LIB_CACHE as it was
      return Promise.all(SHELL.map(function (u) {
        if (LAPTOP && u === "./") return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return keepPage(cs[0], u, r); }).catch(function () {});
        return cs[isLib(u) ? 1 : 0].add(u).catch(function () {});
      }));
    })
    // deliberately NOT calling self.skipWaiting() here -- see header comment
  );
});

// before an old version's cache goes: any library it holds that LIB_CACHE lacks is moved across
function keepLibs(olds) {
  return caches.open(LIB_CACHE).then(function (lib) {
    return Promise.all(SHELL.filter(isLib).map(function (u) {
      return lib.match(u).then(function (have) {
        if (have) return;
        return olds.reduce(function (p, name) {
          return p.then(function (found) { return found || caches.open(name).then(function (c) { return c.match(u); }); });
        }, Promise.resolve(null)).then(function (res) { if (res) return lib.put(u, res); });
      });
    }));
  });
}

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      // Only LCM's own old caches ("lcm-..."): every app on b00k33.github.io shares one Cache Storage,
      // and sweeping all of it wiped C22's "b33-" and C7's "c7-" caches (found 2026-10-25).
      var olds = keys.filter(function (k) { return k.indexOf("lcm-") === 0 && k !== CACHE_VERSION && k !== LIB_CACHE; });
      return keepLibs(olds).then(function () {
        return Promise.all(olds.map(function (name) { return caches.delete(name); }));
      }, function () {});   // not moved: the old caches stay (the page is still read from this version's cache first)
    }).then(function () { return self.clients.claim(); })
  );
});

// The ONLY thing that can flip a waiting worker into activating -- fired by
// phDoControlledUpdate() after save + cloud push + backup download all
// succeed, right before its own reload. No other code path calls this.
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

// Her after-meal check-in (2026-10-27, food-checkin-mock-2026-10-27.html): a tap on the phone's "How did Break Fast sit?" opens
// that meal's card in LCM -- the LCM window already open is told which meal (only LCM's own: the origin is shared with C22 and
// C7), else LCM opens with the meal in its address (#rxck=<day>|<meal>), which the app reads once and clears.
// Her trip program's night-before reminder (2026-10-30) goes the same way with its session (#trip=<trip>|plan|<day>|<row>).
self.addEventListener("notificationclick", function (e) {
  var data = (e.notification && e.notification.data) || {}, key = data.rxck, trip = data.trip;
  e.notification.close();
  if (!key && !trip) return;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (c.url.indexOf(self.registration.scope) === 0 && /\/(index\.html)?([?#]|$)/.test(c.url) && "focus" in c) { c.postMessage(key ? { type: "RXCK_OPEN", key: key } : { type: "TRIP_OPEN", key: trip }); return c.focus(); }
    }
    return self.clients.openWindow("./index.html#" + (key ? "rxck=" + encodeURIComponent(key) : "trip=" + encodeURIComponent(trip)));
  }));
});

// A hung connection (flaky clinic wifi, captive portal) must never leave a
// navigation pending forever -- race the network against a timer and fall
// back to the cached shell either way.
//
// 12s, not the 4s this used to be. Found live 2026-09-09 on her work phone
// (BlackBerry Key2, Android 8.1, Chrome 138): the app is 920 KB gzipped over
// the wire, which is ~4-5s on clinic 4G before you count DNS and TLS. So the
// race lost on nearly every open and she was handed the cached shell every
// time -- a build from before 7 Sep, which then stopped part-way through
// starting because it was reading data newer builds had written. Blank page,
// no message, for days.
//
// The short timer bought nothing: a genuinely OFFLINE fetch REJECTS
// immediately, it never sits out the timer, so this number only ever
// punishes a slow-but-working connection. 12s is still short enough that a
// captive portal doesn't hang her.
var NAV_TIMEOUT_MS = 12000;
function timeoutFetch(req, ms) {
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(new Error("sw-timeout")); }, ms);
    fetch(req).then(function (r) { clearTimeout(t); resolve(r); }, function (e) { clearTimeout(t); reject(e); });
  });
}

// Her hard requirement: the Supabase sync layer must always hit the real
// network, no matter what -- never served from cache, never intercepted.
// Matches both the baked-in default project and any custom URL she enters
// (sync.js validates every custom URL against this same *.supabase.co
// shape). Returning without calling respondWith() lets the browser handle
// the request completely normally, as if this worker didn't exist.
function isSupabase(url) {
  try { return /(^|\.)supabase\.co$/.test(new URL(url).hostname); } catch (e) { return false; }
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  if (isSupabase(req.url)) return;
  // The page's update check (phUpdateCheck, "?probe=1") goes straight to the
  // network the browser's own way: never answered from this cache, never
  // stored in it. The cache-first branch below used to keep a 7-10 MB copy
  // of the page for every check (found 2026-10-26).
  if (/[?&]probe=/.test(req.url)) return;
  // The film (Guide > Eggs, 2026-11-04): 39 MB a file, asked for in pieces by the video player. Straight to the network the
  // browser's own way, never stored: every app on this origin shares one storage quota.
  if (/\.mp4(\?|$)/.test(req.url)) return;

  // The weather (2026-12-30): its address never changes, so cache-first would answer it with the first forecast until the next
  // version. Network first; the last good one only when there is no line.
  if (req.url.indexOf("https://api.open-meteo.com/") === 0) {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE_VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req); }));
    return;
  }

  // Navigations (the app HTML itself): network-first, always -- an update
  // must be visible the moment it's live, never masked by a stale cached
  // copy while online. Cache is a pure offline fallback, refreshed
  // opportunistically whenever the network does succeed.
  // The cache mode is required here, not optional -- plain fetch(req) is
  // still subject to the BROWSER's ordinary HTTP cache (GitHub Pages serves
  // this file with Cache-Control: max-age=600), so "network-first" alone
  // could still silently hand back a same-origin disk-cached response up to
  // 10 minutes stale even though the server already has the update. Found
  // live (2026-08-19): a real fix was deployed and confirmed on the server,
  // but a plain reload kept showing the old, broken page for several
  // minutes because of exactly this gap.
  // "no-cache", not "no-store" (2026-10-26): both ask the server every time,
  // but "no-store" also threw the answer away, so every open downloaded the
  // whole 1.8 MB page; "no-cache" lets an unchanged page come back as a 304
  // with no body (checked on GitHub Pages: ETag + 304).
  // Each page is kept under its own key: the app (any query) as "./", others
  // (chart.html, intake.html) as their own path, so opening one of them can
  // no longer overwrite the app's offline copy.
  if (req.mode === "navigate") {
    var navPath = new URL(req.url).pathname;
    var navKey = /\/(index\.html)?$/.test(navPath) ? "./" : navPath;
    var freshReq = new Request(req, { cache: "no-cache" });
    e.respondWith(
      timeoutFetch(freshReq, NAV_TIMEOUT_MS).then(function (res) {
        // clone BEFORE returning: once the response is handed to the browser
        // its body is used up, and a clone taken later throws
        var copy = res.clone();
        if (res.ok) {
          var kept = caches.open(CACHE_VERSION).then(function (c) { return keepPage(c, navKey, copy); }).catch(function () {});
          try { e.waitUntil(kept); } catch (err) { /* event already settled */ }   // the worker stays up until the copy is whole
        }
        return res;
      }).catch(function () {
        // She is being served the OLD copy for this one open. Keep pulling the
        // new one in the background with no timer on it at all, so the next
        // open is current even if every single open loses the race. Without
        // this, the cache is only ever refreshed by a win, and a phone on a
        // permanently slow connection can never climb off an old build --
        // exactly how her Key2 got stuck (see NAV_TIMEOUT_MS above).
        try {
          e.waitUntil(
            fetch(new Request(req, { cache: "no-cache" })).then(function (res) {
              if (res && res.ok) {
                return caches.open(CACHE_VERSION).then(function (c) { return keepPage(c, navKey, res.clone()); });
              }
            }).catch(function () {})
          );
        } catch (err) { /* event already settled -- never let this break the load */ }
        // this version's page first: caches.match alone searches oldest first, so a kept old cache would win with an old build
        return caches.open(CACHE_VERSION).then(function (cur) { return cur.match(navKey); }).then(function (c) { return c || caches.match(navKey); }).then(function (c) { return c || caches.match(req); }).then(function (c) { return c || caches.match("./"); });
      })
    );
    return;
  }

  // Everything else (icons, manifest, the jsdelivr Supabase-JS script,
  // Google Fonts): cache-first, so a repeat offline load still has them --
  // opaque cross-origin responses are cached too (status is always 0 for
  // those, so status===200 alone would skip them).
  e.respondWith(
    caches.match(req).then(function (cached) {
      return cached || fetch(req).then(function (res) {
        if (res && (res.status === 200 || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(isLib(req.url) ? LIB_CACHE : CACHE_VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return cached || caches.match(req, { ignoreSearch: true });
      });
    })
  );
});
