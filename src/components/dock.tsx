import { useRef, useState } from "react";

interface DockItemConfig {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

const dockItems: DockItemConfig[] = [
  { id: "computer", label: "My Computer", icon: "/dock-icons/computer.png", active: true },
  { id: "chat", label: "Construct Agent", icon: "/dock-icons/chat.png", active: false },
  { id: "browser", label: "Browser", icon: "/dock-icons/browser.png", active: true },
  { id: "terminal", label: "Terminal", icon: "/dock-icons/terminal.png", active: false },
  { id: "files", label: "Files", icon: "/dock-icons/files.png", active: true },
];

// Gaussian magnification constants
const MAX_SCALE = 1.6;
const SIGMA = 60;
const PUSH_FACTOR = 22;

function DockItem({
  item,
  mouseX,
}: {
  item: DockItemConfig;
  mouseX: number | null;
}) {
  const ref = useRef<HTMLDivElement>(null);

  let scale = 1;
  let translateX = 0;

  if (mouseX !== null && ref.current) {
    const rect = ref.current.getBoundingClientRect();
    const iconCenterX = rect.left + rect.width / 2;
    const distance = Math.abs(mouseX - iconCenterX);
    const signedDistance = iconCenterX - mouseX;

    scale =
      1 +
      (MAX_SCALE - 1) *
        Math.exp(-(distance * distance) / (2 * SIGMA * SIGMA));

    const normalized = signedDistance / (SIGMA * 1.2);
    translateX =
      Math.abs(normalized) < 0.15
        ? 0
        : normalized * (scale - 1) * PUSH_FACTOR;
  }

  const lift = (scale - 1) * 18;

  return (
    <div
      ref={ref}
      className="relative group flex flex-col items-center"
    >
      {/* Tooltip */}
      <div
        className="pointer-events-none absolute -top-10
                   opacity-0 scale-95
                   group-hover:opacity-100 group-hover:scale-100
                   transition-all duration-200
                   flex flex-col items-center z-50"
      >
        <div
          className="px-2.5 py-1 text-[10px] text-white rounded-md
                     bg-black/70 backdrop-blur-md whitespace-nowrap"
        >
          {item.label}
        </div>
        <div className="w-1.5 h-1.5 bg-black/70 rotate-45 -mt-0.5" />
      </div>

      {/* Icon */}
      <div
        className="relative flex items-center justify-center
                   w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14
                   transition-transform duration-300
                   ease-[cubic-bezier(0.34,1.56,0.64,1)]
                   will-change-transform"
        style={{
          transform: `translateX(${translateX}px) translateY(-${lift}px) scale(${scale})`,
        }}
      >
        <img
          src={item.icon}
          alt={item.label}
          className="w-full h-full"
          draggable={false}
        />
      </div>

      {/* Active indicator dot */}
      <div
        className={`w-1 h-1 rounded-full transition-opacity duration-200 ${
          item.active
            ? "opacity-100 bg-white/60"
            : "opacity-0"
        }`}
      />
    </div>
  );
}

export default function Dock() {
  const dockRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);

  return (
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20">
      <div className="relative">
        {/* Glass shelf — trapezoid shape */}
        <div
          className="absolute bottom-0 -inset-x-4 h-[40px] sm:h-[44px]
                     bg-gradient-to-b from-white/10 to-white/25
                     backdrop-blur-2xl"
          style={{
            clipPath: "polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)",
          }}
        />
        {/* Shelf top edge highlight */}
        <div
          className="absolute -inset-x-4 h-px bg-white/25"
          style={{
            bottom: 39,
            clipPath: "polygon(3% 0%, 97% 0%, 97% 100%, 3% 100%)",
          }}
        />

        {/* Icons row */}
        <div
          ref={dockRef}
          className="relative flex items-end gap-0.5 sm:gap-1 px-3 sm:px-5 pb-[6px]"
          onMouseMove={(e) => setMouseX(e.clientX)}
          onMouseLeave={() => setMouseX(null)}
        >
          {dockItems.map((item) => (
            <DockItem key={item.id} item={item} mouseX={mouseX} />
          ))}
        </div>
      </div>
    </div>
  );
}
