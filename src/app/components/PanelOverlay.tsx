import { motion, AnimatePresence } from "motion/react";
import svgContactPaths from "../../imports/SideMenuContact/svg-y5curu48au";

const mono = { fontFamily: "'Space Mono', monospace" };

/* Scrollbar styled as a star trail on a tracked exposure: the track is a
   hairline meridian, the thumb an amber star with the same glow used for
   Betelgeuse and Polaris in the constellations. */
const scrollbarCSS = `
.starlight-scroll {
  scrollbar-width: thin;
  scrollbar-color: #FFD27A rgba(255, 255, 255, 0.06);
}
.starlight-scroll::-webkit-scrollbar {
  width: 8px;
}
.starlight-scroll::-webkit-scrollbar-track {
  background: linear-gradient(
    90deg,
    transparent 0,
    transparent 3px,
    rgba(255, 255, 255, 0.16) 3px,
    rgba(255, 255, 255, 0.16) 5px,
    transparent 5px,
    transparent 100%
  );
  margin: 10px 0;
}
.starlight-scroll::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #FFE7B8 0%, #FFD27A 45%, #D9A343 100%);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
  box-shadow:
    0 0 6px rgba(255, 210, 122, 0.55),
    0 0 14px rgba(255, 210, 122, 0.25);
  transition: box-shadow 0.2s ease;
}
.starlight-scroll::-webkit-scrollbar-thumb:hover,
.starlight-scroll::-webkit-scrollbar-thumb:active {
  background: linear-gradient(180deg, #FFF2D6 0%, #FFDD9A 45%, #E8B65A 100%);
  box-shadow:
    0 0 8px rgba(255, 210, 122, 0.8),
    0 0 20px rgba(255, 210, 122, 0.45);
}
@media (prefers-reduced-motion: reduce) {
  .starlight-scroll::-webkit-scrollbar-thumb { transition: none; }
}
`;

const Divider = () => (
  <div className="h-px w-full shrink-0" style={{ background: '#22263D' }} />
);

const Dot = () => (
  <svg width="4" height="4" viewBox="0 0 4 4" fill="none">
    <circle cx="2" cy="2" r="2" fill="#44DFBD" />
  </svg>
);

interface PanelShellProps {
  ra: string;
  dec: string;
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}

