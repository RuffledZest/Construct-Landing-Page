export default function ConstructShowcase() {
  return (
    <section className="relative w-full flex-1 min-h-0 overflow-hidden">

      {/* Floating icons composition — centered, text overlaid on left */}
      <div className="relative mx-auto max-w-[1458px] w-full h-full px-6 flex items-center justify-center">
        <img
          src="/floating-icons.png"
          alt="Construct agent surrounded by app icons"
          className="w-full h-auto max-h-full object-contain"
          draggable={false}
        />

        {/* Text overlay — left side, vertically centered with the icon */}
        <div className="absolute left-[3.5%] top-1/2 -translate-y-1/3 w-[365px] md:block hidden">
          <h2 className="text-[42px] leading-[45px] text-white">
            <span className="font-serif italic text-[#56ccff]">Construct </span>
            <span className="leading-[45px]">makes it all possible</span>
          </h2>
          <p className="mt-4 text-[16px] leading-[23px] text-[#cacaca] w-[358px]">
            Agents on Construct can control and manage all the application
            and functionalities available to the OS.
          </p>
        </div>
      </div>

      {/* Mobile text fallback */}
      <div className="md:hidden px-6 mt-4 text-center">
        <h2 className="text-[28px] leading-[34px] text-white">
          <span className="font-serif italic text-[#56ccff]">Construct </span>
          makes it all possible
        </h2>
        <p className="mt-3 text-[14px] leading-[20px] text-[#cacaca]">
          Agents on Construct can control and manage all the application
          and functionalities available to the OS.
        </p>
      </div>
    </section>
  );
}
