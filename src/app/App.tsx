import { useState, useEffect, useRef, useId } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { PanelOverlay } from "./components/PanelOverlay";
import { useIsMobile } from "./components/ui/use-mobile";
import skyPhoto from "../imports/Playground/9f5b6f5d2bddbe2a65cf11bd8aa6b35503daae06.png";
import telescopeImg from "../imports/Telescope.png";
import svgPaths from "../imports/Playground/svg-480r59swel";

const mono = { fontFamily: "'Space Mono', monospace" };

/* ── CAROUSEL (ring order) ────────────────────────────────── */
const CAROUSEL = [
  { id: "experience", constellation: "ORION", cname: "Orion", sname: "Experience", ra: "RA 05H 35M", dec: "DEC -05° 23′", navName: "EXPERIENCE" },
  { id: "education", constellation: "CYGNUS", cname: "Cygnus", sname: "Education", ra: "RA 20H 41M", dec: "DEC +45° 17′", navName: "EDUCATION" },
  { id: "summary", constellation: "BIG DIPPER", cname: "Big Dipper", sname: "Summary", ra: "RA 11H 03M", dec: "DEC +56° 23′", navName: "SUMMARY" },
  { id: "contact", constellation: "LITTLE DIPPER", cname: "Little Dipper", sname: "Contact", ra: "RA 02H 31M", dec: "DEC +89° 16′", navName: "CONTACT" },
  { id: "skills", constellation: "CASSIOPEIA", cname: "Cassiopeia", sname: "Skills", ra: "RA 00H 56M", dec: "DEC +60° 43′", navName: "SKILLS" },
] as const;

/* Initial focused index = 0 (Orion).
   With N=5, wrappedOffset of item 4 (Cassiopeia) = -1 → left neighbor.
   wrappedOffset of item 1 (Cygnus) = +1 → right neighbor. ✓ */

const INDEX_NAV = [
  { id: "experience", num: "01", name: "EXPERIENCE" },
  { id: "education", num: "02", name: "EDUCATION" },
  { id: "summary", num: "03", name: "SUMMARY" },
  { id: "contact", num: "04", name: "CONTACT" },
  { id: "skills", num: "05", name: "SKILLS" },
] as const;

const N = CAROUSEL.length;
const SLOT = 480; // px between constellation centres

/** Signed wrapped offset of item i relative to focused f, range [-(N-1)/2 .. (N-1)/2] */
function wrappedOffset(i: number, f: number): number {
  let d = ((i - f) % N + N) % N;
  if (d > Math.floor(N / 2)) d -= N;
  return d;
}

/* ── SHARED HELPERS ───────────────────────────────────────── */
const Dot = ({ color = "#44DFBD" }: { color?: string }) => (
  <svg width="4" height="4" viewBox="0 0 4 4" fill="none" aria-hidden>
    <circle cx="2" cy="2" r="2" fill={color} />
  </svg>
);

const ArrowRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d={svgPaths.p34408500} fill="#44DFBD" />
  </svg>
);

const StarGlyph = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d={svgPaths.p3c0a9200} stroke="#44DFBD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
  </svg>
);

/* ── CONSTELLATION SVGS ───────────────────────────────────── */
/* ── CONSTELLATION DRAW-IN ─────────────────────────────────
   The asterisms are built from 1–4 disconnected subpaths, so animating
   `pathLength` made four of the five look like they simply appeared —
   the dash jumps between segments that don't touch.

   Instead the whole figure is revealed through a clip rectangle that grows
   from the left edge to the right. Every constellation therefore draws in
   the same direction — leftmost point to rightmost point — no matter how
   its underlying path data was authored. Stars fade in on a delay keyed to
   their own x position, so each one lands just as the edge reaches it. */
const DRAW_SEC = 1.4;

function useWipe(bright: boolean, vbW: number, vbH: number) {
  const reduce = useReducedMotion();
  const rawId = useId();
  const id = `wipe-${rawId.replace(/:/g, "")}`;
  const active = bright && !reduce;

  /* Remounting via `key` replays the wipe each time you land on this one */
  const defs = active ? (
    <defs>
      <clipPath id={id}>
        <motion.rect
          key="wipe"
          x={-vbW * 0.12} y={-vbH * 0.25} height={vbH * 1.5}
          initial={{ width: 0 }}
          animate={{ width: vbW * 1.35 }}
          transition={{ duration: DRAW_SEC, ease: [0.37, 0, 0.63, 1] }}
        />
      </clipPath>
    </defs>
  ) : null;

  const clip = active ? `url(#${id})` : undefined;

  /* delay a star by how far along the sweep its x sits */
  /* SVG elements default to transform-box: view-box, so a CSS scale would
     otherwise pivot around the centre of the whole viewBox and fling each dot
     in from the middle. fill-box pins the pivot to the circle itself. */
  const starStyle = { transformBox: "fill-box", transformOrigin: "center" } as const;

  const star = (x: number, xmin: number, xmax: number) => active ? {
    key: `s-${x}`,
    initial: { opacity: 0, scale: 0.3 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: 0.38,
      delay: (Math.acos(1 - 2 * Math.min(1, Math.max(0, (x - xmin) / Math.max(1, xmax - xmin))))
        / Math.PI) * DRAW_SEC * 0.9,
      ease: "easeOut" as const,
    },
  } : {};

  return { defs, clip, star, starStyle };
}