function PanelShell({ ra, dec, title, subtitle, onClose, children }: PanelShellProps) {
  return (
    <div className="starlight-scroll flex flex-col gap-6 sm:gap-8 p-5 sm:p-6 h-full overflow-y-auto overscroll-contain" style={mono}>
      {/* Header row */}
      <div className="flex flex-col gap-4 shrink-0">
        <div className="flex gap-3 items-center w-full">
          <div className="flex flex-1 gap-2 sm:gap-4 items-center min-w-0 overflow-hidden">
            <span className="text-[#44dfbd] text-[11px] sm:text-sm tracking-[0.08em] sm:tracking-[0.1em] whitespace-nowrap">{ra}</span>
            <Dot />
            <span className="text-[#44dfbd] text-[11px] sm:text-sm tracking-[0.08em] sm:tracking-[0.1em] whitespace-nowrap">{dec}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close panel"
            className="group shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#2b3350]
              bg-white/[0.04] px-3 py-1.5 text-[#b6bcd8] text-xs sm:text-sm tracking-[0.1em]
              transition-colors duration-200 hover:text-white hover:border-[#44dfbd]/70 hover:bg-[#44dfbd]/10
              active:bg-[#44dfbd]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd]
              cursor-pointer"
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden
              className="text-[#8188ac] transition-colors duration-200 group-hover:text-[#44dfbd]">
              <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            CLOSE
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-white text-3xl tracking-[0.24em] font-bold">{title}</h2>
          <p className="text-[#8188ac] text-xs tracking-[0.09em]">{subtitle}</p>
        </div>
      </div>
      <Divider />
      {children}
    </div>
  );
}

/* ── EXPERIENCE ─────────────────────────────────────────── */
function ExperiencePanel({ onClose }: { onClose: () => void }) {
  const roles = [
    {
      role: "Product Design Consultant",
      date: "Mar 2025 – Now",
      company: "Open Minds Circle — Gettysburg, PA",
      desc: "Lead full-cycle design for digital learning platforms supporting people with schizophrenia and I/DD — UX strategy through dev handoff — lifting user engagement 22% and speeding deployment across 6+ client projects.",
    },
    {
      role: "Lead Product Designer",
      date: "May 2023 – Now",
      company: "Rax — Toronto",
      desc: "Sole designer on a four-person team across iOS & Android. Built and maintained the design system (−40% design time) and the MVP, reels, and pitch assets that helped secure $50K in funding.",
    },
    {
      role: "Web Designer",
      date: "Feb 2023 – Aug 2023",
      company: "Tech to the Rescue — Uganda",
      desc: "Re-architected the site's information architecture for rural users, consolidating redundant pages, speeding load times, and standardizing type for readability and accessibility.",
    },
    {
      role: "Product Designer",
      date: "Aug 2022 – Dec 2022",
      company: "Fandemand Inc. — Toronto",
      desc: "Audited and reworked an internal no-code tool, standardizing 20+ UI patterns and advising engineering on best practices — improving usability ~30%.",
    },
    {
      role: "UX/UI Design Intern",
      date: "Feb 2022 – July 2022",
      company: "Fandemand Inc. — Toronto",
      desc: "Built 5+ interactive prototypes and usability tests and curated the core feature set that underpinned the MVP, improving product functionality 25%.",
    },
    {
      role: "UX/UI Designer",
      date: "Oct 2021 – Apr 2022",
      company: "Payitfwd — Bangalore",
      desc: "Designed a mobile-first MVP dashboard for an NGO, raising decision-maker efficiency ~10% while spotlighting SDG impact.",
    },
  ];

  return (
    <PanelShell ra="RA 05H 35M" dec="DEC -05° 23′" title="EXPERIENCE" subtitle="The brightest chain in the sky — six roles, four+ years." onClose={onClose}>
      <div className="flex flex-col gap-8">
        {roles.map((r, i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white font-bold text-base tracking-[0.12em]">{r.role}</span>
                <span className="text-[#44dfbd] text-xs tracking-[0.09em] whitespace-nowrap shrink-0">{r.date}</span>
              </div>
              <span className="text-[#ffd27a] font-bold text-base tracking-[0.12em]">{r.company}</span>
            </div>
            <p className="text-[#8188ac] text-xs tracking-[0.09em] leading-relaxed">{r.desc}</p>
            {i < roles.length - 1 && <Divider />}
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

/* ── SKILLS ─────────────────────────────────────────────── */
function SkillsPanel({ onClose }: { onClose: () => void }) {
  const design = ["UX Research", "Interaction Design", "Information Architecture", "Wireframing", "Prototyping", "Usability & A/B Testing", "Design System Design", "Responsive Design"];
  const tools = ["Figma", "Adobe XD", "Illustrator", "After Effects", "Framer", "Spline", "Webflow", "Lottie"];
  const code = ["HTML/CSS", "Javascript", "GitHub", "VS Code", "Claude"];

  const Chip = ({ label }: { label: string }) => (
    <div className="border border-[#252942] rounded px-4 py-3 text-white text-base tracking-[0.12em] whitespace-nowrap">{label}</div>
  );

  const Group = ({ heading, items }: { heading: string; items: string[] }) => (
    <div className="flex flex-col gap-4">
      <span className="text-[#44dfbd] font-bold text-base tracking-[0.12em]">{heading}</span>
      <div className="flex flex-wrap gap-4">{items.map(i => <Chip key={i} label={i} />)}</div>
    </div>
  );

  return (
    <PanelShell ra="RA 00H 56M" dec="DEC +60° 43′" title="SKILLS" subtitle="A cluster — the craft and the toolset." onClose={onClose}>
      <div className="flex flex-col gap-8">
        <Group heading="DESIGN" items={design} />
        <Divider />
        <Group heading="TOOLS" items={tools} />
        <Divider />
        <Group heading="CODE & AI" items={code} />
      </div>
    </PanelShell>
  );
}

/* ── EDUCATION ───────────────────────────────────────────── */
function EducationPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell ra="RA 20H 41M" dec="DEC +45° 17′" title="EDUCATION" subtitle="The foundations — where the instruments were calibrated." onClose={onClose}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-white font-bold text-base tracking-[0.12em]">University of Windsor</span>
          <span className="text-[#ffd27a] font-bold text-base tracking-[0.12em]">MEng in Mechanical (Automotive Option) — Windsor, ON</span>
        </div>
        <Divider />
        <div className="flex flex-col gap-2">
          <span className="text-white font-bold text-base tracking-[0.12em]">Career Foundry Bootcamp</span>
          <span className="text-[#ffd27a] font-bold text-base tracking-[0.12em]">UX and UI Design — Remote</span>
        </div>
      </div>
    </PanelShell>
  );
}

/* ── SUMMARY ─────────────────────────────────────────────── */
function SummaryPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell ra="RA 08H 08M" dec="DEC +28° 00′" title="SUMMARY" subtitle="The observer behind the lens." onClose={onClose}>
      <p className="text-white text-sm tracking-[0.09em] leading-loose">
        Product designer with 5+ years of experience delivering intuitive, high-impact user experiences across B2B and B2C products — with a soft spot for health tech and mission-driven products where accessibility and real impact matter. I think about interfaces the way I think about astrophotography: it's mostly patience and framing — finding the signal in the noise and giving it room to be seen.
      </p>
    </PanelShell>
  );
}

/* ── CONTACT ─────────────────────────────────────────────── */
function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d={svgContactPaths.p6cc0af0} stroke="#44DFBD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d={svgContactPaths.p336cb200} fill="#44DFBD" />
    </svg>
  );
}

function ContactLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-6 group py-1 focus:outline-none focus-visible:underline cursor-pointer"
    >
      <div className="flex items-center gap-1">
        <StarIcon />
        <span className="text-white font-bold text-base tracking-[0.12em] group-hover:text-[#44dfbd] transition-colors">{label}</span>
      </div>
      <div className="-scale-y-100 rotate-180 opacity-70 group-hover:opacity-100 transition-opacity">
        <ArrowIcon />
      </div>
    </a>
  );
}

function ContactPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell ra="RA 02H 31M" dec="DEC +89° 16′" title="CONTACT" subtitle="Polaris. The fixed star — you can always find your way to me here." onClose={onClose}>
      <div className="flex flex-col gap-8">
        <ContactLink label="Linkedin" href="https://www.linkedin.com/in/rohitsinghux/" />
        <Divider />
        <ContactLink label="Portfolio" href="https://rohitsinghux.myportfolio.com/" />
        <Divider />
        <ContactLink label="Email me" href="mailto:rohit.roshu79@gmail.com" />
      </div>
    </PanelShell>
  );
}

/* ── PANEL OVERLAY ───────────────────────────────────────── */
const panelComponents: Record<string, React.ComponentType<{ onClose: () => void }>> = {
  experience: ExperiencePanel,
  skills: SkillsPanel,
  education: EducationPanel,
  summary: SummaryPanel,
  contact: ContactPanel,
};

interface PanelOverlayProps {
  activePanel: string | null;
  onClose: () => void;
}

export function PanelOverlay({ activePanel, onClose }: PanelOverlayProps) {
  const PanelContent = activePanel ? panelComponents[activePanel] : null;

  return (
    <AnimatePresence>
      {activePanel && PanelContent && (
        <>
          <style>{scrollbarCSS}</style>
          {/* Backdrop — catches every click/tap outside the panel: it closes
              the panel and, sitting at z-40 above the z-10 carousel, stops
              clicks and arrows from reaching the constellations behind it.
              A faint scrim also focuses attention on the open panel. */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 z-40"
            style={{ background: "rgba(3,4,6,0.55)" }}
          />
          {/* Panel — glass, slides in over the backdrop */}
          <motion.div
            key="panel"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed left-0 top-0 z-50 h-full w-full sm:max-w-[480px] overflow-hidden"
            style={{
              ...mono,
              background: "rgba(10,11,13,0.45)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRight: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <PanelContent onClose={onClose} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}