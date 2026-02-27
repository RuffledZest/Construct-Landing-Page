import ScrollVideo from "@/components/scroll-video";
import InteractiveIcons from "@/components/interactive-icons";

export default function Home() {
  return (
    <>
      <main className="relative min-h-[100vh] w-full overflow-hidden bg-black text-white font-sans">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover"
        >
          <source src="/BackgroundVideoHeroSection.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlays for text legibility and smooth blend to next section */}
        <div className="absolute inset-0 z-0 bg-white mix-blend-multiply" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/20" />

        {/* Navigation */}
        <nav className="relative z-10 flex w-full items-center justify-between px-6 py-8 md:px-12 lg:px-24">
          {/* Logo */}
          <div className="text-xl md:text-2xl font-serif italic tracking-wide">
            ConstructComputer
          </div>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-10 text-[13px] font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>

          {/* Right CTA */}
          <div>
            <button className="rounded-full bg-black border border-white/20 px-6 py-2.5 text-[13px] font-medium transition-colors hover:bg-white/10">
              Get Early Access
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex h-[calc(100vh-120px)] flex-col items-center justify-center px-4 text-center">
          <h1 className="mb-6 max-w-4xl text-[44px] leading-[1.1] tracking-tight sm:text-6xl md:text-7xl font-normal text-white drop-shadow-lg">
            <span className="font-serif italic text-[#63e1ff]">AI Agent</span> That Works On<br className="hidden sm:block" />
            Your <span className="font-serif italic text-[#63e1ff]">Behalf</span>
          </h1>

          <p className="mb-10 max-w-2xl text-[15px] sm:text-base text-gray-300 drop-shadow-md">
            Deploy AI agents to the cloud. They research, code and create.
            <br className="hidden sm:block" />
            Scheduled, persistent, from any device.
          </p>

          <div className="flex flex-col items-center gap-5">
            <button className="rounded-[2rem] border border-white/30 bg-white/5 px-8 py-3.5 text-[15px] font-normal backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              Enter Experience
            </button>

            <button className="group flex items-center justify-center gap-2.5 text-[13px] text-gray-400 font-medium transition-colors hover:text-white mt-2">
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[10px] w-[10px] translate-x-[1px] text-gray-300 group-hover:text-white"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              Watch Demo
            </button>
          </div>
        </div>
      </main>
      <ScrollVideo />
      <InteractiveIcons />
    </>
  );
}
