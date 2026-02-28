// Service worker for parallel frame prefetching
// Caches frame images in the background so main thread Image() requests hit cache instantly

const CACHE_NAME = "frames-v1";
const TOTAL_FRAMES = 1021;
const FRAME_DIR = "/frames-optimized/frame_";
const FRAME_EXT = ".webp";
const CONCURRENCY = 6; // parallel fetch lanes

function frameSrc(i) {
  return `${FRAME_DIR}${String(i).padStart(4, "0")}${FRAME_EXT}`;
}

// Serve from cache when available, otherwise fetch normally
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.startsWith("/frames-optimized/")) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response.ok) cache.put(event.request, response.clone());
          return response;
        });
      })
    )
  );
});

// Handle messages from main thread
self.addEventListener("message", (event) => {
  const { type, start, end, priority } = event.data;

  if (type === "prefetch") {
    prefetchFrames(start, end);
  } else if (type === "priority") {
    prefetchFrames(priority[0], priority[priority.length - 1], priority);
  }
});

async function prefetchFrames(start, end, specificFrames) {
  const cache = await caches.open(CACHE_NAME);
  const frames = specificFrames || [];

  if (!specificFrames) {
    for (let i = start; i <= end; i++) {
      frames.push(i);
    }
  }

  // Filter out already-cached frames
  const toFetch = [];
  for (const i of frames) {
    const url = frameSrc(i);
    const cached = await cache.match(url);
    if (!cached) toFetch.push(i);
  }

  if (toFetch.length === 0) return;

  // Fetch in parallel lanes for throughput
  let cursor = 0;
  const fetchNext = async () => {
    while (cursor < toFetch.length) {
      const idx = cursor++;
      const url = frameSrc(toFetch[idx]);
      try {
        const response = await fetch(url);
        if (response.ok) await cache.put(url, response);
      } catch {}
    }
  };

  const lanes = [];
  for (let i = 0; i < Math.min(CONCURRENCY, toFetch.length); i++) {
    lanes.push(fetchNext());
  }
  await Promise.all(lanes);

  // Notify main thread that batch is done
  self.clients.matchAll().then((clients) => {
    clients.forEach((client) => {
      client.postMessage({ type: "prefetch-done", count: toFetch.length });
    });
  });
}

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
