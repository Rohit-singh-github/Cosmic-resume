function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] items-center min-w-px relative">
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">RA 20H 62M</p>
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #44DFBD)" id="Ellipse 21" r="2" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">DEC 42 03</p>
    </div>
  );
}

function Frame6() {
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
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-[336px]">The foundations — where the instruments were calibrated.</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[336px]">
      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Bold',sans-serif] h-[37px] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[3.84px] w-full">
        <p className="leading-[normal]">EDUCATION</p>
      </div>
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame6 />
      <Frame5 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Space_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-white tracking-[1.92px] whitespace-nowrap">University of Windsor</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame8 />
      <p className="[word-break:break-word] font-['Space_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px] w-full">MEng in Mechanical (Automotive Option) — Windsor, ON</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame7 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <p className="[word-break:break-word] font-['Space_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-white tracking-[1.92px] whitespace-nowrap">Career Foundry Bootcamp</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame10 />
      <p className="[word-break:break-word] font-['Space_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px] w-full">UX and UI Design — Remote</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame9 />
    </div>
  );
}

export default function SideMenuEducation() {
  return (
    <div className="bg-[rgba(9,13,31,0.2)] content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full" data-name="Side Menu - Education">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame3 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame4 />
    </div>
  );
}