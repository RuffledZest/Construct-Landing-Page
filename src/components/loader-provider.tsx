import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";

const TOTAL_FRAMES = 1021;
const INITIAL_FRAMES = 100; // Phase 1: load these before showing page
const BATCH_SIZE = 50; // Phase 2: load remaining in batches of this size
const FRAME_EXT = ".webp";
const FRAME_DIR = "/frames-optimized/frame_";

function frameSrc(i: number): string {
  return `${FRAME_DIR}${String(i).padStart(4, "0")}${FRAME_EXT}`;
}

interface LoaderContextType {
  isLoading: boolean;
  progress: number;
  imageCache: (HTMLImageElement | null)[];
  loadedFrames: Set<number>;
  requestPriorityLoad: (centerFrame: number, radius?: number) => void;
}

const LoaderContext = createContext<LoaderContextType>({
  isLoading: true,
  progress: 0,
  imageCache: [],
  loadedFrames: new Set(),
  requestPriorityLoad: () => {},
});

export const useLoader = () => useContext(LoaderContext);

// Register service worker and return it once active
function registerSW(): Promise<ServiceWorker | null> {
  if (!("serviceWorker" in navigator)) return Promise.resolve(null);

  return navigator.serviceWorker
    .register("/sw-frames.js")
    .then((reg) => {
      const sw = reg.active || reg.installing || reg.waiting;
      if (sw?.state === "activated") return sw;

      // Wait for activation
      return new Promise<ServiceWorker | null>((resolve) => {
        const worker = reg.installing || reg.waiting;
        if (!worker) return resolve(null);
        worker.addEventListener("statechange", () => {
          if (worker.state === "activated") resolve(worker);
        });
      });
    })
    .catch(() => null);
}

export function LoaderProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const imageCache = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const loadedFrames = useRef<Set<number>>(new Set());
  const [loadedSet, setLoadedSet] = useState<Set<number>>(new Set());
  const loadingStarted = useRef(false);
  const phase2Queue = useRef<number[]>([]);
  const phase2Running = useRef(false);
  const priorityQueue = useRef<number[]>([]);
  const swRef = useRef<ServiceWorker | null>(null);

  // Load a single frame as an HTMLImageElement (hits SW cache if prefetched)
  const loadFrame = useCallback(
    (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (loadedFrames.current.has(index)) {
          resolve();
          return;
        }
        const img = new Image();
        img.onload = () => {
          imageCache.current[index] = img;
          loadedFrames.current.add(index);
          resolve();
        };
        img.onerror = () => {
          loadedFrames.current.add(index);
          resolve();
        };
        img.src = frameSrc(index + 1); // frames are 1-indexed on disk
      }),
    []
  );

  // Phase 2: background loading — SW prefetches into cache, then we create Image elements
  const runPhase2 = useCallback(async () => {
    if (phase2Running.current) return;
    phase2Running.current = true;

    while (phase2Queue.current.length > 0 || priorityQueue.current.length > 0) {
      let batch: number[];
      if (priorityQueue.current.length > 0) {
        batch = priorityQueue.current.splice(0, BATCH_SIZE);
      } else {
        batch = phase2Queue.current.splice(0, BATCH_SIZE);
      }

      const toLoad = batch.filter((i) => !loadedFrames.current.has(i));
      if (toLoad.length === 0) continue;

      // Tell the service worker to prefetch this batch into cache first
      if (swRef.current) {
        swRef.current.postMessage({
          type: "priority",
          priority: toLoad.map((i) => i + 1), // 1-indexed on disk
        });
        // Small delay to let SW get a head start caching
        await new Promise((r) => setTimeout(r, 100));
      }

      // Now create Image elements — they'll hit the SW cache
      await Promise.all(toLoad.map(loadFrame));

      setLoadedSet(new Set(loadedFrames.current));
    }

    phase2Running.current = false;
  }, [loadFrame]);

  // Priority loading for frames near current scroll position
  const requestPriorityLoad = useCallback(
    (centerFrame: number, radius = 30) => {
      const frames: number[] = [];
      for (
        let i = Math.max(0, centerFrame - radius);
        i <= Math.min(TOTAL_FRAMES - 1, centerFrame + radius);
        i++
      ) {
        if (!loadedFrames.current.has(i)) {
          frames.push(i);
        }
      }
      if (frames.length === 0) return;

      const existing = new Set(priorityQueue.current);
      for (const f of frames) {
        if (!existing.has(f)) priorityQueue.current.push(f);
      }

      runPhase2();
    },
    [runPhase2]
  );

  useEffect(() => {
    if (loadingStarted.current) return;
    loadingStarted.current = true;

    // Register SW early so it's ready for Phase 2
    registerSW().then((sw) => {
      swRef.current = sw;
      // Tell SW to start prefetching all remaining frames in background immediately
      if (sw) {
        sw.postMessage({
          type: "prefetch",
          start: INITIAL_FRAMES + 1, // 1-indexed
          end: TOTAL_FRAMES,
        });
      }
    });

    let phase1Loaded = 0;
    const phase1Total = INITIAL_FRAMES + 1; // frames + video

    const updatePhase1Progress = () => {
      phase1Loaded++;
      setProgress(Math.floor((phase1Loaded / phase1Total) * 100));

      if (phase1Loaded >= phase1Total) {
        setTimeout(() => {
          setIsLoading(false);
          const remaining: number[] = [];
          for (let i = INITIAL_FRAMES; i < TOTAL_FRAMES; i++) {
            remaining.push(i);
          }
          phase2Queue.current = remaining;
          runPhase2();
        }, 400);
      }
    };

    // Phase 1: Load hero video + first INITIAL_FRAMES frames

    // 1. Video
    const video = document.createElement("video");
    video.src = "/BackgroundVideoHeroSection.mp4";
    video.preload = "auto";
    video.oncanplaythrough = updatePhase1Progress;
    video.onerror = updatePhase1Progress;
    video.load();

    // 2. First batch of frames
    for (let i = 0; i < INITIAL_FRAMES; i++) {
      const img = new Image();
      img.onload = () => {
        imageCache.current[i] = img;
        loadedFrames.current.add(i);
        updatePhase1Progress();
      };
      img.onerror = () => {
        loadedFrames.current.add(i);
        updatePhase1Progress();
      };
      img.src = frameSrc(i + 1);
    }
  }, [runPhase2]);

  return (
    <LoaderContext.Provider
      value={{
        isLoading,
        progress,
        imageCache: imageCache.current,
        loadedFrames: loadedSet,
        requestPriorityLoad,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
}
