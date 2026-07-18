function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] items-center min-w-px relative">
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">RA 05H</p>
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #44DFBD)" id="Ellipse 21" r="2" />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#44dfbd] text-[16px] tracking-[1.92px] whitespace-nowrap">DEC -05</p>
    </div>
  );
}

function Frame10() {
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
      <p className="[word-break:break-word] font-['Space_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-[336px]">The brightest chain in the sky — six roles, four+ years.</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[336px]">
      <div className="[word-break:break-word] flex flex-col font-['Space_Mono:Bold',sans-serif] h-[37px] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[3.84px] w-full">
        <p className="leading-[normal]">EXPERIENCE</p>
      </div>
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame10 />
      <Frame9 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">Product Design Consultant</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">Mar 2025 - Now</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame12 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Open Minds Circle — Gettysburg, PA</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame11 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">Lead full-cycle design for digital learning platforms supporting people with schizophrenia and I/DD — UX strategy through dev handoff — lifting user engagement 22% and speeding deployment across 6+ client projects.</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">Lead Product Designer</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">May 2023 - Now</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame14 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Rax — Toronto</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame13 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">{`Sole designer on a four-person team across iOS & Android. Built and maintained the design system (-40% design time) and the MVP, reels, and pitch assets that helped secure $50K in funding.`}</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">Web Designer</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">Feb 2023 - Aug 2023</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame16 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Tech to the Rescue — Uganda</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame15 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">{`Re-architected the site's information architecture for rural users, consolidating redundant pages, speeding load times, and standardizing type for readability and accessibility.`}</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">Product Designer</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">Aug 2022 - Dec 2022</p>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame18 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Fandemand Inc. — Toronto</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame17 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">Audited and reworked an internal no-code tool, standardizing 20+ UI patterns and advising engineering on best practices — improving usability ~30%.</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">UX/UI Design Intern</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">Feb 2022 - July 2022</p>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame20 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Fandemand Inc. — Toronto</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame19 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">Built 5+ interactive prototypes and usability tests and curated the core feature set that underpinned the MVP, improving product functionality 25%.</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[16px] text-white tracking-[1.92px]">UX/UI Designer</p>
      <div className="flex flex-col font-['Space_Mono:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#44dfbd] text-[12px] tracking-[1.44px]">
        <p className="leading-[normal]">Oct 2021 - Apr 2022</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-nowrap">
      <Frame22 />
      <p className="font-['Space_Mono:Bold',sans-serif] leading-[normal] relative shrink-0 text-[#ffd27a] text-[16px] tracking-[1.92px]">Payitfwd — Bangalore</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <Frame21 />
      <p className="font-['Space_Mono:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#8188ac] text-[12px] tracking-[1.44px] w-full">Designed a mobile-first MVP dashboard for an NGO, raising decision-maker efficiency ~10% while spotlighting SDG impact.</p>
    </div>
  );
}

export default function SideMenuExperience() {
  return (
    <div className="bg-[rgba(9,13,31,0.2)] content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full" data-name="Side Menu - Experience">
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
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame5 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame6 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame7 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame8 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 432 1">
            <line id="Line 1" stroke="var(--stroke-0, #22263D)" x2="432" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}