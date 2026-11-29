// Crawler SEO untuk dijalankan di konsol browser (DevTools) saat membuka
// https://arthalabs.id/robots.txt. Same-origin, hanya GET, konkurensi 4,
// jeda 120 ms. Merayapi sitemap.xml + seluruh tautan internal (BFS) dan
// menyimpan hasil di window.__crawl (pages, inlinks, queryLinks).
// Dipakai audit 29 Nov 2026 (docs/seo/INDEXING-AUDIT-2026-11-29.md).
// Untuk pemeriksaan rutin, gunakan `npm run seo:crawl` (kode status redirect asli + CSV).
(() => {
  const ORIGIN = location.origin;
  const CONCURRENCY = 4;
  const DELAY_MS = 120;
  const state = (window.__crawl = {
    started: Date.now(), done: false, queue: [], seen: new Set(), pages: new Map(),
    inlinks: new Map(), queryLinks: new Map(), errors: [], fetched: 0,
  });
  const norm = (href) => {
    try {
      const u = new URL(href, ORIGIN);
      if (u.origin !== ORIGIN) return null;
      u.hash = "";
      return u;
    } catch { return null; }
  };
  const isAsset = (p) => /\.(png|jpe?g|webp|svg|gif|ico|pdf|json|xml|txt|webmanifest|css|js)$/i.test(p) || p.startsWith("/_next/");
  const enqueue = (path) => { if (!state.seen.has(path)) { state.seen.add(path); state.queue.push(path); } };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function crawlOne(path) {
    const rec = { path };
    try {
      const res = await fetch(path, { redirect: "follow", credentials: "omit", cache: "no-store" });
      rec.status = res.status;
      rec.redirected = res.redirected;
      rec.finalPath = new URL(res.url).pathname + new URL(res.url).search;
      rec.xRobots = res.headers.get("x-robots-tag") || "";
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("text/html")) { rec.type = ct; state.pages.set(path, rec); return; }
      const html = await res.text();
      rec.bytes = html.length;
      const doc = new DOMParser().parseFromString(html, "text/html");
      const canon = [...doc.querySelectorAll('link[rel="canonical"]')].map((l) => l.getAttribute("href"));
      rec.canonicals = canon;
      rec.robots = [...doc.querySelectorAll('meta[name="robots"],meta[name="googlebot"]')].map((m) => m.getAttribute("content")).join(" | ");
      rec.title = doc.title || "";
      rec.desc = doc.querySelector('meta[name="description"]')?.getAttribute("content") || "";
      rec.ogUrl = doc.querySelector('meta[property="og:url"]')?.getAttribute("content") || "";
      rec.h1 = doc.querySelectorAll("h1").length;
      rec.h1Text = (doc.querySelector("h1")?.textContent || "").trim().slice(0, 120);
      rec.textLen = (doc.querySelector("main")?.textContent || "").replace(/\s+/g, " ").length;
      const ld = [...doc.querySelectorAll('script[type="application/ld+json"]')];
      rec.ldTypes = []; rec.ldErrors = 0;
      ld.forEach((s) => { try { const j = JSON.parse(s.textContent); rec.ldTypes.push(j["@type"]); } catch { rec.ldErrors++; } });
      rec.imgs = [...doc.querySelectorAll("main img")].map((i) => i.getAttribute("src")).filter(Boolean).length;
      const links = new Set();
      doc.querySelectorAll("a[href]").forEach((a) => {
        const u = norm(a.getAttribute("href"));
        if (!u || isAsset(u.pathname)) return;
        if (u.search) {
          const key = u.pathname + u.search;
          const q = state.queryLinks.get(key) || { count: 0, nofollow: 0, from: path };
          q.count++; if ((a.getAttribute("rel") || "").includes("nofollow")) q.nofollow++;
          state.queryLinks.set(key, q);
          return;
        }
        links.add(u.pathname);
      });
      rec.outlinks = links.size;
      links.forEach((p) => {
        if (p === path) return;
        state.inlinks.set(p, (state.inlinks.get(p) || 0) + 1);
        enqueue(p);
      });
    } catch (e) { rec.status = 0; rec.error = String(e); state.errors.push(path); }
    state.pages.set(path, rec);
  }

  async function worker() {
    while (state.queue.length) {
      const path = state.queue.shift();
      await crawlOne(path);
      state.fetched++;
      await sleep(DELAY_MS);
    }
  }

  state.run = (async () => {
    const sm = await (await fetch("/sitemap.xml", { cache: "no-store" })).text();
    state.sitemap = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
      const u = new URL(m[1]); return u.pathname === "" ? "/" : u.pathname;
    });
    state.sitemapRaw = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    enqueue("/");
    state.sitemap.forEach(enqueue);
    // Kadang worker selesai sebelum antrean baru terisi: ulangi sampai kosong.
    while (state.queue.length) await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    state.done = true;
    state.finished = Date.now();
  })();
  return "started";
})();
