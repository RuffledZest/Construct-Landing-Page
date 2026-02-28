import SmoothScroller from "@/components/smooth-scroller";
import { LoaderProvider } from "@/components/loader-provider";
import GlobalLoader from "@/components/global-loader";
import ScrollVideo from "@/components/scroll-video";
import InteractiveIcons from "@/components/interactive-icons";
import ConstructShowcase from "@/components/construct-showcase";
import FeaturesSection from "@/components/features-section";
import CtaSection from "@/components/cta-section";
import SiteFooter from "@/components/site-footer";

export default function App() {
  return (
    <LoaderProvider>
      <GlobalLoader />
      <SmoothScroller>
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
          <div
            className="absolute inset-0 z-0"
            style={{ background: 'linear-gradient(to top, #0a0a0a, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.2))' }}
          />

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
        <ScrollVideo>
          <div className="relative w-full h-full">
            {/* Black hole video bg */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/Black Hole Remix.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            {/* Top gradient: blends video into black above — no hard edge on appear */}
            <div
              className="absolute top-0 left-0 right-0 h-[350px] pointer-events-none z-[1]"
              style={{ background: 'linear-gradient(to bottom, #000000, transparent)' }}
            />
            {/* Bottom gradient: fades video into black below — no hard edge */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[300px] pointer-events-none z-[1]"
              style={{ background: 'linear-gradient(to top, #0a0a0a, transparent)' }}
            />
            {/* All content on one screen: text → showcase → features heading */}
            <div className="relative z-10 flex flex-col items-center w-full h-full pt-4">
              <InteractiveIcons />
              <ConstructShowcase />
              {/* "Scalable, Flexible" heading at bottom of bg video screen */}
              <div className="text-center mt-auto pb-6 shrink-0">
                <h2 className="text-[36px] md:text-[48px] leading-[48px] font-serif italic text-white">
                  Scalable, Flexible and a
                  <span className="text-[#56ccff]"> Scholar</span>
                </h2>
                <p className="mt-3 text-[16px] leading-[26px] text-white/80 max-w-[591px] mx-auto">
                  Agent on Construct can utilize it's assets, using cloud and compute
                  to scale complex automations. The model is improves and learns all
                  the time
                </p>
              </div>
            </div>
          </div>
        </ScrollVideo>

        {/* Spacer + continuous black bg for smooth transition into features.
            The z-50 on ScrollVideo prevents any overlap/curtain during the pin. */}
        <div style={{ height: 'calc(5000px - 100vh + 900px)' }} className="bg-[#0a0a0a]" />

        <FeaturesSection />
        <CtaSection />
        <SiteFooter />
      </SmoothScroller>
    </LoaderProvider>
  );
}
