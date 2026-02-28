function NotificationCard() {
  return (
    <div className="relative h-[493px] overflow-clip rounded-[17px] border border-white/0">
      {/* Background image */}
      <div className="absolute inset-[-1px] rounded-[17px]">
        <div className="absolute inset-0 overflow-hidden rounded-[17px]">
          <img
            alt=""
            className="absolute h-[124.4%] left-[-19.34%] top-[-18.28%] w-[172.52%] max-w-none"
            src="/card-bg-notifications.png"
            draggable={false}
          />
        </div>
      </div>
      {/* Backdrop blur overlay */}
      <div className="absolute inset-[-1px] backdrop-blur-[49.8px] bg-black/[0.01] rounded-[17px]" />
      {/* Gradient fade to black */}
      <div className="absolute left-[-1px] right-0 top-[142px] h-[351px] bg-gradient-to-b from-transparent to-black rounded-b-[17px]" />

      {/* Notification cards */}
      <div className="absolute left-[40px] top-[66px] w-[484px] h-[346px]">
        {/* Notification 1 */}
        <div className="absolute left-[101px] top-[30px] w-[383px] h-[106px]">
          <div className="absolute left-0 top-[6px] w-[383px] h-[94px] bg-black/[0.38] rounded-[21px]" />
          <div className="absolute left-[23px] top-[23px] w-[59px] h-[59px] rounded-[14px] overflow-hidden">
            <img
              src="/notification-icon-1.png"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <p className="absolute left-[98px] top-[16px] text-[20px] text-[#bebebe] leading-[16px]">
            Construct
          </p>
          <p className="absolute left-[295px] top-[24px] text-[13px] text-[rgba(208,208,208,0.7)] leading-[15px]">
            1 min. ago
          </p>
          <p className="absolute left-[98px] top-[46px] text-[15px] text-white/70 leading-[18px] w-[250px]">
            Your Saturday's meeting was a{" "}
            <span className="font-serif italic text-[rgba(137,230,255,0.7)]">
              Success.
            </span>
          </p>
        </div>

        {/* Notification 2 */}
        <div className="absolute left-[101px] top-[177px] w-[383px] h-[106px]">
          <div className="absolute left-0 top-[6px] w-[383px] h-[94px] bg-black/[0.38] rounded-[21px]" />
          <div className="absolute left-[23px] top-[23px] w-[59px] h-[59px] rounded-[14px] overflow-hidden">
            <img
              src="/notification-icon-2.png"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 rounded-[14px] shadow-[inset_0px_0px_12.6px_0px_rgba(255,255,255,0.78)]" />
          </div>
          <p className="absolute left-[98px] top-[16px] text-[20px] text-[#bebebe] leading-[16px]">
            Construct
          </p>
          <p className="absolute left-[295px] top-[24px] text-[13px] text-[rgba(208,208,208,0.7)] leading-[15px]">
            2 min. ago
          </p>
          <p className="absolute left-[98px] top-[43px] text-[15px] text-white/70 leading-[18px] w-[201px]">
            Agenda for next week has been{" "}
            <span className="font-serif italic text-[rgba(141,225,255,0.7)]">
              Decided.
            </span>
          </p>
        </div>
      </div>

      {/* Text content at bottom */}
      <div className="absolute left-[60px] right-[60px] top-[323px] flex flex-col gap-[12px] items-center">
        <div className="flex flex-col gap-[1.5px] items-center text-center w-full whitespace-nowrap">
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            It Tells You When
          </p>
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            So You Can{" "}
            <span className="text-[#56ccff]">Relax A Bit</span>
          </p>
        </div>
        <div className="flex flex-col items-center max-w-[512px] pb-[4px] w-full">
          <p className="text-[14px] text-white/80 text-center leading-[20px] w-full">
            Agents on Construct notifies you of the progress and completion
            via mail or on telegram
          </p>
        </div>
      </div>
    </div>
  );
}

