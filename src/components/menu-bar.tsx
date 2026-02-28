import { useState, useEffect } from "react";
import { Wifi } from "lucide-react";

const MENUBAR_HEIGHT = 28;

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function MenuBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="absolute top-0 left-0 right-0 z-20 flex items-center select-none
                 bg-white/20 backdrop-blur-md"
      style={{ height: MENUBAR_HEIGHT }}
    >
      {/* Logo */}
      <div className="flex items-center ml-3">
        <img
          src="/dock-icons/construct-logo.png"
          alt="Logo"
          className="h-3.5 w-3.5 object-contain brightness-0 invert"
          draggable={false}
        />
      </div>

      {/* Active app name */}
      <span className="px-2 text-xs font-bold text-white/90">Finder</span>

      {/* Menu items — decorative */}
      <div className="hidden sm:flex items-center gap-3 text-[11px] text-white/70">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Go</span>
        <span>Window</span>
        <span>Help</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right side — status icons + clock */}
      <div className="flex items-center gap-1.5 px-3">
        <Wifi className="w-3.5 h-3.5 text-white/80" />
        <span className="text-[11px] text-white/80 px-1">
          {formatTime(time)}
        </span>
      </div>
    </div>
  );
}