const lineStroke = (b: boolean) => b ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.35)";
const starFill = (b: boolean) => b ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.50)";
const lineFilter = (b: boolean) => b ? "drop-shadow(0 0 5px rgba(255,255,255,0.5))" : undefined;
const LW = 1.4;

/* Orion — unchanged, uses original Figma path */
function OrionSvg({ bright }: { bright: boolean }) {
  const w = useWipe(bright, 267.5, 291.102);
  const X0 = 6.29, X1 = 261.21;
  const pts: [number, number, number][] = [
    [50.35, 6.29, 6.3], [111.72, 31.47, 6.3], [140.83, 131.39, 4],
    [132.96, 151.85, 4], [123.52, 170.73, 4], [165.22, 284.81, 6.3],
    [261.21, 199.84, 6.3],
  ];
  return (
    <div style={{ paddingLeft: 18, paddingTop: 10 }}>
      <svg width="267.5" height="291" viewBox="0 0 267.5 291.102" fill="none" overflow="visible">
        {w.defs}
        <g clipPath={w.clip}>
          <path d={svgPaths.p22e95c80} stroke={lineStroke(bright)} strokeWidth="1.6"
            style={{ filter: lineFilter(bright) }} />
        </g>
        {pts.map(([cx, cy, r], i) => (
          <motion.circle {...w.star(cx, X0, X1)} key={`o${i}`} style={w.starStyle}
            cx={cx} cy={cy} r={r} fill={starFill(bright)} />
        ))}
        {/* Betelgeuse — amber, and the leftmost star, so it lands first */}
        <motion.circle {...w.star(6.29, X0, X1)}
          cx="6.29" cy="81.82" r="9" fill="#FFD27A"
          style={{ ...w.starStyle, filter: bright ? "drop-shadow(0 0 10px #FFD27A)" : undefined }} />
      </svg>
    </div>
  );
}

/* Cygnus — original Figma path, scaled up for visual prominence */
function CygnusSvg({ bright }: { bright: boolean }) {
  const w = useWipe(bright, 197, 137.286);
  /* Stars from original import (viewBox 0 0 197 137.286) */
  const pts: [number, number, number][] = [
    [99.46, 2.50, 5.5], // Deneb — top
    [2.50, 23.50, 4.5], // far left
    [41.50, 38.79, 4],
    [89.50, 38.79, 5],   // cross-centre
    [138.5, 47.79, 4],
    [166.5, 31.79, 4],
    [177.5, 28.79, 4],
    [194.5, 28.79, 4.5], // far right
    [86.46, 81.27, 4],
    [80.50, 134.79, 5],   // bottom (Albireo)
  ];
  return (
    /* Render at 1.9× the original 197×137 → ~374×260 */
    <svg width="374" height="261" viewBox="0 0 197 137.286" fill="none">
      {w.defs}
      <g clipPath={w.clip}>
        <path d={svgPaths.p142666c0} stroke={lineStroke(bright)} strokeWidth="0.68"
          style={{ filter: lineFilter(bright) }} />
      </g>
      {pts.map(([cx, cy, r], i) => (
        <motion.circle {...w.star(cx, 2.5, 194.5)} key={`cy${i}`} style={w.starStyle}
          cx={cx} cy={cy} r={r * 0.55} fill={starFill(bright)} />
      ))}
    </svg>
  );
}

/* Big Dipper — exact SVG provided */
function BigDipperSvg({ bright }: { bright: boolean }) {
  const w = useWipe(bright, 424, 202);
  const sf = bright ? 1 : 0.45;
  return (
    <svg width="424" height="202" viewBox="0 0 424 202" fill="none"
      style={{ filter: bright ? "drop-shadow(0 0 6px rgba(255,255,255,0.45))" : undefined }}>
      {w.defs}
      <g clipPath={w.clip}>
        <path
          d="M258.406 102.077L411.305 114.113L381.17 193.829L260.445 173.654L258.406 102.077ZM258.406 102.077L181.258 57.0584L129.326 14.019L17.864 14.7758"
          stroke="white" strokeOpacity={bright ? 0.85 : 0.35} strokeWidth="1.07606"
        />
      </g>
      {([
        [412.001, 114.957], [381.277, 195.156], [261.142, 174.499], [258.532, 103.046],
        [181.901, 58.4384], [129.964, 15.3992], [18.5019, 16.1558],
      ] as [number, number][]).map(([cx, cy], i) => (
        <motion.circle {...w.star(cx, 18.5, 412)} key={`bd${i}`} style={w.starStyle}
          cx={cx} cy={cy} r="4" fill={`rgba(217,217,217,${sf})`} />
      ))}
    </svg>
  );
}

