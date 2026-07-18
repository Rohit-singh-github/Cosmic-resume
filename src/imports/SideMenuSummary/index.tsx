function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] items-center min-w-px relative">
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">RA 08H 08M</p>
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #44DFBD)" id="Ellipse 21" r="2" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">DEC 28</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame />
      <button className="[word-break:break-word] block cursor-pointer font-['Space_Mono:Bold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#8188ac] text-[16px] text-left tracking-[1.92px] whitespace-nowrap">
        <p className="leading-[normal]">CLOSE</p>
      </button>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-[336px]">The observer behind the lens.</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[336px]">
      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Bold',sans-serif] h-[37px] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[3.84px] w-full">
        <p className="leading-[normal]">SUMMARY</p>
      </div>
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Frame3 />
    </div>
  );
}

export default function SideMenuSummary() {
  return (
    <div className="bg-[rgba(9,13,31,0.2)] content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full" data-name="Side Menu - Summary">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-white tracking-[1.44px] w-full">{`Product designer with 4+ years taking early-stage startups from concept to launch across B2B and B2C — with a soft spot for health tech and mission-driven products where accessibility and real impact matter. I think about interfaces the way I think about astrophotography: it's mostly patience and framing — finding the signal in the noise and giving it room to be seen.`}</p>
    </div>
  );
}