function TerminalCard() {
  const terminalLines = [
    { text: "[construct:sam] booting up...", color: "#6df366" },
    { text: "[construct:sam] loading wallet from /keys/sam.key", color: "#6df366" },
    { text: "[wallet] address: 0x7a3f...e9b2", color: "#92f4ff" },
    { text: "[wallet] checking balance...", color: "#f3d666" },
    { text: "[wallet] GET api.construct.ai/v1/balance", color: "#f3d666" },
    { text: "[wallet] balance: $247.83 USDC \u2713", color: "#6df366" },
    { text: "[construct:sam] evaluating growth strategy...", color: "#6df366" },
    { text: "[inference] claude-opus-4-6 -$0.02", color: "#98e7ff" },
    { text: "Current revenue: $89.50/day", color: "white" },
    { text: "Operating costs: $12.30/day", color: "white" },
    { text: "Net profit: $77.20/day", color: "white" },
    { text: "Decision: EXPAND \u2192 spawn child constructs", color: "white" },
    { text: "[construct:sam] initiating spawn sequence...", color: "#6df366" },
    { text: "[spawn] allocating $50.00 per child construct", color: "#f3d266" },
    { text: "[spawn] creating child_construct_001...", color: "#b1f2ff" },
    { text: 'purpose: "content_writer"', color: "white" },
    { text: "initial_funds: $50.00", color: "white" },
    { text: "[child_construct_001] spawned \u2713", color: "#6df366" },
    { text: "[spawn] creating child_construct_002...", color: "#aee9ff" },
    { text: 'purpose: "market_researcher"', color: "white" },
    { text: "initial_funds: $50.00", color: "white" },
    { text: "[child_construct_002] spawned \u2713", color: "#6df366" },
    { text: "[spawn] creating child_construct_003...", color: "#a2f1ff" },
    { text: 'purpose: "code_auditor"', color: "white" },
    { text: "initial_funds: $50.00", color: "white" },
    { text: "[child_construct_003] spawned \u2713", color: "#6df366" },
    { text: "[construct:sam] 3 child constructs deployed", color: "#6df366" },
    { text: "[wallet] new balance: $97.83 USDC", color: "#f3f366" },
    { text: "[construct:sam] entering heartbeat mode...", color: "#6df366" },
    { text: "[heartbeat] next check in 15m", color: "#6b6b6b" },
  ];

  return (
    <div className="relative overflow-clip rounded-[16px] border border-white/0 md:row-span-2">
      {/* Background image */}
      <div className="absolute inset-[-1px] rounded-[17px]">
        <img
          alt=""
          className="absolute inset-0 w-full h-full max-w-none object-cover rounded-[17px]"
          src="/card-bg-terminal.png"
          draggable={false}
        />
      </div>

      {/* Header content */}
      <div className="relative z-10 flex flex-col gap-[12px] items-center mx-[60px] mt-[69px]">
        <div className="flex flex-col gap-[1.5px] items-center text-center w-full whitespace-nowrap">
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            Accountable and Logged
          </p>
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            On the <span className="text-[#56ccff]">Cloud.</span>
          </p>
        </div>
        <div className="flex flex-col items-center max-w-[512px] pb-[4px] w-full">
          <p className="text-[14px] text-white/80 text-center leading-[20px] w-[400px] max-w-full">
            Agents on Construct maintain every record of their action. These
            records are on the cloud and can be accessed from everywhere
          </p>
        </div>
        <div className="relative backdrop-blur-[12px] bg-black flex gap-[8px] items-center px-[16px] py-[8px] rounded-full">
          <span className="text-[12px] font-semibold text-white text-center leading-[16px]">
            See how
          </span>
          <img src="/arrow-icon.svg" alt="" className="w-[16px] h-[16px]" />
          <div className="absolute inset-0 rounded-full shadow-[inset_0px_-1px_2px_0px_rgba(255,255,255,0.15),inset_0px_1px_2px_0px_rgba(255,255,255,0.18)] pointer-events-none" />
        </div>
      </div>

      {/* Terminal window */}
      <div className="relative z-10 mt-[18px] ml-[92px] w-[960px]">
        <div className="bg-[rgba(27,12,12,0.37)] rounded-[8px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)] overflow-clip">
          {/* Header */}
          <div className="relative h-[48px] overflow-clip">
            <div className="absolute inset-x-0 top-0 h-[19px] bg-gradient-to-b from-[#4a4a4a] to-[#3a3a3a]" />
            <div className="absolute left-[13px] top-[5px] flex gap-[4px]">
              <div className="w-[11px] h-[11px] rounded-full bg-[#ff5f57]" />
              <div className="w-[11px] h-[11px] rounded-full bg-[#febc2e]" />
              <div className="w-[11px] h-[11px] rounded-full bg-[#28c840]" />
            </div>
            <p className="absolute left-1/2 -translate-x-1/2 top-px text-[13px] text-black leading-[18px]">
              Sam's Terminal
            </p>
          </div>

          {/* Terminal content */}
          <div className="px-[8px] pt-[8px] pb-[16px] font-mono text-[12px] leading-[18px]">
            {terminalLines.map((line, i) => (
              <p key={i} style={{ color: line.color }} className="mb-0 whitespace-pre-wrap">
                {line.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-[-5px] right-0 h-[351px] bg-gradient-to-b from-transparent to-black z-20 pointer-events-none" />
    </div>
  );
}

function ChatCard() {
  return (
    <div className="relative h-[520px] overflow-clip rounded-[17px]">
      {/* Background image */}
      <div className="absolute inset-0 rounded-[17px] border border-white/0">
        <img
          alt=""
          className="absolute inset-0 w-full h-full max-w-none object-cover rounded-[17px]"
          src="/card-bg-chat.png"
          draggable={false}
        />
      </div>

      {/* Header content */}
      <div className="relative z-10 flex flex-col gap-[12px] items-center mx-[60px] mt-[43px]">
        <div className="flex flex-col gap-[1.5px] items-center text-center w-full whitespace-nowrap">
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            Pick Where You Left
          </p>
          <p className="text-[24px] font-serif italic text-white leading-[32px]">
            Your Agent Has{" "}
            <span className="text-[#83c0f2]">Improved</span>
          </p>
        </div>
        <div className="flex flex-col items-center max-w-[512px] pb-[4px] w-full">
          <p className="text-[14px] text-white/80 text-center leading-[20px] w-[400px] max-w-full">
            Agents on Construct keeps scraping and researching. And provides
            better result after every left conversation
          </p>
        </div>
      </div>

      {/* Chat interface */}
      <div className="absolute left-[16px] top-[210px] w-[441px] h-[309px] rounded-tl-[25px] rounded-tr-[25px] overflow-hidden">
        {/* Background blur layer */}
        <div className="absolute inset-0 opacity-[0.77] overflow-hidden rounded-tl-[25px] rounded-tr-[25px]">
          <img
            alt=""
            className="absolute h-[110%] left-[-1%] top-0 w-[102%] max-w-none"
            src="/card-bg-chat.png"
            draggable={false}
          />
        </div>
        <div className="absolute inset-0 backdrop-blur-[18.75px] bg-black/[0.63] rounded-tl-[25px] rounded-tr-[25px]" />

        {/* Chat content */}
        <div className="relative z-10 p-6">
          {/* User question */}
          <div className="flex items-start gap-3 mb-6">
            <div className="flex-1">
              <p className="text-[14px] text-[#bebebe] leading-[16px] mt-[18px] ml-[100px]">
                What the progress on last week's journal?
              </p>
            </div>
            <div className="w-[35px] h-[36px] rounded-[10px] bg-white/10 shrink-0 flex items-center justify-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>

          {/* Construct response */}
          <div className="flex items-start gap-3">
            <img
              src="/construct-app-icon.png"
              alt=""
              className="w-[27px] h-[26px] rounded-[6px] shrink-0"
            />
            <div className="flex-1">
              <p className="text-[18px] text-[#bebebe] leading-[16px] mb-3">
                Construct
              </p>
              <p className="text-[11px] leading-[1.374] bg-gradient-to-r from-[#bdbdbd] to-[#575757] bg-clip-text text-transparent mb-3">
                Thinking...finding in docs...
              </p>
              <p className="text-[13px] text-white/70 leading-[18px] mb-4">
                I have collected more info for your research, here's what's
                been added.
              </p>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-[5px] bg-[#0d0d0d] border-[0.4px] border-dashed border-[#c3bfbf] rounded-[3px] px-[6px] py-[2px] text-[9px] text-[#c0c0c0]">
                  Source{" "}
                  <svg
                    width="3"
                    height="3"
                    viewBox="0 0 6 6"
                    fill="currentColor"
                  >
                    <path d="M3 0L6 6H0L3 0Z" />
                  </svg>
                </span>
                <span className="inline-flex items-center gap-[5px] bg-[#0d0d0d] border-[0.4px] border-dashed border-[#c3bfbf] rounded-[3px] px-[6px] py-[2px] text-[9px] text-[#c0c0c0]">
                  Source{" "}
                  <svg
                    width="3"
                    height="3"
                    viewBox="0 0 6 6"
                    fill="currentColor"
                  >
                    <path d="M3 0L6 6H0L3 0Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="relative w-full bg-[#0a0a0a] pt-8 md:pt-12 pb-16 md:pb-24">
      <div className="mx-auto max-w-[980px] px-6">
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[472px_472px] gap-[36px] justify-center">
          <NotificationCard />
          <TerminalCard />
          <ChatCard />
        </div>
      </div>
      {/* Bottom gradient — blends into CTA section */}
      <div
        className="absolute inset-x-0 bottom-0 h-[300px] pointer-events-none z-10"
        style={{ background: 'linear-gradient(to top, #0a0a0a, transparent)' }}
      />
    </section>
  );
}