/* Little Dipper — exact SVG provided */
function LittleDipperSvg({ bright }: { bright: boolean }) {
  const w = useWipe(bright, 447, 295);
  const sf = bright ? 1 : 0.45;
  return (
    <svg width="447" height="295" viewBox="0 0 447 295" fill="none"
      style={{ filter: bright ? "drop-shadow(0 0 6px rgba(255,255,255,0.45))" : undefined }}>
      {w.defs}
      <g clipPath={w.clip}>
        <path
          d="M142.604 162.124L82.0675 138.21L45.4355 258.095L117.111 264.165L142.604 162.124ZM142.604 162.124L211.521 76.7331L308.326 41.7911L394.298 29.5748"
          stroke="white" strokeOpacity={bright ? 0.85 : 0.35} strokeWidth="1.54656"
        />
      </g>
      {([
        [81.235, 137.856], [45.1823, 259.176], [117.574, 264.956],
        [142.488, 161.481], [211.695, 76.807], [308.928, 40.8583],
      ] as [number, number][]).map(([cx, cy], i) => (
        <motion.circle {...w.star(cx, 45.18, 396.5)} key={`ld${i}`} style={w.starStyle}
          cx={cx} cy={cy} r="4" fill={`rgba(217,217,217,${sf})`} />
      ))}
      {/* Polaris — amber, and the rightmost star, so it lands last */}
      <motion.circle {...w.star(396.495, 45.18, 396.5)}
        cx="396.495" cy="29.3201" r="6" fill="#FFD27A"
        style={{ ...w.starStyle, filter: bright ? "drop-shadow(0 0 10px #FFD27A)" : undefined }} />
    </svg>
  );
}

/* Cassiopeia — original Figma path, scaled up for prominence.
   Path traces the W/M zigzag: upper-right → low-right → center-high → low-left → upper-left */
function CassiopeiaSvg({ bright }: { bright: boolean }) {
  const w = useWipe(bright, 233.417, 142);
  const pts: [number, number, number][] = [
    [228.22, 5.19, 5.5], // far right, top
    [222.06, 99.19, 5],   // right, mid-low
    [137.37, 80.40, 5],   // center-high
    [96.05, 136.81, 5],   // center-left, low
    [5.19, 128.43, 5.5], // far left, low
  ];
  return (
    /* Render at 1.65× the original 233×142 → ~385×234 */
    <svg width="385" height="234" viewBox="0 0 233.417 142" fill="none">
      {w.defs}
      <g clipPath={w.clip}>
        <path d={svgPaths.p2eec0500} stroke={lineStroke(bright)} strokeWidth="0.76"
          style={{ filter: lineFilter(bright) }} />
      </g>
      {pts.map(([cx, cy, r], i) => (
        <motion.circle {...w.star(cx, 5.19, 228.22)} key={`ca${i}`} style={w.starStyle}
          cx={cx} cy={cy} r={r * 0.62} fill={starFill(bright)} />
      ))}
    </svg>
  );
}

const CONSTELLATION_SVGS: Record<string, React.ComponentType<{ bright: boolean }>> = {
  experience: OrionSvg,
  education: CygnusSvg,
  summary: BigDipperSvg,
  contact: LittleDipperSvg,
  skills: CassiopeiaSvg,
};

/* Intrinsic rendered size of each constellation, used to normalize them into a
   common box. Without this, art heights range 202–301px inside a fixed-height
   box, so the gap between the art and its label swings by ~80px between
   sections — Orion overflows and crowds its label while Big Dipper looks
   stranded. Orion includes its 18/10 wrapper padding. */
const CONSTELLATION_DIMS: Record<string, { w: number; h: number }> = {
  experience: { w: 285.5, h: 301 },
  education: { w: 374, h: 261 },
  summary: { w: 424, h: 202 },
  contact: { w: 447, h: 295 },
  skills: { w: 385, h: 234 },
};

