const footerColumns = [
  {
    title: "Products",
    links: ["iOS App", "Mac App", "aiOS", "API", "Store", "SDK"],
  },
  {
    title: "Features",
    links: [
      "Creative Apps",
      "Research",
      "Skills",
      "Integrations",
      "Environments",
      "All Features",
    ],
  },
  {
    title: "API",
    links: ["Overview", "Documentation", "computer agents SDK", "Pricing"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Feature Request"],
  },
  {
    title: "Resources",
    links: [
      "Use Cases",
      "vs Claude Cowork",
      "vs OpenClaw",
      "vs Claude API",
      "Cloud Agent Platforms",
      "Models",
      "Support",
      "Documentation",
      "Status",
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative w-full bg-[#0a0a0a]">
      {/* Footer columns */}
      <div className="mx-auto max-w-[1280px] px-[24px] pt-[48px] pb-[24px]">
        <div className="flex flex-wrap gap-[32px] justify-center h-auto md:h-[272px]">
          {footerColumns.map((col) => (
            <div
              key={col.title}
              className="flex flex-col gap-[8px] min-w-[140px] md:min-w-0 md:w-[178px]"
            >
              <div className="text-[12px] font-semibold text-white leading-[16px]">
                {col.title}
              </div>
              <div className="flex flex-col gap-[4px]">
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block pt-[5px] pb-[3px] text-[12px] text-[#99a1af] leading-[16px] hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-[1280px] px-6 pb-8">
        {/* Divider */}
        <div className="border-t border-white/10 mb-6" />

        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <span className="text-[21px] font-serif font-bold text-white leading-[28px]">
            Contruct Computer
          </span>

          {/* Copyright + links */}
          <div className="flex flex-wrap items-center justify-center gap-[16px] text-[16px] text-white leading-[20px]">
            <span>@2026 the branding people. All rights reserved.</span>
            <a
              href="#"
              className="underline hover:text-white/80 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="underline hover:text-white/80 transition-colors"
            >
              Disclaimer
            </a>
            <a
              href="#"
              className="underline hover:text-white/80 transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
