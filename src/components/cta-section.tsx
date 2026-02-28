export default function CtaSection() {
  return (
    <section className="relative w-full bg-[#0a0a0a] overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Warp Stream Remix from Construct Team.mp4" type="video/mp4" />
      </video>

      {/* Top gradient — blends video into black above */}
      <div
        className="absolute inset-x-0 top-0 h-[300px] pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(to bottom, #0a0a0a, transparent)' }}
      />
      {/* Bottom gradient — blends video into black below */}
      <div
        className="absolute inset-x-0 bottom-0 h-[300px] pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(to top, #0a0a0a, transparent)' }}
      />

      <div className="relative z-10 mx-auto max-w-[782px] px-6 text-center pt-24 md:pt-32">
        {/* Heading */}
        <h2 className="text-[36px] md:text-[48px] leading-[53px] font-serif italic text-white capitalize">
          Be the first to try
          <br />
          the most powerful
          <span className="text-[#56ccff]"> Agentic Protocol</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-[18px] leading-[29.25px] text-white/80 text-center">
          Join our wait list and, become part of the new meta.
        </p>

        {/* 3D Construct Logo */}
        <div className="mt-8 flex justify-center">
          <img
            src="/construct-3d.png"
            alt="Construct"
            className="w-[280px] md:w-[337px] h-auto"
            draggable={false}
          />
        </div>

        {/* CTA Button */}
        <div className="mt-4 pb-24 md:pb-32">
          <button className="inline-flex items-center justify-center h-[62px] px-[2px] pl-[2px] pr-[2px] bg-black border border-solid border-white rounded-[74px] text-[21px] font-semibold text-white w-[212px] leading-[53px] transition-all hover:bg-white/10">
            Get Early Access
          </button>
        </div>
      </div>
    </section>
  );
}