/* ── CAROUSEL ITEM (absolutely positioned in ring) ────────── */
function CarouselItem({
  item, offset, onFocus, onViewMore, vw, isMobile, isTablet, compact, boxH,
}: {
  item: typeof CAROUSEL[number];
  offset: number;           // -2…+2
  onFocus: () => void;
  onViewMore: () => void;
  vw: number;
  isMobile: boolean;
  isTablet: boolean;
  compact: boolean;   // one-at-a-time model (below 1280)
  boxH: number;       // art box height, sized by App against the viewport
}) {
  const shouldReduce = useReducedMotion();
  const focused = offset === 0;
  const isNeighbor = Math.abs(offset) === 1;
  const SvgComp = CONSTELLATION_SVGS[item.id];

  /* compact (below 1280) = one constellation at a time, swipe to move. The
     full ring with visible neighbours only runs at true desktop widths, where
     there's room for it beside the header and index nav. */
  const slot = isMobile
    ? Math.min(vw, 400)
    : !compact
      ? SLOT
      : isTablet
        ? Math.min(vw * 0.86, 620)
        : Math.min(vw * 0.62, 700);

  /* Art box: every constellation is scaled to fit inside this box and
     bottom-aligned, so the gap from art to label is identical for all five. */
  const boxW = slot - (isMobile ? 40 : 32);
  const dims = CONSTELLATION_DIMS[item.id];
  const artFit = Math.min(boxW / dims.w, boxH / dims.h);

  const scale = focused
    ? 1
    : compact
      ? 0.6                    // hidden neighbors (opacity 0 anyway)
      : isNeighbor ? 0.68 : 0.45;
  const opacity = focused
    ? 1
    : compact
      ? 0                      // hide neighbors entirely on mobile + tablet
      : isNeighbor ? 0.60 : 0.18;
  const yShift = focused ? 0 : compact ? 0 : isNeighbor ? 28 : 50;

  /* Centre of this item in viewport coordinates */
  const cx = vw / 2 + offset * slot;

  return (
    <motion.button
      onClick={focused ? onViewMore : onFocus}
      aria-label={focused ? `Open ${item.sname} panel` : `Go to ${item.cname}`}
      aria-hidden={compact && !focused}
      tabIndex={compact && !focused ? -1 : 0}
      animate={{ x: cx, opacity, scale, y: yShift }}
      whileHover={shouldReduce ? {} : { scale: scale * 1.06 }}
      transition={shouldReduce ? { duration: 0 } : { duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: "absolute",
        left: 0,
        top: "50%",
        translateX: -slot / 2,
        translateY: "-50%",
        width: slot,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: isMobile ? 16 : 24,
        transformOrigin: "center bottom",
        cursor: "pointer",
        background: "none",
        border: "none",
        padding: 0,
        pointerEvents: focused ? "auto" : compact ? "none" : "auto",
      }}
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd] rounded-lg"
    >
      {/* SVG — scaled to fit the box and bottom-aligned so every
          constellation sits the same distance above its label */}
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        height: boxH,
        width: slot,
        overflow: "visible",
      }}>
        <div style={{
          transform: `scale(${artFit})`,
          transformOrigin: "center bottom",
          lineHeight: 0,
        }}>
          <SvgComp bright={focused} />
        </div>
      </div>

      {/* Label */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, textAlign: "center" }}>
        <p style={{
          ...mono, letterSpacing: "0.18em",
          fontSize: focused ? (isMobile ? "1.15rem" : "1.5rem") : "1.1rem",
          color: focused ? "white" : "rgba(255,255,255,0.75)"
        }}>
          {item.cname}
        </p>
        <p style={{
          ...mono, letterSpacing: "0.22em",
          fontSize: focused ? (isMobile ? "1.4rem" : "1.875rem") : "1.25rem",
          color: focused ? "#44dfbd" : "rgba(68,223,189,0.6)"
        }}>
          {item.sname}
        </p>
        {focused && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, opacity: 0.85 }}>
            <StarGlyph size={14} />
            <span style={{ ...mono, color: "white", fontSize: "0.875rem", letterSpacing: "0.1em" }}>
              Tap to open
            </span>
            <StarGlyph size={14} />
          </div>
        )}
      </div>
    </motion.button>
  );
}

/* ── TWINKLE STARS ────────────────────────────────────────── */
const STAR_DATA = [
  { x: 15, y: 8, s: 1.2, d: 0 }, { x: 28, y: 22, s: 0.8, d: 0.5 }, { x: 42, y: 12, s: 1.5, d: 1.2 },
  { x: 55, y: 5, s: 0.9, d: 0.3 }, { x: 68, y: 18, s: 1.1, d: 1.8 }, { x: 78, y: 8, s: 0.7, d: 0.9 },
  { x: 88, y: 15, s: 1.3, d: 2.1 }, { x: 20, y: 35, s: 0.6, d: 1.5 }, { x: 35, y: 42, s: 1.0, d: 0.7 },
  { x: 82, y: 38, s: 0.8, d: 2.4 }, { x: 92, y: 28, s: 1.2, d: 0.2 }, { x: 10, y: 55, s: 0.9, d: 1.1 },
  { x: 72, y: 52, s: 0.7, d: 3.0 }, { x: 48, y: 65, s: 1.4, d: 1.7 }, { x: 62, y: 75, s: 0.6, d: 0.8 },
];
function TwinkleStars() {
  const r = useReducedMotion();
  if (r) return null;
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {STAR_DATA.map(({ x, y, s, d }, i) => (
        <motion.div key={i} className="absolute rounded-full bg-white"
          style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2 }}
          animate={{ opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 3 + d, repeat: Infinity, delay: d, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/* ── ARROW BUTTON ─────────────────────────────────────────── */
function ArrowButton({ label, onClick, children, compact = false }: { label: string; onClick: () => void; children: React.ReactNode; compact?: boolean }) {
  const [hov, setHov] = useState(false);
  const base: React.CSSProperties = {
    background: "rgba(10,11,13,0.35)", backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "none", transform: "translateY(0px)",
    transition: "background .18s ease, border-color .18s ease, box-shadow .18s ease, transform .18s ease",
  };
  const raised: React.CSSProperties = {
    background: "rgba(38,46,68,0.95)", backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.16)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.5)",
    transform: "translateY(-1px)",
    transition: "background .18s ease, border-color .18s ease, box-shadow .18s ease, transform .18s ease",
  };
  return (
    <button onClick={onClick} aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onFocus={() => setHov(true)} onBlur={() => setHov(false)}
      className={`flex items-center justify-center rounded-full focus:outline-none cursor-pointer shrink-0 ${compact ? "w-[48px] h-[54px]" : "w-[62px] h-[70px]"
        }`}
      style={hov ? raised : base}>
      {children}
    </button>
  );
}

/* ── EXIF LINE ────────────────────────────────────────────── */
function ExifLine({ compact = false }: { compact?: boolean }) {
  const t = compact ? "text-[11px]" : "text-sm sm:text-base";
  return (
    <>
      <span className={`text-[#8188ac] ${t} tracking-[0.12em] whitespace-nowrap`}>
        ISO <span className="text-[#44dfbd]">3200</span>
      </span>
      <Dot color="#8188AC" />
      <span className={`text-[#8188ac] ${t} tracking-[0.12em] whitespace-nowrap`}>
        f/<span className="text-[#44dfbd]">1.9</span>
      </span>
      <Dot color="#8188AC" />
      <span className={`text-[#44dfbd] ${t} tracking-[0.12em] whitespace-nowrap`}>16s</span>
      <Dot color="#8188AC" />
      <span className={`text-[#8188ac] ${t} tracking-[0.12em] whitespace-nowrap`}>tracked</span>
    </>
  );
}

/* ── PAGER ────────────────────────────────────────────────── */
function Pager({ focusedIdx, onPrev, onNext, onOpen, isMobile }: {
  focusedIdx: number; onPrev: () => void; onNext: () => void; onOpen: () => void; isMobile: boolean;
}) {
  const item = CAROUSEL[focusedIdx];
  const arrow = isMobile ? 30 : 40;
  return (
    <div className={`flex items-end w-full justify-center ${isMobile ? "gap-3 px-4" : "gap-8"}`} style={mono}>
      <ArrowButton label="Previous constellation" onClick={onPrev} compact={isMobile}>
        <svg width={arrow} height={arrow} viewBox="0 0 40 40" fill="none">
          <path d={svgPaths.p195c8800} stroke="#44DFBD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </ArrowButton>

      <button onClick={onOpen} aria-label={`Open ${item.navName} panel`}
        className={`flex flex-col items-center justify-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd] cursor-pointer ${isMobile ? "flex-1 min-w-0 h-[58px] px-3 py-2" : "min-w-[298px] h-[68px] px-4 py-2"
          }`}
        style={{
          background: "rgba(10,11,13,0.35)", backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12
        }}>
        <motion.p key={item.constellation} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`text-white tracking-[0.12em] truncate max-w-full ${isMobile ? "text-xs" : "text-base"}`}>
          {item.constellation}
        </motion.p>
        <motion.div key={item.ra} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }} className={`flex items-center ${isMobile ? "gap-2" : "gap-5"}`}>
          <span className={`text-[#44dfbd] tracking-[0.12em] whitespace-nowrap ${isMobile ? "text-[10px]" : "text-base"}`}>{item.ra}</span>
          <Dot />
          <span className={`text-[#44dfbd] tracking-[0.12em] whitespace-nowrap ${isMobile ? "text-[10px]" : "text-base"}`}>{item.dec}</span>
        </motion.div>
      </button>

      <ArrowButton label="Next constellation" onClick={onNext} compact={isMobile}>
        <svg width={arrow} height={arrow} viewBox="0 0 40 40" fill="none">
          <path d={svgPaths.p7b52180} stroke="#44DFBD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </ArrowButton>
    </div>
  );
}

/* ── MAIN APP ─────────────────────────────────────────────── */
export default function App() {
  const [focusedIdx, setFocusedIdx] = useState(0); // 0 = Orion on load
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [vw, setVw] = useState(() => window.innerWidth);
  const [vh, setVh] = useState(() => window.innerHeight);
  const [isTouch] = useState(() =>
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: coarse)").matches ?? false));
  const lastW = useRef(window.innerWidth);
  const panOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduce = useReducedMotion();
  const isMobile = useIsMobile();

  /* Four tiers. Tablet and laptop keep mobile's one-at-a-time model (the ring's
     neighbours collide with the header at these widths) but with progressively
     larger art. The full ring returns at 1280+. */
  const isTablet = !isMobile && vw < 1024;
  const isLaptop = vw >= 1024 && vw < 1440;
  /* A Galaxy Tab S6 in landscape is exactly 1280 CSS px, which would fall on
     the desktop side of a width-only rule and lose swipe entirely. Any device
     whose primary input is touch gets the compact, swipeable model. */
  const compact = vw < 1280 || isTouch;

  /* The horizon SVG is 122px tall and anchored to the bottom, and its curve
     peaks at y≈0 dead centre — exactly where the centred telescope stands. So
     122px above the bottom IS the ridge line; 118 seats the base just into it,
     which is the mobile value that reads correctly. Same for every tier. */
  const GROUND = 118;

  /* Telescope size is decided by width tier and reserved FIRST, so it never
     ends up smaller on a wider screen. A short viewport is absorbed by the
     constellation art below, not by the telescope. */
  /* Short landscape touch screens (e.g. a tablet turned sideways) don't have
     the height for a 165px telescope AND a swipe hint, so the telescope steps
     down there. Portrait and tall screens keep the full size. */
  const shortLandscape = isTouch && vw > vh && vh < 820;
  const telescopeTier = isMobile ? 72 : isTablet ? 115
    : isLaptop ? (shortLandscape ? 120 : 135)
      : Math.round(Math.min(240, Math.max(150, vw * 0.085)));

  const artGap = isMobile ? 16 : 24;
  /* Measured label block: name (~1.4 line-height) + section name + the
     View-more row + two flex gaps + its margin. Budget this generously —
     underestimating here is exactly what clips the type at the band edge. */
  const labelH = isMobile ? 100 : compact ? 122 : 132;
  const SAFETY = 6;
  const maxBox = isMobile ? 190 : isTablet ? 210 : compact ? 230 : 280;
  const minBox = isMobile ? 140 : 130;
  const bandTopPx = isMobile ? vh * 0.20 : isTablet ? vh * 0.24
    : isLaptop ? Math.max(210, vh * 0.16)
      : Math.max(150, vh * 0.11);

  /* Reserve the telescope, then measure what's left for the carousel. Only if
     the remainder can't hold even the minimum art does the telescope give
     ground — the last-resort case on very short windows. */
  let telescopeH = telescopeTier;
  let bandBotPx = GROUND + telescopeH + 12;
  let bandH = vh - bandTopPx - bandBotPx;
  const needed = minBox + artGap + labelH + SAFETY;
  if (bandH < needed) {
    telescopeH = Math.max(56, telescopeH - (needed - bandH));
    bandBotPx = GROUND + telescopeH + 12;
    bandH = vh - bandTopPx - bandBotPx;
  }
  const boxH = Math.max(minBox, Math.min(maxBox, bandH - artGap - labelH - SAFETY));

  /* Above this width the centred pager can't reach the bottom-left EXIF line,
     so it keeps its original corner position. Below it, EXIF moves into the
     stacked bottom bar to avoid colliding with the pager. */
  const wideFooter = vw >= 1440;

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth, h = window.innerHeight;
      setVw(w);
      /* Mobile browsers collapse the address bar as you scroll, which changes
         innerHeight by 10–15% with no real layout change. Resizing the
         telescope on that makes it visibly jump, so only accept a height
         change when the width also changed (rotation) or the delta is large
         enough to be a genuine viewport change. */
      setVh(prev => {
        const widthChanged = w !== lastW.current;
        lastW.current = w;
        if (widthChanged) return h;
        return Math.abs(h - prev) > prev * 0.25 ? h : prev;
      });
    };
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleOpen = (id: string) => setActivePanel(id);
  const handleClose = () => setActivePanel(null);
  const handlePrev = () => setFocusedIdx(i => (i - 1 + N) % N);
  const handleNext = () => setFocusedIdx(i => (i + 1) % N);
  const handlePagerOpen = () => handleOpen(CAROUSEL[focusedIdx].id);
  /* Leave the sky. Root watches the URL, so clearing the #sky hash and firing
     popstate is enough — and it works even for someone who deep-linked
     straight here and has never seen the landing page. */
  const exitToLanding = () => {
    window.history.pushState(null, "", window.location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  /* Swipe: drag left → next, drag right → prev (mobile).
     didDragRef suppresses the child button's click that would otherwise
     fire at the end of a swipe and pop open a panel. */
  const didDragRef = useRef(false);

  const handleDragStart = () => { didDragRef.current = false; };

  const handleSwipe = (_e: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    const swiped = Math.abs(offset.x) > 60 || Math.abs(velocity.x) > 400;
    if (swiped) {
      didDragRef.current = true;
      /* clear the guard after the click event has had a chance to fire */
      setTimeout(() => { didDragRef.current = false; }, 120);
      if (offset.x < 0) handleNext();
      else handlePrev();
    }
  };

  const guardedOpen = (id: string) => {
    if (didDragRef.current) return;
    handleOpen(id);
  };

  const handleIndexClick = (sectionId: string) => {
    if (panOpenTimerRef.current) clearTimeout(panOpenTimerRef.current);
    const idx = CAROUSEL.findIndex(c => c.id === sectionId);
    if (idx === -1) return;
    setFocusedIdx(idx);
    panOpenTimerRef.current = setTimeout(() => handleOpen(sectionId), 450);
  };

  useEffect(() => () => { if (panOpenTimerRef.current) clearTimeout(panOpenTimerRef.current); }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#0A0B0D]" style={mono}>

      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img src={skyPhoto} alt="Night sky — Milky Way"
          className="w-full h-full object-cover object-[50%_85%] opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#010101] to-transparent" />
      </div>

      <TwinkleStars />

      {/* HEADER */}
      <div className="absolute top-5 left-5 sm:top-8 sm:left-8 z-20 flex flex-col gap-2 sm:gap-4 max-w-[calc(100%-2.5rem)]">
        <div className="absolute -inset-x-6 -top-10 -bottom-4 -z-10 pointer-events-none "
          style={{ background: "radial-gradient(120% 100% at 0% 0%, rgba(6,7,11,0.85) 0%, rgba(6,7,11,0.55) 45%, transparent 80%)" }} />
        <h1 className="text-white text-2xl sm:text-4xl tracking-[0.2em] sm:tracking-[0.3em] font-bold leading-tight whitespace-nowrap">
          ROHIT SINGH
        </h1>
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex gap-3 sm:gap-5 items-center whitespace-nowrap">
            <span className="text-[#44dfbd] text-sm sm:text-xl tracking-[0.14em] sm:tracking-[0.18em]">PRODUCT DESIGNER</span>
            <Dot />
            <span className="text-[#44dfbd] text-sm sm:text-xl tracking-[0.14em] sm:tracking-[0.18em]">5+ YEARS</span>
          </div>
          <div className="flex gap-2 sm:gap-4 items-center flex-wrap sm:flex-nowrap">
            <span className="text-[#e7e7e7] text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em]">WINDSOR, ON, CANADA</span>
            <Dot color="white" />
            <span className="text-[#e7e7e7] text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em]">LAT 42.31</span>
            <Dot color="white" />
            <span className="text-[#e7e7e7] text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em]">LON -83.03</span>
          </div>
          <button
            onClick={exitToLanding}
            className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full
              border border-[#44dfbd]/50 bg-[#0a0b0d]/75 px-4 py-2 text-[11px]
              tracking-[0.16em] text-[#44dfbd] backdrop-blur-md
              transition-colors duration-200 hover:border-[#44dfbd]
              hover:bg-[#0a0b0d]/90 hover:text-white focus:outline-none
              focus-visible:ring-2 focus-visible:ring-[#44dfbd] cursor-pointer"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
            BACK TO HOME
          </button>
        </div>
      </div>

      {/* INDEX NAV */}
      <nav aria-label="Section index"
        className="absolute top-8 right-8 z-20 flex-col gap-6 w-48 hidden lg:flex">
        <p className="text-white font-bold text-base tracking-[0.12em]">Quickly navigate the stars:</p>
        <div className="flex flex-col gap-2">
          {INDEX_NAV.map(s => (
            <button key={s.id} onClick={() => handleIndexClick(s.id)}
              className="group flex items-center justify-between w-full gap-3 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd] cursor-pointer"
              aria-label={`Navigate to ${s.name}`}>
              <div className="flex gap-4 items-center min-w-0">
                {/* index number dims until the row is active */}
                <span className="text-[#44dfbd]/60 text-base tracking-[0.12em] transition-colors duration-200 group-hover:text-[#44dfbd] group-focus-visible:text-[#44dfbd]">
                  {s.num}
                </span>
                {/* label slides forward slightly to meet the arrow */}
                <span className="text-white font-bold text-base tracking-[0.12em] whitespace-nowrap transition-all duration-200 ease-out group-hover:text-[#44dfbd] group-focus-visible:text-[#44dfbd] group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transform-none">
                  {s.name}
                </span>
              </div>
              {/* arrow: faded and tucked in at rest, then slides out and brightens */}
              <span className="shrink-0 opacity-40 -translate-x-1 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 motion-reduce:transform-none">
                <ArrowRight />
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* CONSTELLATION CAROUSEL — virtual ring, each item absolutely positioned.
          On mobile the whole stage is draggable: swipe left/right to cycle. */}
      <div className="absolute z-10"
        style={{
          top: bandTopPx,
          bottom: bandBotPx,
          left: 0,
          right: 0,
          pointerEvents: compact ? "auto" : "none",
          touchAction: compact ? "pan-y" : undefined,
        }}>
        <motion.div
          className="relative w-full h-full"
          style={{ pointerEvents: compact ? "auto" : "none" }}
          drag={compact ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragStart={compact ? handleDragStart : undefined}
          onDragEnd={compact ? handleSwipe : undefined}
        >
          {CAROUSEL.map((item, i) => {
            const offset = wrappedOffset(i, focusedIdx);
            /* only render items with offset -2..+2 (all 5 for N=5) */
            return (
              <CarouselItem
                key={item.id}
                item={item}
                offset={offset}
                vw={vw}
                isMobile={isMobile}
                isTablet={isTablet}
                compact={compact}
                boxH={boxH}
                onFocus={() => setFocusedIdx(i)}
                onViewMore={() => guardedOpen(item.id)}
              />
            );
          })}
        </motion.div>
      </div>

      {/* HORIZON */}
      <div className="absolute bottom-0 left-0 right-0 z-[5] pointer-events-none">
        <svg width="100%" height="122" viewBox="0 0 1440 122" preserveAspectRatio="none" fill="none">
          <path d="M1440 42.6094C877.646 -14.6446 562.353 -13.7599 0 42.6094V260H1440V42.6094Z" fill="#010101" />
        </svg>
      </div>

      {/* TELESCOPE */}
      <div className="absolute z-[6] pointer-events-none"
        style={{ bottom: GROUND, left: "50%", transform: "translateX(-50%)" }}>
        <img src={telescopeImg} alt="Telescope silhouette"
          style={{ height: telescopeH, width: "auto", objectFit: "contain" }} />
      </div>

      {/* EXIF — bottom-left only on very wide screens, where the centred pager
          can't reach it. Below that it moves into the stacked bar instead. */}
      {wideFooter && (
        <div className="absolute bottom-3 left-8 z-10 flex gap-4 items-center">
          <ExifLine />
        </div>
      )}

      {/* BOTTOM BAR — dots, pager and (when not wide) the EXIF line stacked in
          flow so they can never overlap at any viewport width. */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col items-center"
        style={{ gap: isMobile ? 10 : 12, paddingBottom: isMobile ? 14 : 18 }}>

        {/* SWIPE HINT — touch devices only, above the dots. A fixed-height row
            keeps the dots/pager from shifting as it pulses in and out. It
            re-pulses on each constellation via key={focusedIdx} and fades fully
            to 0; a blurred pill keeps it legible over the Milky Way. */}
        {isTouch && (
          <div className="flex items-center justify-center h-7 px-4 pointer-events-none">
            {!activePanel && (
              <motion.span
                key={focusedIdx}
                className="text-white text-[11px] sm:text-xs tracking-[0.18em] rounded-full px-3 py-1.5"
                style={{
                  ...mono,
                  background: "rgba(10,11,13,0.55)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.6, times: [0, 0.16, 0.68, 1], ease: "easeInOut" }}
              >
                ← SWIPE TO PAN THE SKY →
              </motion.span>
            )}
          </div>
        )}

        {/* PROGRESS DOTS (mobile + tablet) */}
        {compact && (
          <div className="flex justify-center gap-2 pointer-events-none">
            {CAROUSEL.map((c, i) => (
              <span key={c.id}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === focusedIdx ? 18 : 6,
                  height: 6,
                  background: i === focusedIdx ? "#44dfbd" : "rgba(255,255,255,0.35)",
                }} />
            ))}
          </div>
        )}

        {/* PAGER */}
        <div className="w-full flex justify-center">
          <Pager focusedIdx={focusedIdx} onPrev={handlePrev} onNext={handleNext}
            onOpen={handlePagerOpen} isMobile={isMobile} />
        </div>

        {/* EXIF — centred under the pager on mobile and mid-width desktop */}
        {!wideFooter && (
          <div className="flex gap-2.5 sm:gap-4 items-center justify-center flex-wrap px-4">
            <ExifLine compact={isMobile} />
          </div>
        )}
      </div>

      {/* PANEL OVERLAY */}
      <PanelOverlay activePanel={activePanel} onClose={handleClose} />
    </div>
  );
}